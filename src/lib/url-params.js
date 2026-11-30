// Notebook settings in the URL's query string, so that a reload or a
// shared link comes back configured:
//
//   …/notebooks/channel-flow-dns/?scenario=turbulent&re=180&q=3
//
// Only values that differ from their defaults are written, so an untouched
// notebook keeps a bare URL. Parsing is lenient: an unknown key, a malformed
// value or an out-of-range number is dropped and the control keeps its
// default.
//
// The codecs and the encode/decode pair follow the hash-params module of the
// line-sweep terrain lighting notebook, which keeps its settings after the
// map position in the hash. `createUrlSettings` adds the bookkeeping for a
// notebook whose controls are created, and re-created, by several cells.

const decimalsOf = (step) => {
  const s = String(step);
  const i = s.indexOf('.');
  return i < 0 ? 0 : s.length - i - 1;
};
const trimZeros = (s) => (s.includes('.') ? s.replace(/\.?0+$/, '') : s);

/**
 * A number on a slider, clamped to its range and rounded to as many decimal
 * places as `step` has.
 */
export function num(min, max, step) {
  const dec = decimalsOf(step);
  const snap = (v) => Math.min(max, Math.max(min, Number(v.toFixed(dec))));
  return {
    format: (v) => trimZeros(snap(Number(v)).toFixed(dec)),
    parse: (s) => {
      if (!/^-?\d*\.?\d+(e-?\d+)?$/i.test(s)) return undefined;
      const v = Number(s);
      return Number.isFinite(v) ? snap(v) : undefined;
    },
    equal: (a, b) => snap(Number(a)) === snap(Number(b)),
  };
}

/**
 * A positive number on a logarithmic slider, clamped to its range and
 * written with `digits` significant figures, as 1.5e-4.
 */
export function sci(min, max, digits = 2) {
  const snap = (v) => Number(Math.min(max, Math.max(min, v)).toExponential(digits - 1));
  return {
    format: (v) => snap(Number(v)).toExponential(digits - 1).replace(/\.?0+e/, 'e'),
    parse: (s) => {
      if (!/^\d*\.?\d+(e-?\d+)?$/i.test(s)) return undefined;
      const v = Number(s);
      return Number.isFinite(v) && v > 0 ? snap(v) : undefined;
    },
    equal: (a, b) => snap(Number(a)) === snap(Number(b)),
  };
}

/**
 * One of a fixed set of values. `tokens` maps the short token written to
 * the URL onto the control's own value.
 */
export function oneOf(tokens) {
  const entries = Object.entries(tokens);
  return {
    format: (v) => {
      const hit = entries.find(([, val]) => val === v);
      return hit ? hit[0] : undefined;
    },
    parse: (s) => (Object.prototype.hasOwnProperty.call(tokens, s) ? tokens[s] : undefined),
    equal: (a, b) => a === b,
  };
}

/** A colour, held as #rrggbb and written as its six hexadecimal digits. */
export const hexColour = {
  format: (v) => String(v).replace(/^#/, '').toLowerCase(),
  parse: (s) => (/^[0-9a-f]{6}$/i.test(s) ? `#${s.toLowerCase()}` : undefined),
  equal: (a, b) => String(a).toLowerCase() === String(b).toLowerCase(),
};

/** A checkbox, written as 1 or 0. */
export const flag = {
  format: (v) => (v ? '1' : '0'),
  parse: (s) => (s === '1' ? true : s === '0' ? false : undefined),
  equal: (a, b) => !!a === !!b,
};

// Escape only what would break the "key=value&..." structure or is not
// plain ASCII, so that a shared link stays readable.
const escapeToken = (s) =>
  String(s).replace(/[%&=#?+\s]|[^\x21-\x7e]/gu, (c) => encodeURIComponent(c));

/**
 * Encode `state` against `schema` ({ key: { codec, default } }) into a query
 * string. Keys are written in schema order, and only when the value differs
 * from the default; `undefined` or `null` values are skipped.
 */
export function encodeParams(state, schema) {
  const out = [];
  for (const [key, { codec, default: def }] of Object.entries(schema)) {
    const v = state[key];
    if (v === undefined || v === null) continue;
    if (def !== undefined && codec.equal(v, def)) continue;
    const token = codec.format(v);
    if (token === undefined || token === '') continue;
    out.push(`${key}=${escapeToken(token)}`);
  }
  return out.join('&');
}

/**
 * Decode a query string against `schema`. Returns only the keys that were
 * present and parsed cleanly. Never throws.
 */
export function decodeParams(query, schema) {
  const out = {};
  for (const pair of String(query ?? '').replace(/^\?/, '').split('&')) {
    if (!pair) continue;
    const eq = pair.indexOf('=');
    if (eq <= 0) continue;
    const key = pair.slice(0, eq);
    if (!Object.prototype.hasOwnProperty.call(schema, key)) continue;
    let raw;
    try {
      raw = decodeURIComponent(pair.slice(eq + 1));
    } catch (_) {
      continue;
    }
    const v = schema[key].codec.parse(raw);
    if (v !== undefined) out[key] = v;
  }
  return out;
}

/**
 * Keep a set of controls in step with the query string.
 *
 * `persist` registers a control under a key. If the URL holds a value for
 * that key the control takes it at once, before anything has read the
 * control, and from then on the control's value is written back whenever it
 * changes. Registering a key again replaces the earlier control, which is
 * what happens when a cell re-runs and rebuilds its inputs; because the URL
 * is kept current, the new control picks up where the old one was.
 *
 * Writing is a poll, not a listener per control. Query parameters that
 * were never registered are left alone, and so is the hash.
 *
 * Call `destroy` to stop the poll.
 */
export function createUrlSettings({ interval = 250 } = {}) {
  const entries = new Map();
  const known = new Set();
  let last = null;

  const write = () => {
    const schema = {};
    const state = {};
    for (const [key, entry] of entries) {
      schema[key] = { codec: entry.codec, default: entry.default };
      try {
        state[key] = entry.get();
      } catch (_) {}
    }
    const foreign = location.search.replace(/^\?/, '').split('&')
      .filter((pair) => pair && !known.has(pair.split('=')[0]));
    const query = [...foreign, encodeParams(state, schema)].filter(Boolean).join('&');
    if (query === last) return;
    last = query;
    const search = query ? `?${query}` : '';
    if (search !== location.search) {
      history.replaceState(history.state, '', location.pathname + search + location.hash);
    }
  };
  const timer = setInterval(write, interval);

  return {
    /** The value the URL holds for `key`, or undefined. */
    saved(key, codec) {
      return decodeParams(location.search, { [key]: { codec } })[key];
    },

    /**
     * @param {string} key
     * @param {Object} codec - as `num`, `oneOf` or `flag`
     * @param {*} defaultValue - not written to the URL while the control holds it
     * @param {HTMLElement | { get: Function, set: Function }} target - an
     *   input element with a `value`, or a pair of accessors
     * @param {Object} [opts]
     * @param {boolean} [opts.restore=true] - false to ignore what the URL
     *   holds for this key, for a control it no longer describes
     * @returns the target
     */
    persist(key, codec, defaultValue, target, { restore = true } = {}) {
      const access = typeof target.get === 'function'
        ? target
        : { get: () => target.value, set: (v) => { target.value = v; } };
      if (restore) {
        const value = this.saved(key, codec);
        if (value !== undefined) {
          try {
            access.set(value);
          } catch (error) {
            console.warn(`URL setting ${key} not restored:`, error);
          }
        }
      }
      known.add(key);
      entries.set(key, { codec, default: defaultValue, get: access.get, target });
      return target;
    },

    /** Stop writing the keys registered for these targets, and drop them from the URL. */
    release(targets) {
      for (const [key, entry] of entries) if (targets.includes(entry.target)) entries.delete(key);
    },

    destroy() {
      clearInterval(timer);
    },
  };
}
