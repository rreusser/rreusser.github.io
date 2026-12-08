var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../../../../../blahpack/node_modules/@stdlib/utils/define-property/lib/define_property.js
var require_define_property = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/define-property/lib/define_property.js"(exports, module) {
    "use strict";
    var main = typeof Object.defineProperty === "function" ? Object.defineProperty : null;
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/define-property/lib/has_define_property_support.js
var require_has_define_property_support = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/define-property/lib/has_define_property_support.js"(exports, module) {
    "use strict";
    var defineProperty = require_define_property();
    function hasDefinePropertySupport() {
      try {
        defineProperty({}, "x", {});
        return true;
      } catch (err) {
        return false;
      }
    }
    module.exports = hasDefinePropertySupport;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/define-property/lib/builtin.js
var require_builtin = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/define-property/lib/builtin.js"(exports, module) {
    "use strict";
    var defineProperty = Object.defineProperty;
    module.exports = defineProperty;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/is_number.js
var require_is_number = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/is_number.js"(exports, module) {
    "use strict";
    function isNumber(value) {
      return typeof value === "number";
    }
    module.exports = isNumber;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/zero_pad.js
var require_zero_pad = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/zero_pad.js"(exports, module) {
    "use strict";
    function startsWithMinus(str) {
      return str[0] === "-";
    }
    function zeros(n) {
      var out = "";
      var i;
      for (i = 0; i < n; i++) {
        out += "0";
      }
      return out;
    }
    function zeroPad(str, width, right) {
      var negative = false;
      var pad = width - str.length;
      if (pad < 0) {
        return str;
      }
      if (startsWithMinus(str)) {
        negative = true;
        str = str.substr(1);
      }
      str = right ? str + zeros(pad) : zeros(pad) + str;
      if (negative) {
        str = "-" + str;
      }
      return str;
    }
    module.exports = zeroPad;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/format_integer.js
var require_format_integer = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/format_integer.js"(exports, module) {
    "use strict";
    var isNumber = require_is_number();
    var zeroPad = require_zero_pad();
    var lowercase = String.prototype.toLowerCase;
    var uppercase = String.prototype.toUpperCase;
    function formatInteger2(token) {
      var base;
      var out;
      var i;
      switch (token.specifier) {
        case "b":
          base = 2;
          break;
        case "o":
          base = 8;
          break;
        case "x":
        case "X":
          base = 16;
          break;
        case "d":
        case "i":
        case "u":
        default:
          base = 10;
          break;
      }
      out = token.arg;
      i = parseInt(out, 10);
      if (!isFinite(i)) {
        if (!isNumber(out)) {
          throw new Error("invalid integer. Value: " + out);
        }
        i = 0;
      }
      if (i < 0 && (token.specifier === "u" || base !== 10)) {
        i = 4294967295 + i + 1;
      }
      if (i < 0) {
        out = (-i).toString(base);
        if (token.precision) {
          out = zeroPad(out, token.precision, token.padRight);
        }
        out = "-" + out;
      } else {
        out = i.toString(base);
        if (!i && !token.precision) {
          out = "";
        } else if (token.precision) {
          out = zeroPad(out, token.precision, token.padRight);
        }
        if (token.sign) {
          out = token.sign + out;
        }
      }
      if (base === 16) {
        if (token.alternate) {
          out = "0x" + out;
        }
        out = token.specifier === uppercase.call(token.specifier) ? uppercase.call(out) : lowercase.call(out);
      }
      if (base === 8) {
        if (token.alternate && out.charAt(0) !== "0") {
          out = "0" + out;
        }
      }
      return out;
    }
    module.exports = formatInteger2;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/is_string.js
var require_is_string = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/is_string.js"(exports, module) {
    "use strict";
    function isString(value) {
      return typeof value === "string";
    }
    module.exports = isString;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/format_double.js
var require_format_double = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/format_double.js"(exports, module) {
    "use strict";
    var isNumber = require_is_number();
    var abs = Math.abs;
    var lowercase = String.prototype.toLowerCase;
    var uppercase = String.prototype.toUpperCase;
    var replace = String.prototype.replace;
    var RE_EXP_POS_DIGITS = /e\+(\d)$/;
    var RE_EXP_NEG_DIGITS = /e-(\d)$/;
    var RE_ONLY_DIGITS = /^(\d+)$/;
    var RE_DIGITS_BEFORE_EXP = /^(\d+)e/;
    var RE_TRAILING_PERIOD_ZERO = /\.0$/;
    var RE_PERIOD_ZERO_EXP = /\.0*e/;
    var RE_ZERO_BEFORE_EXP = /(\..*[^0])0*e/;
    function formatDouble(token) {
      var digits;
      var out;
      var f = parseFloat(token.arg);
      if (!isFinite(f)) {
        if (!isNumber(token.arg)) {
          throw new Error("invalid floating-point number. Value: " + out);
        }
        f = token.arg;
      }
      switch (token.specifier) {
        case "e":
        case "E":
          out = f.toExponential(token.precision);
          break;
        case "f":
        case "F":
          out = f.toFixed(token.precision);
          break;
        case "g":
        case "G":
          if (abs(f) < 1e-4) {
            digits = token.precision;
            if (digits > 0) {
              digits -= 1;
            }
            out = f.toExponential(digits);
          } else {
            out = f.toPrecision(token.precision);
          }
          if (!token.alternate) {
            out = replace.call(out, RE_ZERO_BEFORE_EXP, "$1e");
            out = replace.call(out, RE_PERIOD_ZERO_EXP, "e");
            out = replace.call(out, RE_TRAILING_PERIOD_ZERO, "");
          }
          break;
        default:
          throw new Error("invalid double notation. Value: " + token.specifier);
      }
      out = replace.call(out, RE_EXP_POS_DIGITS, "e+0$1");
      out = replace.call(out, RE_EXP_NEG_DIGITS, "e-0$1");
      if (token.alternate) {
        out = replace.call(out, RE_ONLY_DIGITS, "$1.");
        out = replace.call(out, RE_DIGITS_BEFORE_EXP, "$1.e");
      }
      if (f >= 0 && token.sign) {
        out = token.sign + out;
      }
      out = token.specifier === uppercase.call(token.specifier) ? uppercase.call(out) : lowercase.call(out);
      return out;
    }
    module.exports = formatDouble;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/space_pad.js
var require_space_pad = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/space_pad.js"(exports, module) {
    "use strict";
    function spaces(n) {
      var out = "";
      var i;
      for (i = 0; i < n; i++) {
        out += " ";
      }
      return out;
    }
    function spacePad(str, width, right) {
      var pad = width - str.length;
      if (pad < 0) {
        return str;
      }
      str = right ? str + spaces(pad) : spaces(pad) + str;
      return str;
    }
    module.exports = spacePad;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/main.js
var require_main = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/main.js"(exports, module) {
    "use strict";
    var formatInteger2 = require_format_integer();
    var isString = require_is_string();
    var formatDouble = require_format_double();
    var spacePad = require_space_pad();
    var zeroPad = require_zero_pad();
    var fromCharCode = String.fromCharCode;
    var isArray = Array.isArray;
    function isnan(value) {
      return value !== value;
    }
    function initialize(token) {
      var out = {};
      out.specifier = token.specifier;
      out.precision = token.precision === void 0 ? 1 : token.precision;
      out.width = token.width;
      out.flags = token.flags || "";
      out.mapping = token.mapping;
      return out;
    }
    function formatInterpolate(tokens) {
      var hasPeriod;
      var flags;
      var token;
      var flag;
      var num;
      var out;
      var pos;
      var i;
      var j;
      if (!isArray(tokens)) {
        throw new TypeError("invalid argument. First argument must be an array. Value: `" + tokens + "`.");
      }
      out = "";
      pos = 1;
      for (i = 0; i < tokens.length; i++) {
        token = tokens[i];
        if (isString(token)) {
          out += token;
        } else {
          hasPeriod = token.precision !== void 0;
          token = initialize(token);
          if (!token.specifier) {
            throw new TypeError("invalid argument. Token is missing `specifier` property. Index: `" + i + "`. Value: `" + token + "`.");
          }
          if (token.mapping) {
            pos = token.mapping;
          }
          flags = token.flags;
          for (j = 0; j < flags.length; j++) {
            flag = flags.charAt(j);
            switch (flag) {
              case " ":
                token.sign = " ";
                break;
              case "+":
                token.sign = "+";
                break;
              case "-":
                token.padRight = true;
                token.padZeros = false;
                break;
              case "0":
                token.padZeros = flags.indexOf("-") < 0;
                break;
              case "#":
                token.alternate = true;
                break;
              default:
                throw new Error("invalid flag: " + flag);
            }
          }
          if (token.width === "*") {
            token.width = parseInt(arguments[pos], 10);
            pos += 1;
            if (isnan(token.width)) {
              throw new TypeError("the argument for * width at position " + pos + " is not a number. Value: `" + token.width + "`.");
            }
            if (token.width < 0) {
              token.padRight = true;
              token.width = -token.width;
            }
          }
          if (hasPeriod) {
            if (token.precision === "*") {
              token.precision = parseInt(arguments[pos], 10);
              pos += 1;
              if (isnan(token.precision)) {
                throw new TypeError("the argument for * precision at position " + pos + " is not a number. Value: `" + token.precision + "`.");
              }
              if (token.precision < 0) {
                token.precision = 1;
                hasPeriod = false;
              }
            }
          }
          token.arg = arguments[pos];
          switch (token.specifier) {
            case "b":
            case "o":
            case "x":
            case "X":
            case "d":
            case "i":
            case "u":
              if (hasPeriod) {
                token.padZeros = false;
              }
              token.arg = formatInteger2(token);
              break;
            case "s":
              token.maxWidth = hasPeriod ? token.precision : -1;
              token.arg = String(token.arg);
              break;
            case "c":
              if (!isnan(token.arg)) {
                num = parseInt(token.arg, 10);
                if (num < 0 || num > 127) {
                  throw new Error("invalid character code. Value: " + token.arg);
                }
                token.arg = isnan(num) ? String(token.arg) : fromCharCode(num);
              }
              break;
            case "e":
            case "E":
            case "f":
            case "F":
            case "g":
            case "G":
              if (!hasPeriod) {
                token.precision = 6;
              }
              token.arg = formatDouble(token);
              break;
            default:
              throw new Error("invalid specifier: " + token.specifier);
          }
          if (token.maxWidth >= 0 && token.arg.length > token.maxWidth) {
            token.arg = token.arg.substring(0, token.maxWidth);
          }
          if (token.padZeros) {
            token.arg = zeroPad(token.arg, token.width || token.precision, token.padRight);
          } else if (token.width) {
            token.arg = spacePad(token.arg, token.width, token.padRight);
          }
          out += token.arg || "";
          pos += 1;
        }
      }
      return out;
    }
    module.exports = formatInterpolate;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/index.js
var require_lib = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/string/base/format-interpolate/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/string/base/format-tokenize/lib/main.js
var require_main2 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/string/base/format-tokenize/lib/main.js"(exports, module) {
    "use strict";
    var RE = /%(?:([1-9]\d*)\$)?([0 +\-#]*)(\*|\d+)?(?:(\.)(\*|\d+)?)?[hlL]?([%A-Za-z])/g;
    function parse(match) {
      var token = {
        "mapping": match[1] ? parseInt(match[1], 10) : void 0,
        "flags": match[2],
        "width": match[3],
        "precision": match[5],
        "specifier": match[6]
      };
      if (match[4] === "." && match[5] === void 0) {
        token.precision = "1";
      }
      return token;
    }
    function formatTokenize(str) {
      var content;
      var tokens;
      var match;
      var prev;
      tokens = [];
      prev = 0;
      match = RE.exec(str);
      while (match) {
        content = str.slice(prev, RE.lastIndex - match[0].length);
        if (content.length) {
          tokens.push(content);
        }
        tokens.push(parse(match));
        prev = RE.lastIndex;
        match = RE.exec(str);
      }
      content = str.slice(prev);
      if (content.length) {
        tokens.push(content);
      }
      return tokens;
    }
    module.exports = formatTokenize;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/string/base/format-tokenize/lib/index.js
var require_lib2 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/string/base/format-tokenize/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main2();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/string/format/lib/is_string.js
var require_is_string2 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/string/format/lib/is_string.js"(exports, module) {
    "use strict";
    function isString(value) {
      return typeof value === "string";
    }
    module.exports = isString;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/string/format/lib/main.js
var require_main3 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/string/format/lib/main.js"(exports, module) {
    "use strict";
    var interpolate = require_lib();
    var tokenize = require_lib2();
    var isString = require_is_string2();
    function format2(str) {
      var args;
      var i;
      if (!isString(str)) {
        throw new TypeError(format2("invalid argument. First argument must be a string. Value: `%s`.", str));
      }
      args = [tokenize(str)];
      for (i = 1; i < arguments.length; i++) {
        args.push(arguments[i]);
      }
      return interpolate.apply(null, args);
    }
    module.exports = format2;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/string/format/lib/index.js
var require_lib3 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/string/format/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main3();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/define-property/lib/polyfill.js
var require_polyfill = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/define-property/lib/polyfill.js"(exports, module) {
    "use strict";
    var format2 = require_lib3();
    var objectProtoype = Object.prototype;
    var toStr = objectProtoype.toString;
    var defineGetter = objectProtoype.__defineGetter__;
    var defineSetter = objectProtoype.__defineSetter__;
    var lookupGetter = objectProtoype.__lookupGetter__;
    var lookupSetter = objectProtoype.__lookupSetter__;
    function defineProperty(obj, prop, descriptor) {
      var prototype;
      var hasValue;
      var hasGet;
      var hasSet;
      if (typeof obj !== "object" || obj === null || toStr.call(obj) === "[object Array]") {
        throw new TypeError(format2("invalid argument. First argument must be an object. Value: `%s`.", obj));
      }
      if (typeof descriptor !== "object" || descriptor === null || toStr.call(descriptor) === "[object Array]") {
        throw new TypeError(format2("invalid argument. Property descriptor must be an object. Value: `%s`.", descriptor));
      }
      hasValue = "value" in descriptor;
      if (hasValue) {
        if (lookupGetter.call(obj, prop) || lookupSetter.call(obj, prop)) {
          prototype = obj.__proto__;
          obj.__proto__ = objectProtoype;
          delete obj[prop];
          obj[prop] = descriptor.value;
          obj.__proto__ = prototype;
        } else {
          obj[prop] = descriptor.value;
        }
      }
      hasGet = "get" in descriptor;
      hasSet = "set" in descriptor;
      if (hasValue && (hasGet || hasSet)) {
        throw new Error("invalid argument. Cannot specify one or more accessors and a value or writable attribute in the property descriptor.");
      }
      if (hasGet && defineGetter) {
        defineGetter.call(obj, prop, descriptor.get);
      }
      if (hasSet && defineSetter) {
        defineSetter.call(obj, prop, descriptor.set);
      }
      return obj;
    }
    module.exports = defineProperty;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/define-property/lib/index.js
var require_lib4 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/define-property/lib/index.js"(exports, module) {
    "use strict";
    var hasDefinePropertySupport = require_has_define_property_support();
    var builtin = require_builtin();
    var polyfill = require_polyfill();
    var defineProperty;
    if (hasDefinePropertySupport()) {
      defineProperty = builtin;
    } else {
      defineProperty = polyfill;
    }
    module.exports = defineProperty;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/define-nonenumerable-read-only-property/lib/main.js
var require_main4 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/define-nonenumerable-read-only-property/lib/main.js"(exports, module) {
    "use strict";
    var defineProperty = require_lib4();
    function setNonEnumerableReadOnly(obj, prop, value) {
      defineProperty(obj, prop, {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        "value": value
      });
    }
    module.exports = setNonEnumerableReadOnly;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/define-nonenumerable-read-only-property/lib/index.js
var require_lib5 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/define-nonenumerable-read-only-property/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main4();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-number/lib/primitive.js
var require_primitive = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-number/lib/primitive.js"(exports, module) {
    "use strict";
    function isNumber(value) {
      return typeof value === "number";
    }
    module.exports = isNumber;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/has-symbol-support/lib/main.js
var require_main5 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/has-symbol-support/lib/main.js"(exports, module) {
    "use strict";
    function hasSymbolSupport() {
      return typeof Symbol === "function" && typeof /* @__PURE__ */ Symbol("foo") === "symbol";
    }
    module.exports = hasSymbolSupport;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/has-symbol-support/lib/index.js
var require_lib6 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/has-symbol-support/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main5();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/has-tostringtag-support/lib/main.js
var require_main6 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/has-tostringtag-support/lib/main.js"(exports, module) {
    "use strict";
    var hasSymbols = require_lib6();
    var FLG = hasSymbols();
    function hasToStringTagSupport() {
      return FLG && typeof Symbol.toStringTag === "symbol";
    }
    module.exports = hasToStringTagSupport;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/has-tostringtag-support/lib/index.js
var require_lib7 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/has-tostringtag-support/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main6();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/native-class/lib/tostring.js
var require_tostring = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/native-class/lib/tostring.js"(exports, module) {
    "use strict";
    var toStr = Object.prototype.toString;
    module.exports = toStr;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/native-class/lib/main.js
var require_main7 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/native-class/lib/main.js"(exports, module) {
    "use strict";
    var toStr = require_tostring();
    function nativeClass(v) {
      return toStr.call(v);
    }
    module.exports = nativeClass;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/has-own-property/lib/main.js
var require_main8 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/has-own-property/lib/main.js"(exports, module) {
    "use strict";
    var has = Object.prototype.hasOwnProperty;
    function hasOwnProp(value, property) {
      if (value === void 0 || value === null) {
        return false;
      }
      return has.call(value, property);
    }
    module.exports = hasOwnProp;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/has-own-property/lib/index.js
var require_lib8 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/has-own-property/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main8();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/symbol/ctor/lib/main.js
var require_main9 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/symbol/ctor/lib/main.js"(exports, module) {
    "use strict";
    var Sym = typeof Symbol === "function" ? Symbol : void 0;
    module.exports = Sym;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/symbol/ctor/lib/index.js
var require_lib9 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/symbol/ctor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main9();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/native-class/lib/tostringtag.js
var require_tostringtag = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/native-class/lib/tostringtag.js"(exports, module) {
    "use strict";
    var Symbol2 = require_lib9();
    var toStrTag = typeof Symbol2 === "function" ? Symbol2.toStringTag : "";
    module.exports = toStrTag;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/native-class/lib/polyfill.js
var require_polyfill2 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/native-class/lib/polyfill.js"(exports, module) {
    "use strict";
    var hasOwnProp = require_lib8();
    var toStringTag = require_tostringtag();
    var toStr = require_tostring();
    function nativeClass(v) {
      var isOwn;
      var tag;
      var out;
      if (v === null || v === void 0) {
        return toStr.call(v);
      }
      tag = v[toStringTag];
      isOwn = hasOwnProp(v, toStringTag);
      try {
        v[toStringTag] = void 0;
      } catch (err) {
        return toStr.call(v);
      }
      out = toStr.call(v);
      if (isOwn) {
        v[toStringTag] = tag;
      } else {
        delete v[toStringTag];
      }
      return out;
    }
    module.exports = nativeClass;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/native-class/lib/index.js
var require_lib10 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/native-class/lib/index.js"(exports, module) {
    "use strict";
    var hasToStringTag = require_lib7();
    var builtin = require_main7();
    var polyfill = require_polyfill2();
    var main;
    if (hasToStringTag()) {
      main = polyfill;
    } else {
      main = builtin;
    }
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/number/ctor/lib/main.js
var require_main10 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/number/ctor/lib/main.js"(exports, module) {
    "use strict";
    module.exports = Number;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/number/ctor/lib/index.js
var require_lib11 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/number/ctor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main10();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-number/lib/tostring.js
var require_tostring2 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-number/lib/tostring.js"(exports, module) {
    "use strict";
    var Number2 = require_lib11();
    var toString = Number2.prototype.toString;
    module.exports = toString;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-number/lib/try2serialize.js
var require_try2serialize = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-number/lib/try2serialize.js"(exports, module) {
    "use strict";
    var toString = require_tostring2();
    function test(value) {
      try {
        toString.call(value);
        return true;
      } catch (err) {
        return false;
      }
    }
    module.exports = test;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-number/lib/object.js
var require_object = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-number/lib/object.js"(exports, module) {
    "use strict";
    var hasToStringTag = require_lib7();
    var nativeClass = require_lib10();
    var Number2 = require_lib11();
    var test = require_try2serialize();
    var FLG = hasToStringTag();
    function isNumber(value) {
      if (typeof value === "object") {
        if (value instanceof Number2) {
          return true;
        }
        if (FLG) {
          return test(value);
        }
        return nativeClass(value) === "[object Number]";
      }
      return false;
    }
    module.exports = isNumber;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-number/lib/main.js
var require_main11 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-number/lib/main.js"(exports, module) {
    "use strict";
    var isPrimitive = require_primitive();
    var isObject = require_object();
    function isNumber(value) {
      return isPrimitive(value) || isObject(value);
    }
    module.exports = isNumber;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-number/lib/index.js
var require_lib12 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-number/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main11();
    var isPrimitive = require_primitive();
    var isObject = require_object();
    setReadOnly(main, "isPrimitive", isPrimitive);
    setReadOnly(main, "isObject", isObject);
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/constants/float64/pinf/lib/index.js
var require_lib13 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/constants/float64/pinf/lib/index.js"(exports, module) {
    "use strict";
    var FLOAT64_PINF = Number.POSITIVE_INFINITY;
    module.exports = FLOAT64_PINF;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/constants/float64/ninf/lib/index.js
var require_lib14 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/constants/float64/ninf/lib/index.js"(exports, module) {
    "use strict";
    var Number2 = require_lib11();
    var FLOAT64_NINF = Number2.NEGATIVE_INFINITY;
    module.exports = FLOAT64_NINF;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/math/base/special/floor/lib/main.js
var require_main12 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/math/base/special/floor/lib/main.js"(exports, module) {
    "use strict";
    var floor = Math.floor;
    module.exports = floor;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/math/base/special/floor/lib/index.js
var require_lib15 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/math/base/special/floor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main12();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/math/base/assert/is-integer/lib/main.js
var require_main13 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/math/base/assert/is-integer/lib/main.js"(exports, module) {
    "use strict";
    var floor = require_lib15();
    function isInteger(x) {
      return floor(x) === x;
    }
    module.exports = isInteger;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/math/base/assert/is-integer/lib/index.js
var require_lib16 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/math/base/assert/is-integer/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main13();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-integer/lib/integer.js
var require_integer = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-integer/lib/integer.js"(exports, module) {
    "use strict";
    var PINF = require_lib13();
    var NINF = require_lib14();
    var isInt = require_lib16();
    function isInteger(value) {
      return value < PINF && value > NINF && isInt(value);
    }
    module.exports = isInteger;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-integer/lib/primitive.js
var require_primitive2 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-integer/lib/primitive.js"(exports, module) {
    "use strict";
    var isNumber = require_lib12().isPrimitive;
    var isInt = require_integer();
    function isInteger(value) {
      return isNumber(value) && isInt(value);
    }
    module.exports = isInteger;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-integer/lib/object.js
var require_object2 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-integer/lib/object.js"(exports, module) {
    "use strict";
    var isNumber = require_lib12().isObject;
    var isInt = require_integer();
    function isInteger(value) {
      return isNumber(value) && isInt(value.valueOf());
    }
    module.exports = isInteger;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-integer/lib/main.js
var require_main14 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-integer/lib/main.js"(exports, module) {
    "use strict";
    var isPrimitive = require_primitive2();
    var isObject = require_object2();
    function isInteger(value) {
      return isPrimitive(value) || isObject(value);
    }
    module.exports = isInteger;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-integer/lib/index.js
var require_lib17 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-integer/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main14();
    var isPrimitive = require_primitive2();
    var isObject = require_object2();
    setReadOnly(main, "isPrimitive", isPrimitive);
    setReadOnly(main, "isObject", isObject);
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-nonnegative-integer/lib/primitive.js
var require_primitive3 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-nonnegative-integer/lib/primitive.js"(exports, module) {
    "use strict";
    var isInteger = require_lib17().isPrimitive;
    function isNonNegativeInteger(value) {
      return isInteger(value) && value >= 0;
    }
    module.exports = isNonNegativeInteger;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-nonnegative-integer/lib/object.js
var require_object3 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-nonnegative-integer/lib/object.js"(exports, module) {
    "use strict";
    var isInteger = require_lib17().isObject;
    function isNonNegativeInteger(value) {
      return isInteger(value) && value.valueOf() >= 0;
    }
    module.exports = isNonNegativeInteger;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-nonnegative-integer/lib/main.js
var require_main15 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-nonnegative-integer/lib/main.js"(exports, module) {
    "use strict";
    var isPrimitive = require_primitive3();
    var isObject = require_object3();
    function isNonNegativeInteger(value) {
      return isPrimitive(value) || isObject(value);
    }
    module.exports = isNonNegativeInteger;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-nonnegative-integer/lib/index.js
var require_lib18 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-nonnegative-integer/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main15();
    var isPrimitive = require_primitive3();
    var isObject = require_object3();
    setReadOnly(main, "isPrimitive", isPrimitive);
    setReadOnly(main, "isObject", isObject);
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/constants/array/max-array-length/lib/index.js
var require_lib19 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/constants/array/max-array-length/lib/index.js"(exports, module) {
    "use strict";
    var MAX_ARRAY_LENGTH = 4294967295 >>> 0;
    module.exports = MAX_ARRAY_LENGTH;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-array-like-object/lib/main.js
var require_main16 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-array-like-object/lib/main.js"(exports, module) {
    "use strict";
    var isInteger = require_lib16();
    var MAX_LENGTH = require_lib19();
    function isArrayLikeObject(value) {
      return typeof value === "object" && value !== null && typeof value.length === "number" && isInteger(value.length) && value.length >= 0 && value.length <= MAX_LENGTH;
    }
    module.exports = isArrayLikeObject;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-array-like-object/lib/index.js
var require_lib20 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-array-like-object/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main16();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/constants/array/max-typed-array-length/lib/index.js
var require_lib21 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/constants/array/max-typed-array-length/lib/index.js"(exports, module) {
    "use strict";
    var MAX_TYPED_ARRAY_LENGTH = 9007199254740991;
    module.exports = MAX_TYPED_ARRAY_LENGTH;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-collection/lib/main.js
var require_main17 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-collection/lib/main.js"(exports, module) {
    "use strict";
    var isInteger = require_lib16();
    var MAX_LENGTH = require_lib21();
    function isCollection(value) {
      return typeof value === "object" && value !== null && typeof value.length === "number" && isInteger(value.length) && value.length >= 0 && value.length <= MAX_LENGTH;
    }
    module.exports = isCollection;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-collection/lib/index.js
var require_lib22 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-collection/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main17();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-arraybuffer/lib/main.js
var require_main18 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-arraybuffer/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib10();
    var hasArrayBuffer = typeof ArrayBuffer === "function";
    function isArrayBuffer(value) {
      return hasArrayBuffer && value instanceof ArrayBuffer || // eslint-disable-line stdlib/require-globals
      nativeClass(value) === "[object ArrayBuffer]";
    }
    module.exports = isArrayBuffer;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-arraybuffer/lib/index.js
var require_lib23 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-arraybuffer/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main18();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-array/lib/main.js
var require_main19 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-array/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib10();
    var f;
    function isArray(value) {
      return nativeClass(value) === "[object Array]";
    }
    if (Array.isArray) {
      f = Array.isArray;
    } else {
      f = isArray;
    }
    module.exports = f;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-array/lib/index.js
var require_lib24 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-array/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main19();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-object/lib/main.js
var require_main20 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-object/lib/main.js"(exports, module) {
    "use strict";
    var isArray = require_lib24();
    function isObject(value) {
      return typeof value === "object" && value !== null && !isArray(value);
    }
    module.exports = isObject;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-object/lib/index.js
var require_lib25 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-object/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main20();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/tools/array-function/lib/main.js
var require_main21 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/tools/array-function/lib/main.js"(exports, module) {
    "use strict";
    var isArray = require_lib24();
    var format2 = require_lib3();
    function arrayfcn(predicate) {
      if (typeof predicate !== "function") {
        throw new TypeError(format2("invalid argument. Must provide a function. Value: `%s`.", predicate));
      }
      return every;
      function every(value) {
        var len;
        var i;
        if (!isArray(value)) {
          return false;
        }
        len = value.length;
        if (len === 0) {
          return false;
        }
        for (i = 0; i < len; i++) {
          if (predicate(value[i]) === false) {
            return false;
          }
        }
        return true;
      }
    }
    module.exports = arrayfcn;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/tools/array-function/lib/index.js
var require_lib26 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/tools/array-function/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main21();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-string/lib/primitive.js
var require_primitive4 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-string/lib/primitive.js"(exports, module) {
    "use strict";
    function isString(value) {
      return typeof value === "string";
    }
    module.exports = isString;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-string/lib/valueof.js
var require_valueof = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-string/lib/valueof.js"(exports, module) {
    "use strict";
    var valueOf = String.prototype.valueOf;
    module.exports = valueOf;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-string/lib/try2valueof.js
var require_try2valueof = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-string/lib/try2valueof.js"(exports, module) {
    "use strict";
    var valueOf = require_valueof();
    function test(value) {
      try {
        valueOf.call(value);
        return true;
      } catch (err) {
        return false;
      }
    }
    module.exports = test;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-string/lib/object.js
var require_object4 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-string/lib/object.js"(exports, module) {
    "use strict";
    var hasToStringTag = require_lib7();
    var nativeClass = require_lib10();
    var test = require_try2valueof();
    var FLG = hasToStringTag();
    function isString(value) {
      if (typeof value === "object") {
        if (value instanceof String) {
          return true;
        }
        if (FLG) {
          return test(value);
        }
        return nativeClass(value) === "[object String]";
      }
      return false;
    }
    module.exports = isString;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-string/lib/main.js
var require_main22 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-string/lib/main.js"(exports, module) {
    "use strict";
    var isPrimitive = require_primitive4();
    var isObject = require_object4();
    function isString(value) {
      return isPrimitive(value) || isObject(value);
    }
    module.exports = isString;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-string/lib/index.js
var require_lib27 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-string/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main22();
    var isPrimitive = require_primitive4();
    var isObject = require_object4();
    setReadOnly(main, "isPrimitive", isPrimitive);
    setReadOnly(main, "isObject", isObject);
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-string-array/lib/index.js
var require_lib28 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-string-array/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var arrayfun = require_lib26();
    var isString = require_lib27();
    var isPrimitiveArray = arrayfun(isString.isPrimitive);
    var isObjectArray = arrayfun(isString.isObject);
    var isStringArray = arrayfun(isString);
    setReadOnly(isStringArray, "primitives", isPrimitiveArray);
    setReadOnly(isStringArray, "objects", isObjectArray);
    module.exports = isStringArray;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/type-of/lib/fixtures/re.js
var require_re = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/type-of/lib/fixtures/re.js"(exports, module) {
    "use strict";
    var RE = /./;
    module.exports = RE;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-boolean/lib/primitive.js
var require_primitive5 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-boolean/lib/primitive.js"(exports, module) {
    "use strict";
    function isBoolean(value) {
      return typeof value === "boolean";
    }
    module.exports = isBoolean;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/boolean/ctor/lib/main.js
var require_main23 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/boolean/ctor/lib/main.js"(exports, module) {
    "use strict";
    var Bool = Boolean;
    module.exports = Bool;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/boolean/ctor/lib/index.js
var require_lib29 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/boolean/ctor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main23();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-boolean/lib/tostring.js
var require_tostring3 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-boolean/lib/tostring.js"(exports, module) {
    "use strict";
    var toString = Boolean.prototype.toString;
    module.exports = toString;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-boolean/lib/try2serialize.js
var require_try2serialize2 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-boolean/lib/try2serialize.js"(exports, module) {
    "use strict";
    var toString = require_tostring3();
    function test(value) {
      try {
        toString.call(value);
        return true;
      } catch (err) {
        return false;
      }
    }
    module.exports = test;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-boolean/lib/object.js
var require_object5 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-boolean/lib/object.js"(exports, module) {
    "use strict";
    var hasToStringTag = require_lib7();
    var nativeClass = require_lib10();
    var Boolean2 = require_lib29();
    var test = require_try2serialize2();
    var FLG = hasToStringTag();
    function isBoolean(value) {
      if (typeof value === "object") {
        if (value instanceof Boolean2) {
          return true;
        }
        if (FLG) {
          return test(value);
        }
        return nativeClass(value) === "[object Boolean]";
      }
      return false;
    }
    module.exports = isBoolean;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-boolean/lib/main.js
var require_main24 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-boolean/lib/main.js"(exports, module) {
    "use strict";
    var isPrimitive = require_primitive5();
    var isObject = require_object5();
    function isBoolean(value) {
      return isPrimitive(value) || isObject(value);
    }
    module.exports = isBoolean;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-boolean/lib/index.js
var require_lib30 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-boolean/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main24();
    var isPrimitive = require_primitive5();
    var isObject = require_object5();
    setReadOnly(main, "isPrimitive", isPrimitive);
    setReadOnly(main, "isObject", isObject);
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/global/lib/codegen.js
var require_codegen = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/global/lib/codegen.js"(exports, module) {
    "use strict";
    function getGlobal() {
      return new Function("return this;")();
    }
    module.exports = getGlobal;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/global/lib/self.js
var require_self = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/global/lib/self.js"(exports, module) {
    "use strict";
    var obj = typeof self === "object" ? self : null;
    module.exports = obj;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/global/lib/window.js
var require_window = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/global/lib/window.js"(exports, module) {
    "use strict";
    var obj = typeof window === "object" ? window : null;
    module.exports = obj;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/global/lib/global.js
var require_global = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/global/lib/global.js"(exports, module) {
    "use strict";
    var obj = typeof global === "object" ? global : null;
    module.exports = obj;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/global/lib/global_this.js
var require_global_this = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/global/lib/global_this.js"(exports, module) {
    "use strict";
    var obj = typeof globalThis === "object" ? globalThis : null;
    module.exports = obj;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/global/lib/main.js
var require_main25 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/global/lib/main.js"(exports, module) {
    "use strict";
    var isBoolean = require_lib30().isPrimitive;
    var format2 = require_lib3();
    var getThis = require_codegen();
    var Self = require_self();
    var Win = require_window();
    var Global = require_global();
    var GlobalThis = require_global_this();
    function getGlobal(codegen) {
      if (arguments.length) {
        if (!isBoolean(codegen)) {
          throw new TypeError(format2("invalid argument. Must provide a boolean. Value: `%s`.", codegen));
        }
        if (codegen) {
          return getThis();
        }
      }
      if (GlobalThis) {
        return GlobalThis;
      }
      if (Self) {
        return Self;
      }
      if (Win) {
        return Win;
      }
      if (Global) {
        return Global;
      }
      throw new Error("unexpected error. Unable to resolve global object.");
    }
    module.exports = getGlobal;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/global/lib/index.js
var require_lib31 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/global/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main25();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/type-of/lib/fixtures/nodelist.js
var require_nodelist = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/type-of/lib/fixtures/nodelist.js"(exports, module) {
    "use strict";
    var getGlobal = require_lib31();
    var root = getGlobal();
    var nodeList = root.document && root.document.childNodes;
    module.exports = nodeList;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/type-of/lib/fixtures/typedarray.js
var require_typedarray = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/type-of/lib/fixtures/typedarray.js"(exports, module) {
    "use strict";
    var typedarray = Int8Array;
    module.exports = typedarray;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/type-of/lib/check.js
var require_check = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/type-of/lib/check.js"(exports, module) {
    "use strict";
    var RE = require_re();
    var nodeList = require_nodelist();
    var typedarray = require_typedarray();
    function check() {
      if (
        // Chrome 1-12 returns 'function' for regular expression instances (see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof):
        typeof RE === "function" || // Safari 8 returns 'object' for typed array and weak map constructors (underscore #1929):
        typeof typedarray === "object" || // PhantomJS 1.9 returns 'function' for `NodeList` instances (underscore #2236):
        typeof nodeList === "function"
      ) {
        return true;
      }
      return false;
    }
    module.exports = check;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/regexp/function-name/lib/main.js
var require_main26 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/regexp/function-name/lib/main.js"(exports, module) {
    "use strict";
    function reFunctionName() {
      return /^\s*function\s*([^(]*)/i;
    }
    module.exports = reFunctionName;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/regexp/function-name/lib/regexp.js
var require_regexp = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/regexp/function-name/lib/regexp.js"(exports, module) {
    "use strict";
    var reFunctionName = require_main26();
    var RE_FUNCTION_NAME = reFunctionName();
    module.exports = RE_FUNCTION_NAME;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/regexp/function-name/lib/index.js
var require_lib32 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/regexp/function-name/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main26();
    var REGEXP = require_regexp();
    setReadOnly(main, "REGEXP", REGEXP);
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-object-like/lib/main.js
var require_main27 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-object-like/lib/main.js"(exports, module) {
    "use strict";
    function isObjectLike(value) {
      return value !== null && typeof value === "object";
    }
    module.exports = isObjectLike;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-object-like/lib/index.js
var require_lib33 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-object-like/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var arrayfun = require_lib26();
    var main = require_main27();
    var isObjectLikeArray = arrayfun(main);
    setReadOnly(main, "isObjectLikeArray", isObjectLikeArray);
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-buffer/lib/main.js
var require_main28 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-buffer/lib/main.js"(exports, module) {
    "use strict";
    var isObjectLike = require_lib33();
    function isBuffer(value) {
      return isObjectLike(value) && // eslint-disable-next-line no-underscore-dangle
      (value._isBuffer || // for envs missing Object.prototype.constructor (e.g., Safari 5-7)
      value.constructor && // WARNING: `typeof` is not a foolproof check, as certain envs consider RegExp and NodeList instances to be functions
      typeof value.constructor.isBuffer === "function" && value.constructor.isBuffer(value));
    }
    module.exports = isBuffer;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-buffer/lib/index.js
var require_lib34 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-buffer/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main28();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/constructor-name/lib/main.js
var require_main29 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/constructor-name/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib10();
    var RE = require_lib32().REGEXP;
    var isBuffer = require_lib34();
    function constructorName(v) {
      var match;
      var name;
      var ctor;
      name = nativeClass(v).slice(8, -1);
      if ((name === "Object" || name === "Error") && v.constructor) {
        ctor = v.constructor;
        if (typeof ctor.name === "string") {
          return ctor.name;
        }
        match = RE.exec(ctor.toString());
        if (match) {
          return match[1];
        }
      }
      if (isBuffer(v)) {
        return "Buffer";
      }
      return name;
    }
    module.exports = constructorName;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/constructor-name/lib/index.js
var require_lib35 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/constructor-name/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main29();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/type-of/lib/main.js
var require_main30 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/type-of/lib/main.js"(exports, module) {
    "use strict";
    var ctorName = require_lib35();
    function typeOf(v) {
      var type;
      if (v === null) {
        return "null";
      }
      type = typeof v;
      if (type === "object") {
        return ctorName(v).toLowerCase();
      }
      return type;
    }
    module.exports = typeOf;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/type-of/lib/polyfill.js
var require_polyfill3 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/type-of/lib/polyfill.js"(exports, module) {
    "use strict";
    var ctorName = require_lib35();
    function typeOf(v) {
      return ctorName(v).toLowerCase();
    }
    module.exports = typeOf;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/type-of/lib/index.js
var require_lib36 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/type-of/lib/index.js"(exports, module) {
    "use strict";
    var usePolyfill = require_check();
    var builtin = require_main30();
    var polyfill = require_polyfill3();
    var main = usePolyfill() ? polyfill : builtin;
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-function/lib/main.js
var require_main31 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-function/lib/main.js"(exports, module) {
    "use strict";
    var typeOf = require_lib36();
    function isFunction(value) {
      return typeOf(value) === "function";
    }
    module.exports = isFunction;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-function/lib/index.js
var require_lib37 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-function/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main31();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/complex/float64/ctor/lib/tostring.js
var require_tostring4 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/complex/float64/ctor/lib/tostring.js"(exports, module) {
    "use strict";
    function toString() {
      var str = "" + this.re;
      if (this.im < 0) {
        str += " - " + -this.im;
      } else {
        str += " + " + this.im;
      }
      str += "i";
      return str;
    }
    module.exports = toString;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/complex/float64/ctor/lib/tojson.js
var require_tojson = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/complex/float64/ctor/lib/tojson.js"(exports, module) {
    "use strict";
    function toJSON() {
      var out = {};
      out.type = "Complex128";
      out.re = this.re;
      out.im = this.im;
      return out;
    }
    module.exports = toJSON;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/complex/float64/ctor/lib/main.js
var require_main32 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/complex/float64/ctor/lib/main.js"(exports, module) {
    "use strict";
    var isNumber = require_lib12().isPrimitive;
    var defineProperty = require_lib4();
    var setReadOnly = require_lib5();
    var format2 = require_lib3();
    var toStr = require_tostring4();
    var toJSON = require_tojson();
    function Complex12815(real2, imag2) {
      if (!(this instanceof Complex12815)) {
        throw new TypeError("invalid invocation. Constructor must be called with the `new` keyword.");
      }
      if (!isNumber(real2)) {
        throw new TypeError(format2("invalid argument. Real component must be a number. Value: `%s`.", real2));
      }
      if (!isNumber(imag2)) {
        throw new TypeError(format2("invalid argument. Imaginary component must be a number. Value: `%s`.", imag2));
      }
      defineProperty(this, "re", {
        "configurable": false,
        "enumerable": true,
        "writable": false,
        "value": real2
      });
      defineProperty(this, "im", {
        "configurable": false,
        "enumerable": true,
        "writable": false,
        "value": imag2
      });
      return this;
    }
    setReadOnly(Complex12815, "BYTES_PER_ELEMENT", 8);
    setReadOnly(Complex12815.prototype, "BYTES_PER_ELEMENT", 8);
    setReadOnly(Complex12815.prototype, "byteLength", 16);
    setReadOnly(Complex12815.prototype, "toString", toStr);
    setReadOnly(Complex12815.prototype, "toJSON", toJSON);
    module.exports = Complex12815;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/complex/float64/ctor/lib/index.js
var require_lib38 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/complex/float64/ctor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main32();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/number/float64/base/to-float32/lib/main.js
var require_main33 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/number/float64/base/to-float32/lib/main.js"(exports, module) {
    "use strict";
    var fround = typeof Math.fround === "function" ? Math.fround : null;
    module.exports = fround;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-float32array/lib/main.js
var require_main34 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-float32array/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib10();
    var hasFloat32Array = typeof Float32Array === "function";
    function isFloat32Array(value) {
      return hasFloat32Array && value instanceof Float32Array || // eslint-disable-line stdlib/require-globals
      nativeClass(value) === "[object Float32Array]";
    }
    module.exports = isFloat32Array;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-float32array/lib/index.js
var require_lib39 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-float32array/lib/index.js"(exports, module) {
    "use strict";
    var isFloat32Array = require_main34();
    module.exports = isFloat32Array;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/has-float32array-support/lib/float32array.js
var require_float32array = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/has-float32array-support/lib/float32array.js"(exports, module) {
    "use strict";
    var main = typeof Float32Array === "function" ? Float32Array : null;
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/has-float32array-support/lib/main.js
var require_main35 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/has-float32array-support/lib/main.js"(exports, module) {
    "use strict";
    var isFloat32Array = require_lib39();
    var PINF = require_lib13();
    var GlobalFloat32Array = require_float32array();
    function hasFloat32ArraySupport() {
      var bool;
      var arr;
      if (typeof GlobalFloat32Array !== "function") {
        return false;
      }
      try {
        arr = new GlobalFloat32Array([1, 3.14, -3.14, 5e40]);
        bool = isFloat32Array(arr) && arr[0] === 1 && arr[1] === 3.140000104904175 && arr[2] === -3.140000104904175 && arr[3] === PINF;
      } catch (err) {
        bool = false;
      }
      return bool;
    }
    module.exports = hasFloat32ArraySupport;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/has-float32array-support/lib/index.js
var require_lib40 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/has-float32array-support/lib/index.js"(exports, module) {
    "use strict";
    var hasFloat32ArraySupport = require_main35();
    module.exports = hasFloat32ArraySupport;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/float32/lib/main.js
var require_main36 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/float32/lib/main.js"(exports, module) {
    "use strict";
    var ctor = typeof Float32Array === "function" ? Float32Array : void 0;
    module.exports = ctor;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/float32/lib/polyfill.js
var require_polyfill4 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/float32/lib/polyfill.js"(exports, module) {
    "use strict";
    function polyfill() {
      throw new Error("not implemented");
    }
    module.exports = polyfill;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/float32/lib/index.js
var require_lib41 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/float32/lib/index.js"(exports, module) {
    "use strict";
    var hasFloat32ArraySupport = require_lib40();
    var builtin = require_main36();
    var polyfill = require_polyfill4();
    var ctor;
    if (hasFloat32ArraySupport()) {
      ctor = builtin;
    } else {
      ctor = polyfill;
    }
    module.exports = ctor;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/number/float64/base/to-float32/lib/polyfill.js
var require_polyfill5 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/number/float64/base/to-float32/lib/polyfill.js"(exports, module) {
    "use strict";
    var Float32Array2 = require_lib41();
    var FLOAT32_VIEW = new Float32Array2(1);
    function float64ToFloat32(x) {
      FLOAT32_VIEW[0] = x;
      return FLOAT32_VIEW[0];
    }
    module.exports = float64ToFloat32;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/number/float64/base/to-float32/lib/index.js
var require_lib42 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/number/float64/base/to-float32/lib/index.js"(exports, module) {
    "use strict";
    var builtin = require_main33();
    var polyfill = require_polyfill5();
    var float64ToFloat32;
    if (typeof builtin === "function") {
      float64ToFloat32 = builtin;
    } else {
      float64ToFloat32 = polyfill;
    }
    module.exports = float64ToFloat32;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/complex/float32/ctor/lib/tostring.js
var require_tostring5 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/complex/float32/ctor/lib/tostring.js"(exports, module) {
    "use strict";
    function toString() {
      var str = "" + this.re;
      if (this.im < 0) {
        str += " - " + -this.im;
      } else {
        str += " + " + this.im;
      }
      str += "i";
      return str;
    }
    module.exports = toString;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/complex/float32/ctor/lib/tojson.js
var require_tojson2 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/complex/float32/ctor/lib/tojson.js"(exports, module) {
    "use strict";
    function toJSON() {
      var out = {};
      out.type = "Complex64";
      out.re = this.re;
      out.im = this.im;
      return out;
    }
    module.exports = toJSON;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/complex/float32/ctor/lib/main.js
var require_main37 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/complex/float32/ctor/lib/main.js"(exports, module) {
    "use strict";
    var isNumber = require_lib12().isPrimitive;
    var defineProperty = require_lib4();
    var setReadOnly = require_lib5();
    var float64ToFloat32 = require_lib42();
    var format2 = require_lib3();
    var toStr = require_tostring5();
    var toJSON = require_tojson2();
    function Complex64(real2, imag2) {
      if (!(this instanceof Complex64)) {
        throw new TypeError("invalid invocation. Constructor must be called with the `new` keyword.");
      }
      if (!isNumber(real2)) {
        throw new TypeError(format2("invalid argument. Real component must be a number. Value: `%s`.", real2));
      }
      if (!isNumber(imag2)) {
        throw new TypeError(format2("invalid argument. Imaginary component must be a number. Value: `%s`.", imag2));
      }
      defineProperty(this, "re", {
        "configurable": false,
        "enumerable": true,
        "writable": false,
        "value": float64ToFloat32(real2)
      });
      defineProperty(this, "im", {
        "configurable": false,
        "enumerable": true,
        "writable": false,
        "value": float64ToFloat32(imag2)
      });
      return this;
    }
    setReadOnly(Complex64, "BYTES_PER_ELEMENT", 4);
    setReadOnly(Complex64.prototype, "BYTES_PER_ELEMENT", 4);
    setReadOnly(Complex64.prototype, "byteLength", 8);
    setReadOnly(Complex64.prototype, "toString", toStr);
    setReadOnly(Complex64.prototype, "toJSON", toJSON);
    module.exports = Complex64;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/complex/float32/ctor/lib/index.js
var require_lib43 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/complex/float32/ctor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main37();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-complex-like/lib/main.js
var require_main38 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-complex-like/lib/main.js"(exports, module) {
    "use strict";
    var Complex12815 = require_lib38();
    var Complex64 = require_lib43();
    function isComplexLike(value) {
      if (value instanceof Complex12815 || value instanceof Complex64) {
        return true;
      }
      return typeof value === "object" && value !== null && typeof value.re === "number" && typeof value.im === "number";
    }
    module.exports = isComplexLike;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-complex-like/lib/index.js
var require_lib44 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-complex-like/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main38();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/math/base/assert/is-even/lib/main.js
var require_main39 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/math/base/assert/is-even/lib/main.js"(exports, module) {
    "use strict";
    var isInteger = require_lib16();
    function isEven(x) {
      return isInteger(x / 2);
    }
    module.exports = isEven;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/math/base/assert/is-even/lib/index.js
var require_lib45 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/math/base/assert/is-even/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main39();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/base/assert/is-complex64array/lib/main.js
var require_main40 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/base/assert/is-complex64array/lib/main.js"(exports, module) {
    "use strict";
    var BYTES_PER_ELEMENT = 8;
    function isComplex64Array(value) {
      return typeof value === "object" && value !== null && value.constructor.name === "Complex64Array" && value.BYTES_PER_ELEMENT === BYTES_PER_ELEMENT;
    }
    module.exports = isComplex64Array;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/base/assert/is-complex64array/lib/index.js
var require_lib46 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/base/assert/is-complex64array/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main40();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/base/assert/is-complex128array/lib/main.js
var require_main41 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/base/assert/is-complex128array/lib/main.js"(exports, module) {
    "use strict";
    var BYTES_PER_ELEMENT = 16;
    function isComplex128Array(value) {
      return typeof value === "object" && value !== null && value.constructor.name === "Complex128Array" && value.BYTES_PER_ELEMENT === BYTES_PER_ELEMENT;
    }
    module.exports = isComplex128Array;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/base/assert/is-complex128array/lib/index.js
var require_lib47 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/base/assert/is-complex128array/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main41();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/has-iterator-symbol-support/lib/main.js
var require_main42 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/has-iterator-symbol-support/lib/main.js"(exports, module) {
    "use strict";
    var hasOwnProp = require_lib8();
    var Symbol2 = require_lib9();
    function hasIteratorSymbolSupport() {
      return typeof Symbol2 === "function" && typeof Symbol2("foo") === "symbol" && hasOwnProp(Symbol2, "iterator") && typeof Symbol2.iterator === "symbol";
    }
    module.exports = hasIteratorSymbolSupport;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/has-iterator-symbol-support/lib/index.js
var require_lib48 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/has-iterator-symbol-support/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main42();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/symbol/iterator/lib/main.js
var require_main43 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/symbol/iterator/lib/main.js"(exports, module) {
    "use strict";
    var hasIteratorSymbolSupport = require_lib48();
    var IteratorSymbol = hasIteratorSymbolSupport() ? Symbol.iterator : null;
    module.exports = IteratorSymbol;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/symbol/iterator/lib/index.js
var require_lib49 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/symbol/iterator/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main43();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/define-nonenumerable-read-only-accessor/lib/main.js
var require_main44 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/define-nonenumerable-read-only-accessor/lib/main.js"(exports, module) {
    "use strict";
    var defineProperty = require_lib4();
    function setNonEnumerableReadOnlyAccessor(obj, prop, getter) {
      defineProperty(obj, prop, {
        "configurable": false,
        "enumerable": false,
        "get": getter
      });
    }
    module.exports = setNonEnumerableReadOnlyAccessor;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/utils/define-nonenumerable-read-only-accessor/lib/index.js
var require_lib50 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/utils/define-nonenumerable-read-only-accessor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main44();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-float64array/lib/main.js
var require_main45 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-float64array/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib10();
    var hasFloat64Array = typeof Float64Array === "function";
    function isFloat64Array(value) {
      return hasFloat64Array && value instanceof Float64Array || // eslint-disable-line stdlib/require-globals
      nativeClass(value) === "[object Float64Array]";
    }
    module.exports = isFloat64Array;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/is-float64array/lib/index.js
var require_lib51 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/is-float64array/lib/index.js"(exports, module) {
    "use strict";
    var isFloat64Array = require_main45();
    module.exports = isFloat64Array;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/has-float64array-support/lib/float64array.js
var require_float64array = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/has-float64array-support/lib/float64array.js"(exports, module) {
    "use strict";
    var main = typeof Float64Array === "function" ? Float64Array : null;
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/has-float64array-support/lib/main.js
var require_main46 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/has-float64array-support/lib/main.js"(exports, module) {
    "use strict";
    var isFloat64Array = require_lib51();
    var GlobalFloat64Array = require_float64array();
    function hasFloat64ArraySupport() {
      var bool;
      var arr;
      if (typeof GlobalFloat64Array !== "function") {
        return false;
      }
      try {
        arr = new GlobalFloat64Array([1, 3.14, -3.14, NaN]);
        bool = isFloat64Array(arr) && arr[0] === 1 && arr[1] === 3.14 && arr[2] === -3.14 && arr[3] !== arr[3];
      } catch (err) {
        bool = false;
      }
      return bool;
    }
    module.exports = hasFloat64ArraySupport;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/assert/has-float64array-support/lib/index.js
var require_lib52 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/assert/has-float64array-support/lib/index.js"(exports, module) {
    "use strict";
    var hasFloat64ArraySupport = require_main46();
    module.exports = hasFloat64ArraySupport;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/float64/lib/main.js
var require_main47 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/float64/lib/main.js"(exports, module) {
    "use strict";
    var ctor = typeof Float64Array === "function" ? Float64Array : void 0;
    module.exports = ctor;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/float64/lib/polyfill.js
var require_polyfill6 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/float64/lib/polyfill.js"(exports, module) {
    "use strict";
    function polyfill() {
      throw new Error("not implemented");
    }
    module.exports = polyfill;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/float64/lib/index.js
var require_lib53 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/float64/lib/index.js"(exports, module) {
    "use strict";
    var hasFloat64ArraySupport = require_lib52();
    var builtin = require_main47();
    var polyfill = require_polyfill6();
    var ctor;
    if (hasFloat64ArraySupport()) {
      ctor = builtin;
    } else {
      ctor = polyfill;
    }
    module.exports = ctor;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/complex/float64/real/lib/main.js
var require_main48 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/complex/float64/real/lib/main.js"(exports, module) {
    "use strict";
    function real2(z) {
      return z.re;
    }
    module.exports = real2;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/complex/float64/real/lib/index.js
var require_lib54 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/complex/float64/real/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main48();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/complex/float64/imag/lib/main.js
var require_main49 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/complex/float64/imag/lib/main.js"(exports, module) {
    "use strict";
    function imag2(z) {
      return z.im;
    }
    module.exports = imag2;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/complex/float64/imag/lib/index.js
var require_lib55 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/complex/float64/imag/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main49();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/strided/base/reinterpret-complex64/lib/main.js
var require_main50 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/strided/base/reinterpret-complex64/lib/main.js"(exports, module) {
    "use strict";
    var Float32Array2 = require_lib41();
    function reinterpret4(x, offset) {
      return new Float32Array2(x.buffer, x.byteOffset + x.BYTES_PER_ELEMENT * offset, 2 * (x.length - offset));
    }
    module.exports = reinterpret4;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/strided/base/reinterpret-complex64/lib/index.js
var require_lib56 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/strided/base/reinterpret-complex64/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main50();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/strided/base/reinterpret-complex128/lib/main.js
var require_main51 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/strided/base/reinterpret-complex128/lib/main.js"(exports, module) {
    "use strict";
    var Float64Array2 = require_lib53();
    function reinterpret4(x, offset) {
      return new Float64Array2(x.buffer, x.byteOffset + x.BYTES_PER_ELEMENT * offset, 2 * (x.length - offset));
    }
    module.exports = reinterpret4;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/strided/base/reinterpret-complex128/lib/index.js
var require_lib57 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/strided/base/reinterpret-complex128/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main51();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/base/getter/lib/main.js
var require_main52 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/base/getter/lib/main.js"(exports, module) {
    "use strict";
    var GETTERS = {
      "float64": getFloat64,
      "float32": getFloat32,
      "int32": getInt32,
      "int16": getInt16,
      "int8": getInt8,
      "uint32": getUint32,
      "uint16": getUint16,
      "uint8": getUint8,
      "uint8c": getUint8c,
      "generic": getGeneric,
      "default": getArrayLike
    };
    function getFloat64(arr, idx) {
      return arr[idx];
    }
    function getFloat32(arr, idx) {
      return arr[idx];
    }
    function getInt32(arr, idx) {
      return arr[idx];
    }
    function getInt16(arr, idx) {
      return arr[idx];
    }
    function getInt8(arr, idx) {
      return arr[idx];
    }
    function getUint32(arr, idx) {
      return arr[idx];
    }
    function getUint16(arr, idx) {
      return arr[idx];
    }
    function getUint8(arr, idx) {
      return arr[idx];
    }
    function getUint8c(arr, idx) {
      return arr[idx];
    }
    function getGeneric(arr, idx) {
      return arr[idx];
    }
    function getArrayLike(arr, idx) {
      return arr[idx];
    }
    function getter(dtype) {
      var f = GETTERS[dtype];
      if (typeof f === "function") {
        return f;
      }
      return GETTERS.default;
    }
    module.exports = getter;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/base/getter/lib/index.js
var require_lib58 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/base/getter/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main52();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/base/accessor-getter/lib/main.js
var require_main53 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/base/accessor-getter/lib/main.js"(exports, module) {
    "use strict";
    var GETTERS = {
      "complex128": getComplex128,
      "complex64": getComplex64,
      "default": getArrayLike
    };
    function getComplex128(arr, idx) {
      return arr.get(idx);
    }
    function getComplex64(arr, idx) {
      return arr.get(idx);
    }
    function getArrayLike(arr, idx) {
      return arr.get(idx);
    }
    function getter(dtype) {
      var f = GETTERS[dtype];
      if (typeof f === "function") {
        return f;
      }
      return GETTERS.default;
    }
    module.exports = getter;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/base/accessor-getter/lib/index.js
var require_lib59 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/base/accessor-getter/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main53();
    module.exports = main;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/complex128/lib/from_iterator.js
var require_from_iterator = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/complex128/lib/from_iterator.js"(exports, module) {
    "use strict";
    var isArrayLikeObject = require_lib20();
    var isComplexLike = require_lib44();
    var format2 = require_lib3();
    var real2 = require_lib54();
    var imag2 = require_lib55();
    function fromIterator(it) {
      var out;
      var v;
      var z;
      out = [];
      while (true) {
        v = it.next();
        if (v.done) {
          break;
        }
        z = v.value;
        if (isArrayLikeObject(z) && z.length >= 2) {
          out.push(z[0], z[1]);
        } else if (isComplexLike(z)) {
          out.push(real2(z), imag2(z));
        } else {
          return new TypeError(format2("invalid argument. An iterator must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", z));
        }
      }
      return out;
    }
    module.exports = fromIterator;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/complex128/lib/from_iterator_map.js
var require_from_iterator_map = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/complex128/lib/from_iterator_map.js"(exports, module) {
    "use strict";
    var isArrayLikeObject = require_lib20();
    var isComplexLike = require_lib44();
    var format2 = require_lib3();
    var real2 = require_lib54();
    var imag2 = require_lib55();
    function fromIteratorMap(it, clbk, thisArg) {
      var out;
      var v;
      var z;
      var i;
      out = [];
      i = -1;
      while (true) {
        v = it.next();
        if (v.done) {
          break;
        }
        i += 1;
        z = clbk.call(thisArg, v.value, i);
        if (isArrayLikeObject(z) && z.length >= 2) {
          out.push(z[0], z[1]);
        } else if (isComplexLike(z)) {
          out.push(real2(z), imag2(z));
        } else {
          return new TypeError(format2("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", z));
        }
      }
      return out;
    }
    module.exports = fromIteratorMap;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/complex128/lib/from_array.js
var require_from_array = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/complex128/lib/from_array.js"(exports, module) {
    "use strict";
    var isComplexLike = require_lib44();
    var real2 = require_lib54();
    var imag2 = require_lib55();
    function fromArray(buf, arr) {
      var len;
      var v;
      var i;
      var j;
      len = arr.length;
      j = 0;
      for (i = 0; i < len; i++) {
        v = arr[i];
        if (!isComplexLike(v)) {
          return null;
        }
        buf[j] = real2(v);
        buf[j + 1] = imag2(v);
        j += 2;
      }
      return buf;
    }
    module.exports = fromArray;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/complex128/lib/main.js
var require_main54 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/complex128/lib/main.js"(exports, module) {
    "use strict";
    var isNonNegativeInteger = require_lib18().isPrimitive;
    var isArrayLikeObject = require_lib20();
    var isCollection = require_lib22();
    var isArrayBuffer = require_lib23();
    var isObject = require_lib25();
    var isArray = require_lib24();
    var isStringArray = require_lib28().primitives;
    var isString = require_lib27();
    var isFunction = require_lib37();
    var isComplexLike = require_lib44();
    var isEven = require_lib45();
    var isInteger = require_lib16();
    var isComplex64Array = require_lib46();
    var isComplex128Array = require_lib47();
    var hasIteratorSymbolSupport = require_lib48();
    var ITERATOR_SYMBOL = require_lib49();
    var setReadOnly = require_lib5();
    var setReadOnlyAccessor = require_lib50();
    var Float64Array2 = require_lib53();
    var Complex12815 = require_lib38();
    var real2 = require_lib54();
    var imag2 = require_lib55();
    var floor = require_lib15();
    var reinterpret64 = require_lib56();
    var reinterpret128 = require_lib57();
    var getter = require_lib58();
    var accessorGetter = require_lib59();
    var format2 = require_lib3();
    var fromIterator = require_from_iterator();
    var fromIteratorMap = require_from_iterator_map();
    var fromArray = require_from_array();
    var BYTES_PER_ELEMENT = Float64Array2.BYTES_PER_ELEMENT * 2;
    var HAS_ITERATOR_SYMBOL = hasIteratorSymbolSupport();
    function isComplexArray(value) {
      return value instanceof Complex128Array13 || typeof value === "object" && value !== null && (value.constructor.name === "Complex64Array" || value.constructor.name === "Complex128Array") && typeof value._length === "number" && // eslint-disable-line no-underscore-dangle
      // NOTE: we don't perform a more rigorous test here for a typed array for performance reasons, as robustly checking for a typed array instance could require walking the prototype tree and performing relatively expensive constructor checks...
      typeof value._buffer === "object";
    }
    function isComplexArrayConstructor(value) {
      return value === Complex128Array13 || // NOTE: weaker test in order to avoid a circular dependency with Complex64Array...
      value.name === "Complex64Array";
    }
    function getComplex128(buf, idx) {
      idx *= 2;
      return new Complex12815(buf[idx], buf[idx + 1]);
    }
    function Complex128Array13() {
      var byteOffset;
      var nargs;
      var buf;
      var len;
      nargs = arguments.length;
      if (!(this instanceof Complex128Array13)) {
        if (nargs === 0) {
          return new Complex128Array13();
        }
        if (nargs === 1) {
          return new Complex128Array13(arguments[0]);
        }
        if (nargs === 2) {
          return new Complex128Array13(arguments[0], arguments[1]);
        }
        return new Complex128Array13(arguments[0], arguments[1], arguments[2]);
      }
      if (nargs === 0) {
        buf = new Float64Array2(0);
      } else if (nargs === 1) {
        if (isNonNegativeInteger(arguments[0])) {
          buf = new Float64Array2(arguments[0] * 2);
        } else if (isCollection(arguments[0])) {
          buf = arguments[0];
          len = buf.length;
          if (len && isArray(buf) && isComplexLike(buf[0])) {
            buf = fromArray(new Float64Array2(len * 2), buf);
            if (buf === null) {
              if (!isEven(len)) {
                throw new RangeError(format2("invalid argument. Array-like object arguments must have a length which is a multiple of two. Length: `%u`.", len));
              }
              buf = new Float64Array2(arguments[0]);
            }
          } else {
            if (isComplex64Array(buf)) {
              buf = reinterpret64(buf, 0);
            } else if (isComplex128Array(buf)) {
              buf = reinterpret128(buf, 0);
            } else if (!isEven(len)) {
              throw new RangeError(format2("invalid argument. Array-like object and typed array arguments must have a length which is a multiple of two. Length: `%u`.", len));
            }
            buf = new Float64Array2(buf);
          }
        } else if (isArrayBuffer(arguments[0])) {
          buf = arguments[0];
          if (!isInteger(buf.byteLength / BYTES_PER_ELEMENT)) {
            throw new RangeError(format2("invalid argument. ArrayBuffer byte length must be a multiple of %u. Byte length: `%u`.", BYTES_PER_ELEMENT, buf.byteLength));
          }
          buf = new Float64Array2(buf);
        } else if (isObject(arguments[0])) {
          buf = arguments[0];
          if (HAS_ITERATOR_SYMBOL === false) {
            throw new TypeError(format2("invalid argument. Environment lacks Symbol.iterator support. Must provide a length, ArrayBuffer, typed array, or array-like object. Value: `%s`.", buf));
          }
          if (!isFunction(buf[ITERATOR_SYMBOL])) {
            throw new TypeError(format2("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.", buf));
          }
          buf = buf[ITERATOR_SYMBOL]();
          if (!isFunction(buf.next)) {
            throw new TypeError(format2("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.", buf));
          }
          buf = fromIterator(buf);
          if (buf instanceof Error) {
            throw buf;
          }
          buf = new Float64Array2(buf);
        } else {
          throw new TypeError(format2("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.", arguments[0]));
        }
      } else {
        buf = arguments[0];
        if (!isArrayBuffer(buf)) {
          throw new TypeError(format2("invalid argument. First argument must be an ArrayBuffer. Value: `%s`.", buf));
        }
        byteOffset = arguments[1];
        if (!isNonNegativeInteger(byteOffset)) {
          throw new TypeError(format2("invalid argument. Byte offset must be a nonnegative integer. Value: `%s`.", byteOffset));
        }
        if (!isInteger(byteOffset / BYTES_PER_ELEMENT)) {
          throw new RangeError(format2("invalid argument. Byte offset must be a multiple of %u. Value: `%u`.", BYTES_PER_ELEMENT, byteOffset));
        }
        if (nargs === 2) {
          len = buf.byteLength - byteOffset;
          if (!isInteger(len / BYTES_PER_ELEMENT)) {
            throw new RangeError(format2("invalid arguments. ArrayBuffer view byte length must be a multiple of %u. View byte length: `%u`.", BYTES_PER_ELEMENT, len));
          }
          buf = new Float64Array2(buf, byteOffset);
        } else {
          len = arguments[2];
          if (!isNonNegativeInteger(len)) {
            throw new TypeError(format2("invalid argument. Length must be a nonnegative integer. Value: `%s`.", len));
          }
          if (len * BYTES_PER_ELEMENT > buf.byteLength - byteOffset) {
            throw new RangeError(format2("invalid arguments. ArrayBuffer has insufficient capacity. Either decrease the array length or provide a bigger buffer. Minimum capacity: `%u`.", len * BYTES_PER_ELEMENT));
          }
          buf = new Float64Array2(buf, byteOffset, len * 2);
        }
      }
      setReadOnly(this, "_buffer", buf);
      setReadOnly(this, "_length", buf.length / 2);
      return this;
    }
    setReadOnly(Complex128Array13, "BYTES_PER_ELEMENT", BYTES_PER_ELEMENT);
    setReadOnly(Complex128Array13, "name", "Complex128Array");
    setReadOnly(Complex128Array13, "from", function from(src) {
      var thisArg;
      var nargs;
      var clbk;
      var out;
      var buf;
      var tmp;
      var get;
      var len;
      var flg;
      var v;
      var i;
      var j;
      if (!isFunction(this)) {
        throw new TypeError("invalid invocation. `this` context must be a constructor.");
      }
      if (!isComplexArrayConstructor(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      nargs = arguments.length;
      if (nargs > 1) {
        clbk = arguments[1];
        if (!isFunction(clbk)) {
          throw new TypeError(format2("invalid argument. Second argument must be a function. Value: `%s`.", clbk));
        }
        if (nargs > 2) {
          thisArg = arguments[2];
        }
      }
      if (isComplexArray(src)) {
        len = src.length;
        if (clbk) {
          out = new this(len);
          buf = out._buffer;
          j = 0;
          for (i = 0; i < len; i++) {
            v = clbk.call(thisArg, src.get(i), i);
            if (isComplexLike(v)) {
              buf[j] = real2(v);
              buf[j + 1] = imag2(v);
            } else if (isArrayLikeObject(v) && v.length >= 2) {
              buf[j] = v[0];
              buf[j + 1] = v[1];
            } else {
              throw new TypeError(format2("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", v));
            }
            j += 2;
          }
          return out;
        }
        return new this(src);
      }
      if (isCollection(src)) {
        if (clbk) {
          len = src.length;
          if (src.get && src.set) {
            get = accessorGetter("default");
          } else {
            get = getter("default");
          }
          for (i = 0; i < len; i++) {
            if (!isComplexLike(get(src, i))) {
              flg = true;
              break;
            }
          }
          if (flg) {
            if (!isEven(len)) {
              throw new RangeError(format2("invalid argument. First argument must have a length which is a multiple of two. Length: `%u`.", len));
            }
            out = new this(len / 2);
            buf = out._buffer;
            for (i = 0; i < len; i++) {
              buf[i] = clbk.call(thisArg, get(src, i), i);
            }
            return out;
          }
          out = new this(len);
          buf = out._buffer;
          j = 0;
          for (i = 0; i < len; i++) {
            v = clbk.call(thisArg, get(src, i), i);
            if (isComplexLike(v)) {
              buf[j] = real2(v);
              buf[j + 1] = imag2(v);
            } else if (isArrayLikeObject(v) && v.length >= 2) {
              buf[j] = v[0];
              buf[j + 1] = v[1];
            } else {
              throw new TypeError(format2("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", v));
            }
            j += 2;
          }
          return out;
        }
        return new this(src);
      }
      if (isObject(src) && HAS_ITERATOR_SYMBOL && isFunction(src[ITERATOR_SYMBOL])) {
        buf = src[ITERATOR_SYMBOL]();
        if (!isFunction(buf.next)) {
          throw new TypeError(format2("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.", src));
        }
        if (clbk) {
          tmp = fromIteratorMap(buf, clbk, thisArg);
        } else {
          tmp = fromIterator(buf);
        }
        if (tmp instanceof Error) {
          throw tmp;
        }
        len = tmp.length / 2;
        out = new this(len);
        buf = out._buffer;
        for (i = 0; i < len; i++) {
          buf[i] = tmp[i];
        }
        return out;
      }
      throw new TypeError(format2("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.", src));
    });
    setReadOnly(Complex128Array13, "of", function of() {
      var args;
      var i;
      if (!isFunction(this)) {
        throw new TypeError("invalid invocation. `this` context must be a constructor.");
      }
      if (!isComplexArrayConstructor(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      args = [];
      for (i = 0; i < arguments.length; i++) {
        args.push(arguments[i]);
      }
      return new this(args);
    });
    setReadOnly(Complex128Array13.prototype, "at", function at(idx) {
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isInteger(idx)) {
        throw new TypeError(format2("invalid argument. Must provide an integer. Value: `%s`.", idx));
      }
      if (idx < 0) {
        idx += this._length;
      }
      if (idx < 0 || idx >= this._length) {
        return;
      }
      return getComplex128(this._buffer, idx);
    });
    setReadOnlyAccessor(Complex128Array13.prototype, "buffer", function get() {
      return this._buffer.buffer;
    });
    setReadOnlyAccessor(Complex128Array13.prototype, "byteLength", function get() {
      return this._buffer.byteLength;
    });
    setReadOnlyAccessor(Complex128Array13.prototype, "byteOffset", function get() {
      return this._buffer.byteOffset;
    });
    setReadOnly(Complex128Array13.prototype, "BYTES_PER_ELEMENT", Complex128Array13.BYTES_PER_ELEMENT);
    setReadOnly(Complex128Array13.prototype, "copyWithin", function copyWithin(target, start) {
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (arguments.length === 2) {
        this._buffer.copyWithin(target * 2, start * 2);
      } else {
        this._buffer.copyWithin(target * 2, start * 2, arguments[2] * 2);
      }
      return this;
    });
    setReadOnly(Complex128Array13.prototype, "entries", function entries() {
      var buffer;
      var self2;
      var iter;
      var len;
      var FLG;
      var i;
      var j;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      self2 = this;
      buffer = this._buffer;
      len = this._length;
      i = -1;
      j = -2;
      iter = {};
      setReadOnly(iter, "next", next);
      setReadOnly(iter, "return", end);
      if (ITERATOR_SYMBOL) {
        setReadOnly(iter, ITERATOR_SYMBOL, factory);
      }
      return iter;
      function next() {
        var z;
        i += 1;
        if (FLG || i >= len) {
          return {
            "done": true
          };
        }
        j += 2;
        z = new Complex12815(buffer[j], buffer[j + 1]);
        return {
          "value": [i, z],
          "done": false
        };
      }
      function end(value) {
        FLG = true;
        if (arguments.length) {
          return {
            "value": value,
            "done": true
          };
        }
        return {
          "done": true
        };
      }
      function factory() {
        return self2.entries();
      }
    });
    setReadOnly(Complex128Array13.prototype, "every", function every(predicate, thisArg) {
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format2("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        if (!predicate.call(thisArg, getComplex128(buf, i), i, this)) {
          return false;
        }
      }
      return true;
    });
    setReadOnly(Complex128Array13.prototype, "fill", function fill(value, start, end) {
      var buf;
      var len;
      var idx;
      var re;
      var im;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isComplexLike(value)) {
        throw new TypeError(format2("invalid argument. First argument must be a complex number. Value: `%s`.", value));
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length > 1) {
        if (!isInteger(start)) {
          throw new TypeError(format2("invalid argument. Second argument must be an integer. Value: `%s`.", start));
        }
        if (start < 0) {
          start += len;
          if (start < 0) {
            start = 0;
          }
        }
        if (arguments.length > 2) {
          if (!isInteger(end)) {
            throw new TypeError(format2("invalid argument. Third argument must be an integer. Value: `%s`.", end));
          }
          if (end < 0) {
            end += len;
            if (end < 0) {
              end = 0;
            }
          }
          if (end > len) {
            end = len;
          }
        } else {
          end = len;
        }
      } else {
        start = 0;
        end = len;
      }
      re = real2(value);
      im = imag2(value);
      for (i = start; i < end; i++) {
        idx = 2 * i;
        buf[idx] = re;
        buf[idx + 1] = im;
      }
      return this;
    });
    setReadOnly(Complex128Array13.prototype, "filter", function filter(predicate, thisArg) {
      var buf;
      var out;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format2("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      out = [];
      for (i = 0; i < this._length; i++) {
        z = getComplex128(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          out.push(z);
        }
      }
      return new this.constructor(out);
    });
    setReadOnly(Complex128Array13.prototype, "find", function find(predicate, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format2("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        z = getComplex128(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          return z;
        }
      }
    });
    setReadOnly(Complex128Array13.prototype, "findIndex", function findIndex(predicate, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format2("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        z = getComplex128(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          return i;
        }
      }
      return -1;
    });
    setReadOnly(Complex128Array13.prototype, "findLast", function findLast(predicate, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format2("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = this._length - 1; i >= 0; i--) {
        z = getComplex128(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          return z;
        }
      }
    });
    setReadOnly(Complex128Array13.prototype, "findLastIndex", function findLastIndex(predicate, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format2("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = this._length - 1; i >= 0; i--) {
        z = getComplex128(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          return i;
        }
      }
      return -1;
    });
    setReadOnly(Complex128Array13.prototype, "forEach", function forEach(fcn, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(fcn)) {
        throw new TypeError(format2("invalid argument. First argument must be a function. Value: `%s`.", fcn));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        z = getComplex128(buf, i);
        fcn.call(thisArg, z, i, this);
      }
    });
    setReadOnly(Complex128Array13.prototype, "get", function get(idx) {
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isNonNegativeInteger(idx)) {
        throw new TypeError(format2("invalid argument. Must provide a nonnegative integer. Value: `%s`.", idx));
      }
      if (idx >= this._length) {
        return;
      }
      return getComplex128(this._buffer, idx);
    });
    setReadOnlyAccessor(Complex128Array13.prototype, "length", function get() {
      return this._length;
    });
    setReadOnly(Complex128Array13.prototype, "includes", function includes(searchElement, fromIndex) {
      var buf;
      var idx;
      var re;
      var im;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isComplexLike(searchElement)) {
        throw new TypeError(format2("invalid argument. First argument must be a complex number. Value: `%s`.", searchElement));
      }
      if (arguments.length > 1) {
        if (!isInteger(fromIndex)) {
          throw new TypeError(format2("invalid argument. Second argument must be an integer. Value: `%s`.", fromIndex));
        }
        if (fromIndex < 0) {
          fromIndex += this._length;
          if (fromIndex < 0) {
            fromIndex = 0;
          }
        }
      } else {
        fromIndex = 0;
      }
      re = real2(searchElement);
      im = imag2(searchElement);
      buf = this._buffer;
      for (i = fromIndex; i < this._length; i++) {
        idx = 2 * i;
        if (re === buf[idx] && im === buf[idx + 1]) {
          return true;
        }
      }
      return false;
    });
    setReadOnly(Complex128Array13.prototype, "indexOf", function indexOf(searchElement, fromIndex) {
      var buf;
      var idx;
      var re;
      var im;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isComplexLike(searchElement)) {
        throw new TypeError(format2("invalid argument. First argument must be a complex number. Value: `%s`.", searchElement));
      }
      if (arguments.length > 1) {
        if (!isInteger(fromIndex)) {
          throw new TypeError(format2("invalid argument. Second argument must be an integer. Value: `%s`.", fromIndex));
        }
        if (fromIndex < 0) {
          fromIndex += this._length;
          if (fromIndex < 0) {
            fromIndex = 0;
          }
        }
      } else {
        fromIndex = 0;
      }
      re = real2(searchElement);
      im = imag2(searchElement);
      buf = this._buffer;
      for (i = fromIndex; i < this._length; i++) {
        idx = 2 * i;
        if (re === buf[idx] && im === buf[idx + 1]) {
          return i;
        }
      }
      return -1;
    });
    setReadOnly(Complex128Array13.prototype, "join", function join(separator) {
      var out;
      var buf;
      var sep;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (arguments.length === 0) {
        sep = ",";
      } else if (isString(separator)) {
        sep = separator;
      } else {
        throw new TypeError(format2("invalid argument. First argument must be a string. Value: `%s`.", separator));
      }
      out = [];
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        out.push(getComplex128(buf, i).toString());
      }
      return out.join(sep);
    });
    setReadOnly(Complex128Array13.prototype, "keys", function keys() {
      var self2;
      var iter;
      var len;
      var FLG;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      self2 = this;
      len = this._length;
      i = -1;
      iter = {};
      setReadOnly(iter, "next", next);
      setReadOnly(iter, "return", end);
      if (ITERATOR_SYMBOL) {
        setReadOnly(iter, ITERATOR_SYMBOL, factory);
      }
      return iter;
      function next() {
        i += 1;
        if (FLG || i >= len) {
          return {
            "done": true
          };
        }
        return {
          "value": i,
          "done": false
        };
      }
      function end(value) {
        FLG = true;
        if (arguments.length) {
          return {
            "value": value,
            "done": true
          };
        }
        return {
          "done": true
        };
      }
      function factory() {
        return self2.keys();
      }
    });
    setReadOnly(Complex128Array13.prototype, "lastIndexOf", function lastIndexOf(searchElement, fromIndex) {
      var buf;
      var idx;
      var re;
      var im;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isComplexLike(searchElement)) {
        throw new TypeError(format2("invalid argument. First argument must be a complex number. Value: `%s`.", searchElement));
      }
      if (arguments.length > 1) {
        if (!isInteger(fromIndex)) {
          throw new TypeError(format2("invalid argument. Second argument must be an integer. Value: `%s`.", fromIndex));
        }
        if (fromIndex >= this._length) {
          fromIndex = this._length - 1;
        } else if (fromIndex < 0) {
          fromIndex += this._length;
        }
      } else {
        fromIndex = this._length - 1;
      }
      re = real2(searchElement);
      im = imag2(searchElement);
      buf = this._buffer;
      for (i = fromIndex; i >= 0; i--) {
        idx = 2 * i;
        if (re === buf[idx] && im === buf[idx + 1]) {
          return i;
        }
      }
      return -1;
    });
    setReadOnly(Complex128Array13.prototype, "map", function map(fcn, thisArg) {
      var outbuf;
      var buf;
      var out;
      var i;
      var v;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(fcn)) {
        throw new TypeError(format2("invalid argument. First argument must be a function. Value: `%s`.", fcn));
      }
      buf = this._buffer;
      out = new this.constructor(this._length);
      outbuf = out._buffer;
      for (i = 0; i < this._length; i++) {
        v = fcn.call(thisArg, getComplex128(buf, i), i, this);
        if (isComplexLike(v)) {
          outbuf[2 * i] = real2(v);
          outbuf[2 * i + 1] = imag2(v);
        } else if (isArrayLikeObject(v) && v.length === 2) {
          outbuf[2 * i] = v[0];
          outbuf[2 * i + 1] = v[1];
        } else {
          throw new TypeError(format2("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", v));
        }
      }
      return out;
    });
    setReadOnly(Complex128Array13.prototype, "reduce", function reduce(reducer, initialValue) {
      var buf;
      var acc;
      var len;
      var v;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(reducer)) {
        throw new TypeError(format2("invalid argument. First argument must be a function. Value: `%s`.", reducer));
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length > 1) {
        acc = initialValue;
        i = 0;
      } else {
        if (len === 0) {
          throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");
        }
        acc = getComplex128(buf, 0);
        i = 1;
      }
      for (; i < len; i++) {
        v = getComplex128(buf, i);
        acc = reducer(acc, v, i, this);
      }
      return acc;
    });
    setReadOnly(Complex128Array13.prototype, "reduceRight", function reduceRight(reducer, initialValue) {
      var buf;
      var acc;
      var len;
      var v;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(reducer)) {
        throw new TypeError(format2("invalid argument. First argument must be a function. Value: `%s`.", reducer));
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length > 1) {
        acc = initialValue;
        i = len - 1;
      } else {
        if (len === 0) {
          throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");
        }
        acc = getComplex128(buf, len - 1);
        i = len - 2;
      }
      for (; i >= 0; i--) {
        v = getComplex128(buf, i);
        acc = reducer(acc, v, i, this);
      }
      return acc;
    });
    setReadOnly(Complex128Array13.prototype, "reverse", function reverse() {
      var buf;
      var tmp;
      var len;
      var N;
      var i;
      var j;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      len = this._length;
      buf = this._buffer;
      N = floor(len / 2);
      for (i = 0; i < N; i++) {
        j = len - i - 1;
        tmp = buf[2 * i];
        buf[2 * i] = buf[2 * j];
        buf[2 * j] = tmp;
        tmp = buf[2 * i + 1];
        buf[2 * i + 1] = buf[2 * j + 1];
        buf[2 * j + 1] = tmp;
      }
      return this;
    });
    setReadOnly(Complex128Array13.prototype, "set", function set(value) {
      var sbuf;
      var idx;
      var buf;
      var tmp;
      var flg;
      var N;
      var v;
      var i;
      var j;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      buf = this._buffer;
      if (arguments.length > 1) {
        idx = arguments[1];
        if (!isNonNegativeInteger(idx)) {
          throw new TypeError(format2("invalid argument. Index argument must be a nonnegative integer. Value: `%s`.", idx));
        }
      } else {
        idx = 0;
      }
      if (isComplexLike(value)) {
        if (idx >= this._length) {
          throw new RangeError(format2("invalid argument. Index argument is out-of-bounds. Value: `%u`.", idx));
        }
        idx *= 2;
        buf[idx] = real2(value);
        buf[idx + 1] = imag2(value);
        return;
      }
      if (isComplexArray(value)) {
        N = value._length;
        if (idx + N > this._length) {
          throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");
        }
        sbuf = value._buffer;
        j = buf.byteOffset + idx * BYTES_PER_ELEMENT;
        if (sbuf.buffer === buf.buffer && (sbuf.byteOffset < j && sbuf.byteOffset + sbuf.byteLength > j)) {
          tmp = new Float64Array2(sbuf.length);
          for (i = 0; i < sbuf.length; i++) {
            tmp[i] = sbuf[i];
          }
          sbuf = tmp;
        }
        idx *= 2;
        j = 0;
        for (i = 0; i < N; i++) {
          buf[idx] = sbuf[j];
          buf[idx + 1] = sbuf[j + 1];
          idx += 2;
          j += 2;
        }
        return;
      }
      if (isCollection(value)) {
        N = value.length;
        for (i = 0; i < N; i++) {
          if (!isComplexLike(value[i])) {
            flg = true;
            break;
          }
        }
        if (flg) {
          if (!isEven(N)) {
            throw new RangeError(format2("invalid argument. Array-like object arguments must have a length which is a multiple of two. Length: `%u`.", N));
          }
          if (idx + N / 2 > this._length) {
            throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");
          }
          sbuf = value;
          j = buf.byteOffset + idx * BYTES_PER_ELEMENT;
          if (sbuf.buffer === buf.buffer && (sbuf.byteOffset < j && sbuf.byteOffset + sbuf.byteLength > j)) {
            tmp = new Float64Array2(N);
            for (i = 0; i < N; i++) {
              tmp[i] = sbuf[i];
            }
            sbuf = tmp;
          }
          idx *= 2;
          N /= 2;
          j = 0;
          for (i = 0; i < N; i++) {
            buf[idx] = sbuf[j];
            buf[idx + 1] = sbuf[j + 1];
            idx += 2;
            j += 2;
          }
          return;
        }
        if (idx + N > this._length) {
          throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");
        }
        idx *= 2;
        for (i = 0; i < N; i++) {
          v = value[i];
          buf[idx] = real2(v);
          buf[idx + 1] = imag2(v);
          idx += 2;
        }
        return;
      }
      throw new TypeError(format2("invalid argument. First argument must be either a complex number, an array-like object, or a complex number array. Value: `%s`.", value));
    });
    setReadOnly(Complex128Array13.prototype, "slice", function slice(start, end) {
      var outlen;
      var outbuf;
      var out;
      var idx;
      var buf;
      var len;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length === 0) {
        start = 0;
        end = len;
      } else {
        if (!isInteger(start)) {
          throw new TypeError(format2("invalid argument. First argument must be an integer. Value: `%s`.", start));
        }
        if (start < 0) {
          start += len;
          if (start < 0) {
            start = 0;
          }
        }
        if (arguments.length === 1) {
          end = len;
        } else {
          if (!isInteger(end)) {
            throw new TypeError(format2("invalid argument. Second argument must be an integer. Value: `%s`.", end));
          }
          if (end < 0) {
            end += len;
            if (end < 0) {
              end = 0;
            }
          } else if (end > len) {
            end = len;
          }
        }
      }
      if (start < end) {
        outlen = end - start;
      } else {
        outlen = 0;
      }
      out = new this.constructor(outlen);
      outbuf = out._buffer;
      for (i = 0; i < outlen; i++) {
        idx = 2 * (i + start);
        outbuf[2 * i] = buf[idx];
        outbuf[2 * i + 1] = buf[idx + 1];
      }
      return out;
    });
    setReadOnly(Complex128Array13.prototype, "some", function some(predicate, thisArg) {
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format2("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        if (predicate.call(thisArg, getComplex128(buf, i), i, this)) {
          return true;
        }
      }
      return false;
    });
    setReadOnly(Complex128Array13.prototype, "sort", function sort(compareFcn) {
      var tmp;
      var buf;
      var len;
      var i;
      var j;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(compareFcn)) {
        throw new TypeError(format2("invalid argument. First argument must be a function. Value: `%s`.", compareFcn));
      }
      buf = this._buffer;
      len = this._length;
      tmp = [];
      for (i = 0; i < len; i++) {
        tmp.push(getComplex128(buf, i));
      }
      tmp.sort(compareFcn);
      for (i = 0; i < len; i++) {
        j = 2 * i;
        buf[j] = real2(tmp[i]);
        buf[j + 1] = imag2(tmp[i]);
      }
      return this;
    });
    setReadOnly(Complex128Array13.prototype, "subarray", function subarray(begin, end) {
      var offset;
      var buf;
      var len;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length === 0) {
        begin = 0;
        end = len;
      } else {
        if (!isInteger(begin)) {
          throw new TypeError(format2("invalid argument. First argument must be an integer. Value: `%s`.", begin));
        }
        if (begin < 0) {
          begin += len;
          if (begin < 0) {
            begin = 0;
          }
        }
        if (arguments.length === 1) {
          end = len;
        } else {
          if (!isInteger(end)) {
            throw new TypeError(format2("invalid argument. Second argument must be an integer. Value: `%s`.", end));
          }
          if (end < 0) {
            end += len;
            if (end < 0) {
              end = 0;
            }
          } else if (end > len) {
            end = len;
          }
        }
      }
      if (begin >= len) {
        len = 0;
        offset = buf.byteLength;
      } else if (begin >= end) {
        len = 0;
        offset = buf.byteOffset + begin * BYTES_PER_ELEMENT;
      } else {
        len = end - begin;
        offset = buf.byteOffset + begin * BYTES_PER_ELEMENT;
      }
      return new this.constructor(buf.buffer, offset, len < 0 ? 0 : len);
    });
    setReadOnly(Complex128Array13.prototype, "toLocaleString", function toLocaleString(locales, options) {
      var opts;
      var loc;
      var out;
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (arguments.length === 0) {
        loc = [];
      } else if (isString(locales) || isStringArray(locales)) {
        loc = locales;
      } else {
        throw new TypeError(format2("invalid argument. First argument must be a string or an array of strings. Value: `%s`.", locales));
      }
      if (arguments.length < 2) {
        opts = {};
      } else if (isObject(options)) {
        opts = options;
      } else {
        throw new TypeError(format2("invalid argument. Options argument must be an object. Value: `%s`.", options));
      }
      buf = this._buffer;
      out = [];
      for (i = 0; i < this._length; i++) {
        out.push(getComplex128(buf, i).toLocaleString(loc, opts));
      }
      return out.join(",");
    });
    setReadOnly(Complex128Array13.prototype, "toReversed", function toReversed() {
      var outbuf;
      var out;
      var len;
      var buf;
      var i;
      var j;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      len = this._length;
      out = new this.constructor(len);
      buf = this._buffer;
      outbuf = out._buffer;
      for (i = 0; i < len; i++) {
        j = len - i - 1;
        outbuf[2 * i] = buf[2 * j];
        outbuf[2 * i + 1] = buf[2 * j + 1];
      }
      return out;
    });
    setReadOnly(Complex128Array13.prototype, "toSorted", function toSorted(compareFcn) {
      var tmp;
      var buf;
      var len;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(compareFcn)) {
        throw new TypeError(format2("invalid argument. First argument must be a function. Value: `%s`.", compareFcn));
      }
      buf = this._buffer;
      len = this._length;
      tmp = [];
      for (i = 0; i < len; i++) {
        tmp.push(getComplex128(buf, i));
      }
      tmp.sort(compareFcn);
      return new Complex128Array13(tmp);
    });
    setReadOnly(Complex128Array13.prototype, "toString", function toString() {
      var out;
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      out = [];
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        out.push(getComplex128(buf, i).toString());
      }
      return out.join(",");
    });
    setReadOnly(Complex128Array13.prototype, "values", function values() {
      var iter;
      var self2;
      var len;
      var FLG;
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      self2 = this;
      buf = this._buffer;
      len = this._length;
      i = -1;
      iter = {};
      setReadOnly(iter, "next", next);
      setReadOnly(iter, "return", end);
      if (ITERATOR_SYMBOL) {
        setReadOnly(iter, ITERATOR_SYMBOL, factory);
      }
      return iter;
      function next() {
        i += 1;
        if (FLG || i >= len) {
          return {
            "done": true
          };
        }
        return {
          "value": getComplex128(buf, i),
          "done": false
        };
      }
      function end(value) {
        FLG = true;
        if (arguments.length) {
          return {
            "value": value,
            "done": true
          };
        }
        return {
          "done": true
        };
      }
      function factory() {
        return self2.values();
      }
    });
    setReadOnly(Complex128Array13.prototype, "with", function copyWith(index, value) {
      var buf;
      var out;
      var len;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isInteger(index)) {
        throw new TypeError(format2("invalid argument. First argument must be an integer. Value: `%s`.", index));
      }
      len = this._length;
      if (index < 0) {
        index += len;
      }
      if (index < 0 || index >= len) {
        throw new RangeError(format2("invalid argument. Index argument is out-of-bounds. Value: `%s`.", index));
      }
      if (!isComplexLike(value)) {
        throw new TypeError(format2("invalid argument. Second argument must be a complex number. Value: `%s`.", value));
      }
      out = new this.constructor(this._buffer);
      buf = out._buffer;
      buf[2 * index] = real2(value);
      buf[2 * index + 1] = imag2(value);
      return out;
    });
    module.exports = Complex128Array13;
  }
});

// ../../../../../blahpack/node_modules/@stdlib/array/complex128/lib/index.js
var require_lib60 = __commonJS({
  "../../../../../blahpack/node_modules/@stdlib/array/complex128/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main54();
    module.exports = main;
  }
});

// ../../../../../blahpack/examples/aaa-pure.js
var import_lib26 = __toESM(require_lib60(), 1);
var import_lib27 = __toESM(require_lib57(), 1);

// ../../../../../blahpack/examples/prz.js
var import_lib16 = __toESM(require_lib60(), 1);
var import_lib17 = __toESM(require_lib57(), 1);

// ../../../../../blahpack/lib/util.js
var TRANSPOSE_OPERATIONS = ["no-transpose", "transpose", "conjugate-transpose"];
var SPLIT = 134217729;
var HYPOT_SMALL = 2851060964896706e-151;
var HYPOT_BIG = 3273390607896142e135;
var HYPOT_UP = 4149515568880993e165;
var HYPOT_DOWN = 2409919865102884e-196;
function formatInteger(value) {
  let i = parseInt(value, 10);
  if (!isFinite(i)) {
    if (typeof value !== "number" && !(value instanceof Number)) {
      throw new Error("invalid integer. Value: " + value);
    }
    i = 0;
  }
  return i < 0 ? "-" + String(-i) : String(i);
}
function format(str, ...args) {
  let k = 0;
  return str.replace(/%([sd])/g, (m, spec) => {
    const v = args[k];
    k += 1;
    return spec === "s" ? String(v) : formatInteger(v);
  });
}
function isTransposeOperation(v) {
  return TRANSPOSE_OPERATIONS.indexOf(v) >= 0;
}
function reinterpret(x, offset) {
  return new Float64Array(x.buffer, x.byteOffset + x.BYTES_PER_ELEMENT * offset, 2 * (x.length - offset));
}
function real(z) {
  return z.re;
}
function imag(z) {
  return z.im;
}
function fmaSquare(u, c) {
  const uh = u * u;
  const g = SPLIT * u;
  const hi = g - (g - u);
  const lo = u - hi;
  const ul = hi * hi - uh + 2 * hi * lo + lo * lo;
  const th = c + uh;
  const bv = th - c;
  const tl = c - (th - bv) + (uh - bv);
  const v = tl + ul;
  const vv = v - tl;
  const ev = tl - (v - vv) + (ul - vv);
  let s = th + v;
  if (ev !== 0) {
    const d = th - s + v;
    if (d !== 0 && s + (d + d) - s === d + d && d > 0 === ev > 0) {
      s += d + d;
    }
  }
  return s;
}
function copysign(a, b) {
  const m = Math.abs(a);
  if (b < 0 || b === 0 && 1 / b < 0) {
    return -m;
  }
  return m;
}
function hypot(x, y) {
  const ax = Math.abs(x);
  const ay = Math.abs(y);
  let a = Math.max(ax, ay);
  let b = Math.min(ax, ay);
  let kinv = 1;
  if (!(a >= HYPOT_SMALL && a <= HYPOT_BIG)) {
    if (ax === Infinity || ay === Infinity) {
      return Infinity;
    }
    if (a !== a) {
      return NaN;
    }
    if (a === 0) {
      return 0;
    }
    if (a > HYPOT_BIG) {
      a *= HYPOT_DOWN;
      b *= HYPOT_DOWN;
      kinv = HYPOT_UP;
    } else {
      a *= HYPOT_UP;
      b *= HYPOT_UP;
      kinv = HYPOT_DOWN;
    }
  }
  return Math.sqrt(fmaSquare(b, a * a)) * kinv;
}

// ../../../../../blahpack/lib/lapack/zggev/lib/base.js
var import_lib15 = __toESM(require_lib38(), 1);

// ../../../../../blahpack/lib/lapack/dlamch/lib/base.js
var EPS = 11102230246251565e-32;
var SFMIN = 22250738585072014e-324;
var BASE = 2;
var PREC = EPS * BASE;
var DIGITS = 53;
var RND = 1;
var EMIN = -1021;
var RMIN = 22250738585072014e-324;
var EMAX = 1024;
var RMAX = 17976931348623157e292;
var TABLE = {
  "epsilon": EPS,
  "safe-minimum": SFMIN,
  "base": BASE,
  "precision": PREC,
  "digits": DIGITS,
  "rounding": RND,
  "min-exponent": EMIN,
  "underflow": RMIN,
  "max-exponent": EMAX,
  "overflow": RMAX
};
function dlamch(cmach) {
  const v = TABLE[cmach];
  if (v !== void 0) {
    return v;
  }
  return 0;
}
var base_default = dlamch;

// ../../../../../blahpack/lib/lapack/zlassq/lib/base.js
var TSML = Math.pow(2, -511);
var TBIG = Math.pow(2, 486);
var SSML = Math.pow(2, 537);
var SBIG = Math.pow(2, -538);
function zlassq(N, x, strideX, offsetX, scale2, sumsq) {
  let notbig, abig, amed, asml, ymax, ymin, ax, ix, i;
  if (scale2[0] !== scale2[0] || sumsq[0] !== sumsq[0]) {
    return;
  }
  if (sumsq[0] === 0) {
    scale2[0] = 1;
  }
  if (scale2[0] === 0) {
    scale2[0] = 1;
    sumsq[0] = 0;
  }
  if (N <= 0) {
    return;
  }
  const xv = reinterpret(x, 0);
  notbig = true;
  asml = 0;
  amed = 0;
  abig = 0;
  const sx = strideX * 2;
  ix = offsetX * 2;
  for (i = 0; i < N; i++) {
    ax = Math.abs(xv[ix]);
    if (ax > TBIG) {
      abig += ax * SBIG * (ax * SBIG);
      notbig = false;
    } else if (ax < TSML) {
      if (notbig) {
        asml += ax * SSML * (ax * SSML);
      }
    } else {
      amed += ax * ax;
    }
    ax = Math.abs(xv[ix + 1]);
    if (ax > TBIG) {
      abig += ax * SBIG * (ax * SBIG);
      notbig = false;
    } else if (ax < TSML) {
      if (notbig) {
        asml += ax * SSML * (ax * SSML);
      }
    } else {
      amed += ax * ax;
    }
    ix += sx;
  }
  if (sumsq[0] > 0) {
    ax = scale2[0] * Math.sqrt(sumsq[0]);
    if (ax > TBIG) {
      if (scale2[0] > 1) {
        scale2[0] *= SBIG;
        abig += scale2[0] * (scale2[0] * sumsq[0]);
      } else {
        abig += scale2[0] * (scale2[0] * (SBIG * (SBIG * sumsq[0])));
      }
    } else if (ax < TSML) {
      if (notbig) {
        if (scale2[0] < 1) {
          scale2[0] *= SSML;
          asml += scale2[0] * (scale2[0] * sumsq[0]);
        } else {
          asml += scale2[0] * (scale2[0] * (SSML * (SSML * sumsq[0])));
        }
      }
    } else {
      amed += scale2[0] * (scale2[0] * sumsq[0]);
    }
  }
  if (abig > 0) {
    if (amed > 0 || amed !== amed) {
      abig += amed * SBIG * SBIG;
    }
    scale2[0] = 1 / SBIG;
    sumsq[0] = abig;
  } else if (asml > 0) {
    if (amed > 0 || amed !== amed) {
      amed = Math.sqrt(amed);
      asml = Math.sqrt(asml) / SSML;
      if (asml > amed) {
        ymin = amed;
        ymax = asml;
      } else {
        ymin = asml;
        ymax = amed;
      }
      scale2[0] = 1;
      sumsq[0] = ymax * ymax * (1 + ymin / ymax * (ymin / ymax));
    } else {
      scale2[0] = 1 / SSML;
      sumsq[0] = asml;
    }
  } else {
    scale2[0] = 1;
    sumsq[0] = amed;
  }
}
var base_default2 = zlassq;

// ../../../../../blahpack/lib/lapack/zlange/lib/base.js
function zlange(norm, M5, N, A, strideA1, strideA2, offsetA, WORK, strideWork, offsetWork) {
  const scaleOut = new Float64Array(1);
  const sumsq = new Float64Array(1);
  let value, scale2, temp, sum, ai, wi, i, j;
  if (M5 === 0 || N === 0) {
    return 0;
  }
  const Av = reinterpret(A, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const oA = offsetA * 2;
  if (norm === "max") {
    value = 0;
    for (j = 0; j < N; j++) {
      ai = oA + j * sa2;
      for (i = 0; i < M5; i++) {
        temp = hypot(Av[ai], Av[ai + 1]);
        if (value < temp || temp !== temp) {
          value = temp;
        }
        ai += sa1;
      }
    }
  } else if (norm === "one-norm") {
    value = 0;
    for (j = 0; j < N; j++) {
      sum = 0;
      ai = oA + j * sa2;
      for (i = 0; i < M5; i++) {
        sum += hypot(Av[ai], Av[ai + 1]);
        ai += sa1;
      }
      if (value < sum || sum !== sum) {
        value = sum;
      }
    }
  } else if (norm === "inf-norm") {
    for (i = 0; i < M5; i++) {
      wi = offsetWork + i * strideWork;
      WORK[wi] = 0;
    }
    for (j = 0; j < N; j++) {
      ai = oA + j * sa2;
      wi = offsetWork;
      for (i = 0; i < M5; i++) {
        WORK[wi] += hypot(Av[ai], Av[ai + 1]);
        ai += sa1;
        wi += strideWork;
      }
    }
    value = 0;
    for (i = 0; i < M5; i++) {
      wi = offsetWork + i * strideWork;
      temp = WORK[wi];
      if (value < temp || temp !== temp) {
        value = temp;
      }
    }
  } else if (norm === "frobenius") {
    scale2 = 0;
    sum = 1;
    for (j = 0; j < N; j++) {
      scaleOut[0] = scale2;
      sumsq[0] = sum;
      base_default2(M5, A, strideA1, offsetA + j * strideA2, scaleOut, sumsq);
      scale2 = scaleOut[0];
      sum = sumsq[0];
    }
    value = scale2 * Math.sqrt(sum);
  } else {
    value = 0;
  }
  return value;
}
var base_default3 = zlange;

// ../../../../../blahpack/lib/mixed.js
function rmulRe(r, xr, xi) {
  return xr * r;
}
function rmulIm(r, xr, xi) {
  return xi * r;
}
function rdivRe(xr, xi, d) {
  return xr / d;
}
function rdivIm(xr, xi, d) {
  return xi / d;
}
var mixed_default = {
  "exact": false,
  "rmulRe": rmulRe,
  "rmulIm": rmulIm,
  "rdivRe": rdivRe,
  "rdivIm": rdivIm
};

// ../../../../../blahpack/lib/lapack/zlascl/lib/base.js
function zlascl(type, kl, ku, cfrom, cto, M5, N, A, strideA1, strideA2, offsetA) {
  let cfromc, cfrom1, itype, ctoc, cto1, done, iMax, iMin, mul, ai, k1, k2;
  let xr, xi;
  let k3, k4, i, j;
  if (type === "general") {
    itype = 0;
  } else if (type === "lower") {
    itype = 1;
  } else if (type === "upper") {
    itype = 2;
  } else if (type === "upper-hessenberg") {
    itype = 3;
  } else if (type === "lower-band") {
    itype = 4;
  } else if (type === "upper-band") {
    itype = 5;
  } else if (type === "band") {
    itype = 6;
  } else {
    return -1;
  }
  if (N === 0 || M5 === 0) {
    return 0;
  }
  const smlnum = base_default("safe-minimum");
  const bignum = 1 / smlnum;
  const Av = reinterpret(A, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const oA = offsetA * 2;
  cfromc = cfrom;
  ctoc = cto;
  done = false;
  while (!done) {
    cfrom1 = cfromc * smlnum;
    if (cfrom1 === cfromc) {
      mul = ctoc / cfromc;
      done = true;
    } else {
      cto1 = ctoc / bignum;
      if (cto1 === ctoc) {
        mul = ctoc;
        done = true;
        cfromc = 1;
      } else if (Math.abs(cfrom1) > Math.abs(ctoc) && ctoc !== 0) {
        mul = smlnum;
        done = false;
        cfromc = cfrom1;
      } else if (Math.abs(cto1) > Math.abs(cfromc)) {
        mul = bignum;
        done = false;
        ctoc = cto1;
      } else {
        mul = ctoc / cfromc;
        done = true;
        if (mul === 1) {
          return 0;
        }
      }
    }
    if (itype === 0) {
      for (j = 0; j < N; j++) {
        for (i = 0; i < M5; i++) {
          ai = oA + i * sa1 + j * sa2;
          xr = Av[ai];
          xi = Av[ai + 1];
          Av[ai] = mixed_default.rmulRe(mul, xr, xi);
          Av[ai + 1] = mixed_default.rmulIm(mul, xr, xi);
        }
      }
    } else if (itype === 1) {
      for (j = 0; j < N; j++) {
        for (i = j; i < M5; i++) {
          ai = oA + i * sa1 + j * sa2;
          xr = Av[ai];
          xi = Av[ai + 1];
          Av[ai] = mixed_default.rmulRe(mul, xr, xi);
          Av[ai + 1] = mixed_default.rmulIm(mul, xr, xi);
        }
      }
    } else if (itype === 2) {
      for (j = 0; j < N; j++) {
        iMax = Math.min(j + 1, M5);
        for (i = 0; i < iMax; i++) {
          ai = oA + i * sa1 + j * sa2;
          xr = Av[ai];
          xi = Av[ai + 1];
          Av[ai] = mixed_default.rmulRe(mul, xr, xi);
          Av[ai + 1] = mixed_default.rmulIm(mul, xr, xi);
        }
      }
    } else if (itype === 3) {
      for (j = 0; j < N; j++) {
        iMax = Math.min(j + 2, M5);
        for (i = 0; i < iMax; i++) {
          ai = oA + i * sa1 + j * sa2;
          xr = Av[ai];
          xi = Av[ai + 1];
          Av[ai] = mixed_default.rmulRe(mul, xr, xi);
          Av[ai + 1] = mixed_default.rmulIm(mul, xr, xi);
        }
      }
    } else if (itype === 4) {
      k3 = kl + 1;
      k4 = N + 1;
      for (j = 0; j < N; j++) {
        iMax = Math.min(k3, k4 - j - 1);
        for (i = 0; i < iMax; i++) {
          ai = oA + i * sa1 + j * sa2;
          xr = Av[ai];
          xi = Av[ai + 1];
          Av[ai] = mixed_default.rmulRe(mul, xr, xi);
          Av[ai + 1] = mixed_default.rmulIm(mul, xr, xi);
        }
      }
    } else if (itype === 5) {
      k1 = ku + 2;
      k3 = ku + 1;
      for (j = 0; j < N; j++) {
        iMin = Math.max(k1 - j - 2, 0);
        for (i = iMin; i < k3; i++) {
          ai = oA + i * sa1 + j * sa2;
          xr = Av[ai];
          xi = Av[ai + 1];
          Av[ai] = mixed_default.rmulRe(mul, xr, xi);
          Av[ai + 1] = mixed_default.rmulIm(mul, xr, xi);
        }
      }
    } else if (itype === 6) {
      k1 = kl + ku + 2;
      k2 = kl + 1;
      k3 = 2 * kl + ku + 1;
      k4 = kl + ku + 1 + M5;
      for (j = 0; j < N; j++) {
        iMin = Math.max(k1 - j - 2, k2 - 1);
        iMax = Math.min(k3, k4 - j - 1);
        for (i = iMin; i < iMax; i++) {
          ai = oA + i * sa1 + j * sa2;
          xr = Av[ai];
          xi = Av[ai + 1];
          Av[ai] = mixed_default.rmulRe(mul, xr, xi);
          Av[ai + 1] = mixed_default.rmulIm(mul, xr, xi);
        }
      }
    }
  }
  return 0;
}
var base_default4 = zlascl;

// ../../../../../blahpack/lib/blas/ddot/lib/base.js
var M = 5;
function ddot(N, x, strideX, offsetX, y, strideY, offsetY) {
  let dtemp, ix, iy, m, i;
  dtemp = 0;
  if (N <= 0) {
    return dtemp;
  }
  ix = offsetX;
  iy = offsetY;
  if (strideX === 1 && strideY === 1) {
    m = N % M;
    if (m > 0) {
      for (i = 0; i < m; i++) {
        dtemp += x[ix] * y[iy];
        ix += 1;
        iy += 1;
      }
    }
    if (N < M) {
      return dtemp;
    }
    for (i = m; i < N; i += M) {
      dtemp = dtemp + x[ix] * y[iy] + x[ix + 1] * y[iy + 1] + x[ix + 2] * y[iy + 2] + x[ix + 3] * y[iy + 3] + x[ix + 4] * y[iy + 4];
      ix += M;
      iy += M;
    }
    return dtemp;
  }
  for (i = 0; i < N; i++) {
    dtemp += x[ix] * y[iy];
    ix += strideX;
    iy += strideY;
  }
  return dtemp;
}
var base_default5 = ddot;

// ../../../../../blahpack/lib/blas/daxpy/lib/base.js
var M2 = 4;
function daxpy(N, alpha, x, strideX, offsetX, y, strideY, offsetY) {
  let ix, iy, m, i;
  if (N <= 0) {
    return y;
  }
  if (alpha === 0) {
    return y;
  }
  ix = offsetX;
  iy = offsetY;
  if (strideX === 1 && strideY === 1) {
    m = N % M2;
    if (m > 0) {
      for (i = 0; i < m; i++) {
        y[iy] += alpha * x[ix];
        ix += 1;
        iy += 1;
      }
    }
    if (N < M2) {
      return y;
    }
    for (i = m; i < N; i += M2) {
      y[iy] += alpha * x[ix];
      y[iy + 1] += alpha * x[ix + 1];
      y[iy + 2] += alpha * x[ix + 2];
      y[iy + 3] += alpha * x[ix + 3];
      ix += M2;
      iy += M2;
    }
    return y;
  }
  for (i = 0; i < N; i++) {
    y[iy] += alpha * x[ix];
    ix += strideX;
    iy += strideY;
  }
  return y;
}
var base_default6 = daxpy;

// ../../../../../blahpack/lib/blas/dscal/lib/base.js
var M3 = 5;
function dscal(N, alpha, x, strideX, offsetX) {
  let ix, m, i;
  if (N <= 0) {
    return x;
  }
  ix = offsetX;
  if (strideX === 1) {
    m = N % M3;
    if (m > 0) {
      for (i = 0; i < m; i++) {
        x[ix] *= alpha;
        ix += 1;
      }
    }
    if (N < M3) {
      return x;
    }
    for (i = m; i < N; i += M3) {
      x[ix] *= alpha;
      x[ix + 1] *= alpha;
      x[ix + 2] *= alpha;
      x[ix + 3] *= alpha;
      x[ix + 4] *= alpha;
      ix += M3;
    }
    return x;
  }
  for (i = 0; i < N; i++) {
    x[ix] *= alpha;
    ix += strideX;
  }
  return x;
}
var base_default7 = dscal;

// ../../../../../blahpack/lib/blas/izamax/lib/base.js
function izamax(N, x, strideX, offsetX) {
  let dmax, imax, val, ix, i;
  if (N < 1) {
    return -1;
  }
  if (N === 1) {
    return 0;
  }
  const xv = reinterpret(x, 0);
  ix = offsetX * 2;
  const step = 2 * strideX;
  dmax = Math.abs(xv[ix]) + Math.abs(xv[ix + 1]);
  imax = 0;
  ix += step;
  for (i = 1; i < N; i++) {
    val = Math.abs(xv[ix]) + Math.abs(xv[ix + 1]);
    if (val > dmax) {
      imax = i;
      dmax = val;
    }
    ix += step;
  }
  return imax;
}
var base_default8 = izamax;

// ../../../../../blahpack/lib/blas/zdscal/lib/base.js
function zdscal(N, alpha, x, strideX, offsetX) {
  let ix, i;
  if (N <= 0) {
    return x;
  }
  const xv = reinterpret(x, 0);
  ix = offsetX * 2;
  const sx = strideX * 2;
  for (i = 0; i < N; i++) {
    xv[ix] *= alpha;
    xv[ix + 1] *= alpha;
    ix += sx;
  }
  return x;
}
var base_default9 = zdscal;

// ../../../../../blahpack/lib/blas/zswap/lib/base.js
function zswap(N, x, strideX, offsetX, y, strideY, offsetY) {
  let tmp0, tmp1, ix, iy, i;
  if (N <= 0) {
    return y;
  }
  const xv = reinterpret(x, 0);
  const yv = reinterpret(y, 0);
  ix = offsetX * 2;
  iy = offsetY * 2;
  const sx = strideX * 2;
  const sy = strideY * 2;
  for (i = 0; i < N; i++) {
    tmp0 = xv[ix];
    tmp1 = xv[ix + 1];
    xv[ix] = yv[iy];
    xv[ix + 1] = yv[iy + 1];
    yv[iy] = tmp0;
    yv[iy + 1] = tmp1;
    ix += sx;
    iy += sy;
  }
  return y;
}
var base_default10 = zswap;

// ../../../../../blahpack/lib/lapack/zggbal/lib/base.js
var ZERO = 0;
var HALF = 0.5;
var ONE = 1;
var THREE = 3;
var SCLFAC = 10;
function cabs1(arr, idx) {
  return Math.abs(arr[idx]) + Math.abs(arr[idx + 1]);
}
function czero(arr, idx) {
  return arr[idx] === 0 && arr[idx + 1] === 0;
}
function cabs(arr, idx) {
  const re = arr[idx];
  const im = arr[idx + 1];
  return hypot(re, im);
}
function zggbal(job, N, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB, ilo, ihi, LSCALE, strideLSCALE, offsetLSCALE, RSCALE, strideRSCALE, offsetRSCALE, WORK, strideWork, offsetWork) {
  let lsfmax, lsfmin, sfmax, sfmin, kount, gamma, alpha, coef2, coef5;
  let pgamma;
  let found, irab, icab, lcab, lrab, basl, beta, cmax, coef, nrp2, cab, cor;
  let rab, sum, lm1, ewc, ip1, jp1, idx, nr;
  let sA1;
  let sA2;
  let sB1;
  let sB2;
  let oA;
  let oB;
  let sL;
  let ew, it, ir, jc, tc, ta, tb, t, m, i;
  let sR;
  let oL;
  let oR;
  let sW;
  let oW;
  let Av;
  let Bv;
  let k;
  let l;
  let j;
  Av = reinterpret(A, 0);
  Bv = reinterpret(B, 0);
  sA1 = strideA1 * 2;
  sA2 = strideA2 * 2;
  sB1 = strideB1 * 2;
  sB2 = strideB2 * 2;
  oA = offsetA * 2;
  oB = offsetB * 2;
  sL = strideLSCALE;
  sR = strideRSCALE;
  oL = offsetLSCALE;
  oR = offsetRSCALE;
  sW = strideWork;
  oW = offsetWork;
  if (N === 0) {
    ilo[0] = 1;
    ihi[0] = 0;
    return 0;
  }
  if (N === 1) {
    LSCALE[oL] = ONE;
    RSCALE[oR] = ONE;
    ilo[0] = 1;
    ihi[0] = 1;
    return 0;
  }
  if (job === "none") {
    for (i = 0; i < N; i++) {
      LSCALE[oL + i * sL] = ONE;
      RSCALE[oR + i * sR] = ONE;
    }
    ilo[0] = 1;
    ihi[0] = N;
    return 0;
  }
  k = 1;
  l = N;
  if (job === "scale") {
    const result2 = doScaling(k, l);
    ilo[0] = result2.ilo;
    ihi[0] = result2.ihi;
    return result2.info;
  }
  l = findAndPermute(k, l);
  const result = doScaling(k, l);
  ilo[0] = result.ilo;
  ihi[0] = result.ihi;
  return result.info;
  function findAndPermute(kk, ll) {
    let allZeroCol, foundRow, foundCol, allZero, ii, jj;
    k = kk;
    l = ll;
    while (true) {
      lm1 = l - 1;
      foundRow = false;
      for (i = l - 1; i >= 0; i--) {
        jp1 = -1;
        found = false;
        for (j = 0; j < lm1; j++) {
          idx = oA + i * sA1 + j * sA2;
          if (!czero(Av, idx) || !czero(Bv, oB + i * sB1 + j * sB2)) {
            jp1 = j + 1;
            found = true;
            break;
          }
        }
        if (found) {
          allZero = true;
          for (jj = jp1; jj < l; jj++) {
            idx = oA + i * sA1 + jj * sA2;
            if (!czero(Av, idx) || !czero(Bv, oB + i * sB1 + jj * sB2)) {
              allZero = false;
              break;
            }
          }
          if (!allZero) {
            continue;
          }
          j = jp1 - 1;
        } else {
          j = l - 1;
        }
        m = l - 1;
        doPermute(i, j, m);
        l -= 1;
        if (l === 1) {
          RSCALE[oR] = ONE;
          LSCALE[oL] = ONE;
          return l;
        }
        foundRow = true;
        break;
      }
      if (foundRow) {
        continue;
      }
      while (true) {
        foundCol = false;
        lm1 = l - 1;
        for (j = k - 1; j < l; j++) {
          ip1 = -1;
          found = false;
          for (i = k - 1; i < lm1; i++) {
            idx = oA + i * sA1 + j * sA2;
            if (!czero(Av, idx) || !czero(Bv, oB + i * sB1 + j * sB2)) {
              ip1 = i + 1;
              found = true;
              break;
            }
          }
          if (found) {
            allZeroCol = true;
            for (ii = ip1; ii < l; ii++) {
              idx = oA + ii * sA1 + j * sA2;
              if (!czero(Av, idx) || !czero(Bv, oB + ii * sB1 + j * sB2)) {
                allZeroCol = false;
                break;
              }
            }
            if (!allZeroCol) {
              continue;
            }
            i = ip1 - 1;
          } else {
            i = l - 1;
          }
          m = k - 1;
          doPermute(i, j, m);
          k += 1;
          foundCol = true;
          break;
        }
        if (!foundCol) {
          return l;
        }
      }
    }
  }
  function doPermute(ri, cj, pm) {
    LSCALE[oL + pm * sL] = ri + 1;
    if (ri !== pm) {
      base_default10(N - k + 1, A, strideA2, offsetA + ri * strideA1 + (k - 1) * strideA2, A, strideA2, offsetA + pm * strideA1 + (k - 1) * strideA2);
      base_default10(N - k + 1, B, strideB2, offsetB + ri * strideB1 + (k - 1) * strideB2, B, strideB2, offsetB + pm * strideB1 + (k - 1) * strideB2);
    }
    RSCALE[oR + pm * sR] = cj + 1;
    if (cj !== pm) {
      base_default10(l, A, strideA1, offsetA + cj * strideA2, A, strideA1, offsetA + pm * strideA2);
      base_default10(l, B, strideB1, offsetB + cj * strideB2, B, strideB1, offsetB + pm * strideB2);
    }
  }
  function doScaling(kk, ll) {
    ilo[0] = kk;
    ihi[0] = ll;
    if (job === "permute") {
      for (i = ilo[0] - 1; i < ihi[0]; i++) {
        LSCALE[oL + i * sL] = ONE;
        RSCALE[oR + i * sR] = ONE;
      }
      return {
        "info": 0,
        "ilo": ilo[0],
        "ihi": ihi[0]
      };
    }
    if (ilo[0] === ihi[0]) {
      LSCALE[oL + (ilo[0] - 1) * sL] = ONE;
      RSCALE[oR + (ilo[0] - 1) * sR] = ONE;
      return {
        "info": 0,
        "ilo": ilo[0],
        "ihi": ihi[0]
      };
    }
    nr = ihi[0] - ilo[0] + 1;
    for (i = ilo[0] - 1; i < ihi[0]; i++) {
      RSCALE[oR + i * sR] = ZERO;
      LSCALE[oL + i * sL] = ZERO;
      WORK[oW + i * sW] = ZERO;
      WORK[oW + (i + N) * sW] = ZERO;
      WORK[oW + (i + 2 * N) * sW] = ZERO;
      WORK[oW + (i + 3 * N) * sW] = ZERO;
      WORK[oW + (i + 4 * N) * sW] = ZERO;
      WORK[oW + (i + 5 * N) * sW] = ZERO;
    }
    basl = Math.log10(SCLFAC);
    for (i = ilo[0] - 1; i < ihi[0]; i++) {
      for (j = ilo[0] - 1; j < ihi[0]; j++) {
        idx = oA + i * sA1 + j * sA2;
        if (czero(Av, idx)) {
          ta = ZERO;
        } else {
          ta = Math.log10(cabs1(Av, idx)) / basl;
        }
        idx = oB + i * sB1 + j * sB2;
        if (czero(Bv, idx)) {
          tb = ZERO;
        } else {
          tb = Math.log10(cabs1(Bv, idx)) / basl;
        }
        WORK[oW + (i + 4 * N) * sW] -= ta + tb;
        WORK[oW + (j + 5 * N) * sW] -= ta + tb;
      }
    }
    coef = ONE / (2 * nr);
    coef2 = coef * coef;
    coef5 = HALF * coef2;
    nrp2 = nr + 2;
    beta = ZERO;
    it = 1;
    while (true) {
      gamma = base_default5(nr, WORK, sW, oW + (ilo[0] - 1 + 4 * N) * sW, WORK, sW, oW + (ilo[0] - 1 + 4 * N) * sW) + base_default5(nr, WORK, sW, oW + (ilo[0] - 1 + 5 * N) * sW, WORK, sW, oW + (ilo[0] - 1 + 5 * N) * sW);
      ew = ZERO;
      ewc = ZERO;
      for (i = ilo[0] - 1; i < ihi[0]; i++) {
        ew += WORK[oW + (i + 4 * N) * sW];
        ewc += WORK[oW + (i + 5 * N) * sW];
      }
      gamma = coef * gamma - coef2 * (ew * ew + ewc * ewc) - coef5 * (ew - ewc) * (ew - ewc);
      if (gamma === ZERO) {
        break;
      }
      if (it !== 1) {
        beta = gamma / pgamma;
      }
      t = coef5 * (ewc - THREE * ew);
      tc = coef5 * (ew - THREE * ewc);
      base_default7(nr, beta, WORK, sW, oW + (ilo[0] - 1) * sW);
      base_default7(nr, beta, WORK, sW, oW + (ilo[0] - 1 + N) * sW);
      base_default6(nr, coef, WORK, sW, oW + (ilo[0] - 1 + 4 * N) * sW, WORK, sW, oW + (ilo[0] - 1 + N) * sW);
      base_default6(nr, coef, WORK, sW, oW + (ilo[0] - 1 + 5 * N) * sW, WORK, sW, oW + (ilo[0] - 1) * sW);
      for (i = ilo[0] - 1; i < ihi[0]; i++) {
        WORK[oW + i * sW] += tc;
        WORK[oW + (i + N) * sW] += t;
      }
      for (i = ilo[0] - 1; i < ihi[0]; i++) {
        kount = 0;
        sum = ZERO;
        for (j = ilo[0] - 1; j < ihi[0]; j++) {
          idx = oA + i * sA1 + j * sA2;
          if (!czero(Av, idx)) {
            kount += 1;
            sum += WORK[oW + j * sW];
          }
          idx = oB + i * sB1 + j * sB2;
          if (!czero(Bv, idx)) {
            kount += 1;
            sum += WORK[oW + j * sW];
          }
        }
        WORK[oW + (i + 2 * N) * sW] = kount * WORK[oW + (i + N) * sW] + sum;
      }
      for (j = ilo[0] - 1; j < ihi[0]; j++) {
        kount = 0;
        sum = ZERO;
        for (i = ilo[0] - 1; i < ihi[0]; i++) {
          idx = oA + i * sA1 + j * sA2;
          if (!czero(Av, idx)) {
            kount += 1;
            sum += WORK[oW + (i + N) * sW];
          }
          idx = oB + i * sB1 + j * sB2;
          if (!czero(Bv, idx)) {
            kount += 1;
            sum += WORK[oW + (i + N) * sW];
          }
        }
        WORK[oW + (j + 3 * N) * sW] = kount * WORK[oW + j * sW] + sum;
      }
      sum = base_default5(nr, WORK, sW, oW + (ilo[0] - 1 + N) * sW, WORK, sW, oW + (ilo[0] - 1 + 2 * N) * sW) + base_default5(nr, WORK, sW, oW + (ilo[0] - 1) * sW, WORK, sW, oW + (ilo[0] - 1 + 3 * N) * sW);
      alpha = gamma / sum;
      cmax = ZERO;
      for (i = ilo[0] - 1; i < ihi[0]; i++) {
        cor = alpha * WORK[oW + (i + N) * sW];
        if (Math.abs(cor) > cmax) {
          cmax = Math.abs(cor);
        }
        LSCALE[oL + i * sL] += cor;
        cor = alpha * WORK[oW + i * sW];
        if (Math.abs(cor) > cmax) {
          cmax = Math.abs(cor);
        }
        RSCALE[oR + i * sR] += cor;
      }
      if (cmax < HALF) {
        break;
      }
      base_default6(nr, -alpha, WORK, sW, oW + (ilo[0] - 1 + 2 * N) * sW, WORK, sW, oW + (ilo[0] - 1 + 4 * N) * sW);
      base_default6(nr, -alpha, WORK, sW, oW + (ilo[0] - 1 + 3 * N) * sW, WORK, sW, oW + (ilo[0] - 1 + 5 * N) * sW);
      pgamma = gamma;
      it += 1;
      if (it > nrp2) {
        break;
      }
    }
    sfmin = base_default("safe-minimum");
    sfmax = ONE / sfmin;
    lsfmin = Math.trunc(Math.log10(sfmin) / basl + ONE);
    lsfmax = Math.trunc(Math.log10(sfmax) / basl);
    for (i = ilo[0] - 1; i < ihi[0]; i++) {
      irab = base_default8(N - ilo[0] + 1, A, strideA2, offsetA + i * strideA1 + (ilo[0] - 1) * strideA2);
      rab = cabs(Av, oA + i * sA1 + (irab + ilo[0] - 1) * sA2);
      irab = base_default8(N - ilo[0] + 1, B, strideB2, offsetB + i * strideB1 + (ilo[0] - 1) * strideB2);
      rab = Math.max(rab, cabs(Bv, oB + i * sB1 + (irab + ilo[0] - 1) * sB2));
      lrab = Math.trunc(Math.log10(rab + sfmin) / basl + ONE);
      ir = Math.trunc(LSCALE[oL + i * sL] + copysign(HALF, LSCALE[oL + i * sL]));
      ir = Math.min(Math.max(ir, lsfmin), lsfmax, lsfmax - lrab);
      LSCALE[oL + i * sL] = Math.pow(SCLFAC, ir);
      icab = base_default8(ihi[0], A, strideA1, offsetA + i * strideA2);
      cab = cabs(Av, oA + icab * sA1 + i * sA2);
      icab = base_default8(ihi[0], B, strideB1, offsetB + i * strideB2);
      cab = Math.max(cab, cabs(Bv, oB + icab * sB1 + i * sB2));
      lcab = Math.trunc(Math.log10(cab + sfmin) / basl + ONE);
      jc = Math.trunc(RSCALE[oR + i * sR] + copysign(HALF, RSCALE[oR + i * sR]));
      jc = Math.min(Math.max(jc, lsfmin), lsfmax, lsfmax - lcab);
      RSCALE[oR + i * sR] = Math.pow(SCLFAC, jc);
    }
    for (i = ilo[0] - 1; i < ihi[0]; i++) {
      base_default9(N - ilo[0] + 1, LSCALE[oL + i * sL], A, strideA2, offsetA + i * strideA1 + (ilo[0] - 1) * strideA2);
      base_default9(N - ilo[0] + 1, LSCALE[oL + i * sL], B, strideB2, offsetB + i * strideB1 + (ilo[0] - 1) * strideB2);
    }
    for (j = ilo[0] - 1; j < ihi[0]; j++) {
      base_default9(ihi[0], RSCALE[oR + j * sR], A, strideA1, offsetA + j * strideA2);
      base_default9(ihi[0], RSCALE[oR + j * sR], B, strideB1, offsetB + j * strideB2);
    }
    return {
      "info": 0,
      "ilo": ilo[0],
      "ihi": ihi[0]
    };
  }
}
var base_default11 = zggbal;

// ../../../../../blahpack/lib/lapack/zgeqr2/lib/base.js
var import_lib3 = __toESM(require_lib60(), 1);

// ../../../../../blahpack/lib/lapack/zlarfg/lib/base.js
var import_lib = __toESM(require_lib60(), 1);

// ../../../../../blahpack/lib/blas/dznrm2/lib/base.js
var TSML2 = 14916681462400413e-170;
var TBIG2 = 1997919072202235e131;
var SSML2 = 44989137945431964e145;
var SBIG2 = 11113793747425387e-178;
var SSQ_SML = 1e-140;
var SSQ_BIG = 1e140;
function dznrm2(N, x, strideX, offsetX) {
  let notbig, abig, amed, asml, step, ax, ix, s0, s1, s2, s3, v0, v1, v2, v3;
  let m, i;
  if (N <= 0) {
    return 0;
  }
  const xv = reinterpret(x, 0);
  s0 = 0;
  s1 = 0;
  s2 = 0;
  s3 = 0;
  ix = offsetX * 2;
  if (strideX === 1) {
    m = 2 * N - 2 * N % 4;
    for (i = 0; i < m; i += 4) {
      v0 = xv[ix];
      v1 = xv[ix + 1];
      v2 = xv[ix + 2];
      v3 = xv[ix + 3];
      s0 += v0 * v0;
      s1 += v1 * v1;
      s2 += v2 * v2;
      s3 += v3 * v3;
      ix += 4;
    }
    for (; i < 2 * N; i += 2) {
      v0 = xv[ix];
      v1 = xv[ix + 1];
      s0 += v0 * v0;
      s1 += v1 * v1;
      ix += 2;
    }
  } else {
    step = 2 * strideX;
    m = N - N % 2;
    for (i = 0; i < m; i += 2) {
      v0 = xv[ix];
      v1 = xv[ix + 1];
      v2 = xv[ix + step];
      v3 = xv[ix + step + 1];
      s0 += v0 * v0;
      s1 += v1 * v1;
      s2 += v2 * v2;
      s3 += v3 * v3;
      ix += 2 * step;
    }
    for (; i < N; i++) {
      v0 = xv[ix];
      v1 = xv[ix + 1];
      s0 += v0 * v0;
      s1 += v1 * v1;
      ix += step;
    }
  }
  const sumsq = s0 + s1 + (s2 + s3);
  if (sumsq > SSQ_SML && sumsq < SSQ_BIG) {
    return Math.sqrt(sumsq);
  }
  notbig = true;
  asml = 0;
  amed = 0;
  abig = 0;
  ix = offsetX * 2;
  for (i = 0; i < N; i++) {
    ax = Math.abs(xv[ix]);
    if (ax > TBIG2) {
      abig += ax * SBIG2 * (ax * SBIG2);
      notbig = false;
    } else if (ax < TSML2) {
      if (notbig) {
        asml += ax * SSML2 * (ax * SSML2);
      }
    } else {
      amed += ax * ax;
    }
    ax = Math.abs(xv[ix + 1]);
    if (ax > TBIG2) {
      abig += ax * SBIG2 * (ax * SBIG2);
      notbig = false;
    } else if (ax < TSML2) {
      if (notbig) {
        asml += ax * SSML2 * (ax * SSML2);
      }
    } else {
      amed += ax * ax;
    }
    ix += 2 * strideX;
  }
  if (abig > 0) {
    if (amed > 0 || amed !== amed) {
      abig += amed * SBIG2 * SBIG2;
    }
    return Math.sqrt(abig) / SBIG2;
  }
  if (asml > 0) {
    if (amed > 0 || amed !== amed) {
      amed = Math.sqrt(amed);
      asml = Math.sqrt(asml) / SSML2;
      if (asml > amed) {
        return Math.sqrt(asml * asml * (1 + amed / asml * (amed / asml)));
      }
      return Math.sqrt(amed * amed * (1 + asml / amed * (asml / amed)));
    }
    return Math.sqrt(asml) / SSML2;
  }
  return Math.sqrt(amed);
}
var base_default12 = dznrm2;

// ../../../../../blahpack/lib/blas/zscal/lib/base.js
function zscal(N, alpha, x, strideX, offsetX) {
  let ix, tr, i;
  if (N <= 0) {
    return x;
  }
  const zaR = real(alpha);
  const zaI = imag(alpha);
  if (zaR === 1 && zaI === 0) {
    return x;
  }
  const xv = reinterpret(x, 0);
  ix = offsetX * 2;
  const sx = strideX * 2;
  for (i = 0; i < N; i++) {
    tr = zaR * xv[ix] - zaI * xv[ix + 1];
    xv[ix + 1] = zaR * xv[ix + 1] + zaI * xv[ix];
    xv[ix] = tr;
    ix += sx;
  }
  return x;
}
var base_default13 = zscal;

// ../../../../../blahpack/lib/lapack/dlapy3/lib/base.js
var HUGEVAL = 17976931348623157e292;
function dlapy3(x, y, z) {
  const xabs = Math.abs(x);
  const yabs = Math.abs(y);
  const zabs = Math.abs(z);
  const w = Math.max(xabs, yabs, zabs);
  if (w === 0 || w > HUGEVAL) {
    return xabs + yabs + zabs;
  }
  return w * Math.sqrt(xabs / w * (xabs / w) + yabs / w * (yabs / w) + zabs / w * (zabs / w));
}
var base_default14 = dlapy3;

// ../../../../../blahpack/lib/lapack/dladiv/lib/base.js
var OUT = new Float64Array(2);
var BS = 2;
var HALF2 = 0.5;
var TWO = 2;
var OV = base_default("overflow");
var UN = base_default("underflow");
var EPS2 = base_default("epsilon");
var BE = BS / (EPS2 * EPS2);
var HALF_OV = HALF2 * OV;
var SCALE_THRESH = UN * BS / EPS2;
function dladiv2(a, b, c, d, r, t) {
  let br;
  if (r !== 0) {
    br = b * r;
    if (br !== 0) {
      return (a + br) * t;
    }
    return a * t + b * t * r;
  }
  return (a + d * (b / c)) * t;
}
function dladiv1(a, b, c, d, out) {
  const r = d / c;
  const t = 1 / (c + d * r);
  out[0] = dladiv2(a, b, c, d, r, t);
  out[1] = dladiv2(b, -a, c, d, r, t);
}
function dladiv(a, b, c, d, p, q) {
  let aa, bb, cc, dd, s;
  aa = a;
  bb = b;
  cc = c;
  dd = d;
  const ab = Math.max(Math.abs(a), Math.abs(b));
  const cd = Math.max(Math.abs(c), Math.abs(d));
  s = 1;
  if (ab >= HALF_OV) {
    aa *= HALF2;
    bb *= HALF2;
    s *= TWO;
  }
  if (cd >= HALF_OV) {
    cc *= HALF2;
    dd *= HALF2;
    s *= HALF2;
  }
  if (ab <= SCALE_THRESH) {
    aa *= BE;
    bb *= BE;
    s /= BE;
  }
  if (cd <= SCALE_THRESH) {
    cc *= BE;
    dd *= BE;
    s *= BE;
  }
  if (Math.abs(dd) <= Math.abs(cc)) {
    dladiv1(aa, bb, cc, dd, OUT);
  } else {
    dladiv1(bb, aa, dd, cc, OUT);
    OUT[1] = -OUT[1];
  }
  OUT[0] *= s;
  OUT[1] *= s;
  q[0] = OUT[1];
  p[0] = OUT[0];
}
var base_default15 = dladiv;

// ../../../../../blahpack/lib/lapack/zladiv/lib/base.js
var P = new Float64Array(1);
var Q = new Float64Array(1);
function zladiv(x, offsetX, y, offsetY, out, offsetOut) {
  const xv = reinterpret(x, 0);
  const yv = reinterpret(y, 0);
  const ov = reinterpret(out, 0);
  const ox = offsetX * 2;
  const oy = offsetY * 2;
  const oo = offsetOut * 2;
  base_default15(xv[ox], xv[ox + 1], yv[oy], yv[oy + 1], P, Q);
  ov[oo] = P[0];
  ov[oo + 1] = Q[0];
  return out;
}
var base_default16 = zladiv;

// ../../../../../blahpack/lib/lapack/zlarfg/lib/base.js
var ONE_CA = new import_lib.default([1, 0]);
var DEN = new import_lib.default(1);
var DENv = reinterpret(DEN, 0);
var SCRATCH_CA = new import_lib.default(1);
function zlarfg(N, alpha, offsetAlpha, x, strideX, offsetX, tau, offsetTau) {
  let rsafmn, safmin, alphr, alphi, xnorm, beta, knt, j;
  const tauv = reinterpret(tau, 0);
  const oT = offsetTau * 2;
  if (N <= 0) {
    tauv[oT] = 0;
    tauv[oT + 1] = 0;
    return x;
  }
  const av = reinterpret(alpha, 0);
  const oA = offsetAlpha * 2;
  xnorm = base_default12(N - 1, x, strideX, offsetX);
  alphr = av[oA];
  alphi = av[oA + 1];
  if (xnorm === 0 && alphi === 0) {
    tauv[oT] = 0;
    tauv[oT + 1] = 0;
  } else {
    beta = -copysign(base_default14(alphr, alphi, xnorm), alphr);
    safmin = base_default("safe-minimum") / base_default("epsilon");
    rsafmn = 1 / safmin;
    knt = 0;
    if (Math.abs(beta) < safmin) {
      do {
        knt += 1;
        base_default9(N - 1, rsafmn, x, strideX, offsetX);
        beta *= rsafmn;
        alphi *= rsafmn;
        alphr *= rsafmn;
      } while (Math.abs(beta) < safmin && knt < 20);
      xnorm = base_default12(N - 1, x, strideX, offsetX);
      av[oA] = alphr;
      av[oA + 1] = alphi;
      beta = -copysign(base_default14(alphr, alphi, xnorm), alphr);
    }
    tauv[oT] = (beta - alphr) / beta;
    tauv[oT + 1] = -(alphi / beta);
    DENv[0] = alphr - beta;
    DENv[1] = alphi;
    base_default16(ONE_CA, 0, DEN, 0, SCRATCH_CA, 0);
    base_default13(N - 1, SCRATCH_CA.get(0), x, strideX, offsetX);
    for (j = 0; j < knt; j++) {
      beta *= safmin;
    }
    av[oA] = beta;
    av[oA + 1] = 0;
  }
  return x;
}
var base_default17 = zlarfg;

// ../../../../../blahpack/lib/lapack/zlarf1f/lib/base.js
var import_lib2 = __toESM(require_lib38(), 1);

// ../../../../../blahpack/lib/blas/zgemv/lib/base.js
var NS = 2048;
var STRIP = new Float64Array(4096);
var DOT_MAX = 4096;
function zgemv(trans, M5, N, alpha, A, strideA1, strideA2, offsetA, x, strideX, offsetX, beta, y, strideY, offsetY) {
  let noConj, leny, lenx, sb1, sb2, s0r, s0i, s1r, s1i, s2r, s2i, s3r, s3i;
  let t0r, t0i, t1r, t1i, t2r, t2i, t3r, t3i, b0r, b0i, b1r, b1i, b2r, b2i;
  let b3r, b3i, xr, xi, yr, yi, tR, tI, m4, a0, a1, a2, a3, ix, iy, jx, i, j;
  let x0r, x0i, x1r, x1i, x2r, x2i, x3r, x3i, rowsUnit, isN, jc, nc, k;
  if (M5 === 0 || N === 0) {
    return y;
  }
  const alphaR = real(alpha);
  const alphaI = imag(alpha);
  const betaR = real(beta);
  const betaI = imag(beta);
  if (alphaR === 0 && alphaI === 0 && betaR === 1 && betaI === 0) {
    return y;
  }
  const Av = reinterpret(A, 0);
  const oA = offsetA * 2;
  const xv = reinterpret(x, 0);
  const oX = offsetX * 2;
  const yv = reinterpret(y, 0);
  const oY = offsetY * 2;
  const sx = strideX * 2;
  const sy = strideY * 2;
  if (trans === "no-transpose") {
    leny = M5;
    lenx = N;
    sb1 = strideA1 * 2;
    sb2 = strideA2 * 2;
    noConj = true;
  } else {
    leny = N;
    lenx = M5;
    sb1 = strideA2 * 2;
    sb2 = strideA1 * 2;
    noConj = trans === "transpose";
  }
  if (betaR !== 1 || betaI !== 0) {
    iy = oY;
    if (betaR === 0 && betaI === 0) {
      for (i = 0; i < leny; i++) {
        yv[iy] = 0;
        yv[iy + 1] = 0;
        iy += sy;
      }
    } else {
      for (i = 0; i < leny; i++) {
        tR = betaR * yv[iy] - betaI * yv[iy + 1];
        tI = betaR * yv[iy + 1] + betaI * yv[iy];
        yv[iy] = tR;
        yv[iy + 1] = tI;
        iy += sy;
      }
    }
  }
  if (alphaR === 0 && alphaI === 0) {
    return y;
  }
  isN = trans === "no-transpose";
  rowsUnit = (sb2 < 0 ? -sb2 : sb2) <= (sb1 < 0 ? -sb1 : sb1);
  if (!isN && (rowsUnit || lenx * leny < DOT_MAX)) {
    m4 = leny - leny % 4;
    iy = oY;
    for (i = 0; i < m4; i += 4) {
      s0r = 0;
      s0i = 0;
      s1r = 0;
      s1i = 0;
      s2r = 0;
      s2i = 0;
      s3r = 0;
      s3i = 0;
      a0 = oA + i * sb1;
      a1 = a0 + sb1;
      a2 = a1 + sb1;
      a3 = a2 + sb1;
      ix = oX;
      if (noConj) {
        for (j = 0; j < lenx; j++) {
          xr = xv[ix];
          xi = xv[ix + 1];
          b0r = Av[a0];
          b0i = Av[a0 + 1];
          s0r += b0r * xr - b0i * xi;
          s0i += b0r * xi + b0i * xr;
          b1r = Av[a1];
          b1i = Av[a1 + 1];
          s1r += b1r * xr - b1i * xi;
          s1i += b1r * xi + b1i * xr;
          b2r = Av[a2];
          b2i = Av[a2 + 1];
          s2r += b2r * xr - b2i * xi;
          s2i += b2r * xi + b2i * xr;
          b3r = Av[a3];
          b3i = Av[a3 + 1];
          s3r += b3r * xr - b3i * xi;
          s3i += b3r * xi + b3i * xr;
          a0 += sb2;
          a1 += sb2;
          a2 += sb2;
          a3 += sb2;
          ix += sx;
        }
      } else {
        for (j = 0; j < lenx; j++) {
          xr = xv[ix];
          xi = xv[ix + 1];
          b0r = Av[a0];
          b0i = Av[a0 + 1];
          s0r += b0r * xr + b0i * xi;
          s0i += b0r * xi - b0i * xr;
          b1r = Av[a1];
          b1i = Av[a1 + 1];
          s1r += b1r * xr + b1i * xi;
          s1i += b1r * xi - b1i * xr;
          b2r = Av[a2];
          b2i = Av[a2 + 1];
          s2r += b2r * xr + b2i * xi;
          s2i += b2r * xi - b2i * xr;
          b3r = Av[a3];
          b3i = Av[a3 + 1];
          s3r += b3r * xr + b3i * xi;
          s3i += b3r * xi - b3i * xr;
          a0 += sb2;
          a1 += sb2;
          a2 += sb2;
          a3 += sb2;
          ix += sx;
        }
      }
      yv[iy] += alphaR * s0r - alphaI * s0i;
      yv[iy + 1] += alphaR * s0i + alphaI * s0r;
      yv[iy + sy] += alphaR * s1r - alphaI * s1i;
      yv[iy + sy + 1] += alphaR * s1i + alphaI * s1r;
      yv[iy + 2 * sy] += alphaR * s2r - alphaI * s2i;
      yv[iy + 2 * sy + 1] += alphaR * s2i + alphaI * s2r;
      yv[iy + 3 * sy] += alphaR * s3r - alphaI * s3i;
      yv[iy + 3 * sy + 1] += alphaR * s3i + alphaI * s3r;
      iy += 4 * sy;
    }
    for (; i < leny; i++) {
      s0r = 0;
      s0i = 0;
      a0 = oA + i * sb1;
      ix = oX;
      if (noConj) {
        for (j = 0; j < lenx; j++) {
          xr = xv[ix];
          xi = xv[ix + 1];
          b0r = Av[a0];
          b0i = Av[a0 + 1];
          s0r += b0r * xr - b0i * xi;
          s0i += b0r * xi + b0i * xr;
          a0 += sb2;
          ix += sx;
        }
      } else {
        for (j = 0; j < lenx; j++) {
          xr = xv[ix];
          xi = xv[ix + 1];
          b0r = Av[a0];
          b0i = Av[a0 + 1];
          s0r += b0r * xr + b0i * xi;
          s0i += b0r * xi - b0i * xr;
          a0 += sb2;
          ix += sx;
        }
      }
      yv[iy] += alphaR * s0r - alphaI * s0i;
      yv[iy + 1] += alphaR * s0i + alphaI * s0r;
      iy += sy;
    }
  } else if (isN && !rowsUnit) {
    m4 = lenx - lenx % 4;
    jx = oX;
    for (j = 0; j < m4; j += 4) {
      xr = xv[jx];
      xi = xv[jx + 1];
      t0r = alphaR * xr - alphaI * xi;
      t0i = alphaR * xi + alphaI * xr;
      xr = xv[jx + sx];
      xi = xv[jx + sx + 1];
      t1r = alphaR * xr - alphaI * xi;
      t1i = alphaR * xi + alphaI * xr;
      xr = xv[jx + 2 * sx];
      xi = xv[jx + 2 * sx + 1];
      t2r = alphaR * xr - alphaI * xi;
      t2i = alphaR * xi + alphaI * xr;
      xr = xv[jx + 3 * sx];
      xi = xv[jx + 3 * sx + 1];
      t3r = alphaR * xr - alphaI * xi;
      t3i = alphaR * xi + alphaI * xr;
      a0 = oA + j * sb2;
      a1 = a0 + sb2;
      a2 = a1 + sb2;
      a3 = a2 + sb2;
      iy = oY;
      if (noConj) {
        for (i = 0; i < leny; i++) {
          yr = yv[iy];
          yi = yv[iy + 1];
          b0r = Av[a0];
          b0i = Av[a0 + 1];
          yr += t0r * b0r - t0i * b0i;
          yi += t0r * b0i + t0i * b0r;
          b1r = Av[a1];
          b1i = Av[a1 + 1];
          yr += t1r * b1r - t1i * b1i;
          yi += t1r * b1i + t1i * b1r;
          b2r = Av[a2];
          b2i = Av[a2 + 1];
          yr += t2r * b2r - t2i * b2i;
          yi += t2r * b2i + t2i * b2r;
          b3r = Av[a3];
          b3i = Av[a3 + 1];
          yr += t3r * b3r - t3i * b3i;
          yi += t3r * b3i + t3i * b3r;
          yv[iy] = yr;
          yv[iy + 1] = yi;
          a0 += sb1;
          a1 += sb1;
          a2 += sb1;
          a3 += sb1;
          iy += sy;
        }
      } else {
        for (i = 0; i < leny; i++) {
          yr = yv[iy];
          yi = yv[iy + 1];
          b0r = Av[a0];
          b0i = Av[a0 + 1];
          yr += t0r * b0r + t0i * b0i;
          yi += t0i * b0r - t0r * b0i;
          b1r = Av[a1];
          b1i = Av[a1 + 1];
          yr += t1r * b1r + t1i * b1i;
          yi += t1i * b1r - t1r * b1i;
          b2r = Av[a2];
          b2i = Av[a2 + 1];
          yr += t2r * b2r + t2i * b2i;
          yi += t2i * b2r - t2r * b2i;
          b3r = Av[a3];
          b3i = Av[a3 + 1];
          yr += t3r * b3r + t3i * b3i;
          yi += t3i * b3r - t3r * b3i;
          yv[iy] = yr;
          yv[iy + 1] = yi;
          a0 += sb1;
          a1 += sb1;
          a2 += sb1;
          a3 += sb1;
          iy += sy;
        }
      }
      jx += 4 * sx;
    }
    for (; j < lenx; j++) {
      xr = xv[jx];
      xi = xv[jx + 1];
      t0r = alphaR * xr - alphaI * xi;
      t0i = alphaR * xi + alphaI * xr;
      a0 = oA + j * sb2;
      iy = oY;
      if (noConj) {
        for (i = 0; i < leny; i++) {
          b0r = Av[a0];
          b0i = Av[a0 + 1];
          yv[iy] += t0r * b0r - t0i * b0i;
          yv[iy + 1] += t0r * b0i + t0i * b0r;
          a0 += sb1;
          iy += sy;
        }
      } else {
        for (i = 0; i < leny; i++) {
          b0r = Av[a0];
          b0i = Av[a0 + 1];
          yv[iy] += t0r * b0r + t0i * b0i;
          yv[iy + 1] += t0i * b0r - t0r * b0i;
          a0 += sb1;
          iy += sy;
        }
      }
      jx += sx;
    }
  } else if (isN) {
    m4 = leny - leny % 4;
    for (jc = 0; jc < lenx; jc += NS) {
      nc = 2 * (lenx - jc < NS ? lenx - jc : NS);
      ix = oX + jc * sx;
      for (k = 0; k < nc; k += 2) {
        xr = xv[ix];
        xi = xv[ix + 1];
        STRIP[k] = alphaR * xr - alphaI * xi;
        STRIP[k + 1] = alphaR * xi + alphaI * xr;
        ix += sx;
      }
      iy = oY;
      for (i = 0; i < m4; i += 4) {
        s0r = yv[iy];
        s0i = yv[iy + 1];
        s1r = yv[iy + sy];
        s1i = yv[iy + sy + 1];
        s2r = yv[iy + 2 * sy];
        s2i = yv[iy + 2 * sy + 1];
        s3r = yv[iy + 3 * sy];
        s3i = yv[iy + 3 * sy + 1];
        a0 = oA + i * sb1 + jc * sb2;
        a1 = a0 + sb1;
        a2 = a1 + sb1;
        a3 = a2 + sb1;
        for (k = 0; k < nc; k += 2) {
          tR = STRIP[k];
          tI = STRIP[k + 1];
          b0r = Av[a0];
          b0i = Av[a0 + 1];
          s0r += tR * b0r - tI * b0i;
          s0i += tR * b0i + tI * b0r;
          b1r = Av[a1];
          b1i = Av[a1 + 1];
          s1r += tR * b1r - tI * b1i;
          s1i += tR * b1i + tI * b1r;
          b2r = Av[a2];
          b2i = Av[a2 + 1];
          s2r += tR * b2r - tI * b2i;
          s2i += tR * b2i + tI * b2r;
          b3r = Av[a3];
          b3i = Av[a3 + 1];
          s3r += tR * b3r - tI * b3i;
          s3i += tR * b3i + tI * b3r;
          a0 += sb2;
          a1 += sb2;
          a2 += sb2;
          a3 += sb2;
        }
        yv[iy] = s0r;
        yv[iy + 1] = s0i;
        yv[iy + sy] = s1r;
        yv[iy + sy + 1] = s1i;
        yv[iy + 2 * sy] = s2r;
        yv[iy + 2 * sy + 1] = s2i;
        yv[iy + 3 * sy] = s3r;
        yv[iy + 3 * sy + 1] = s3i;
        iy += 4 * sy;
      }
      for (; i < leny; i++) {
        s0r = yv[iy];
        s0i = yv[iy + 1];
        a0 = oA + i * sb1 + jc * sb2;
        for (k = 0; k < nc; k += 2) {
          tR = STRIP[k];
          tI = STRIP[k + 1];
          b0r = Av[a0];
          b0i = Av[a0 + 1];
          s0r += tR * b0r - tI * b0i;
          s0i += tR * b0i + tI * b0r;
          a0 += sb2;
        }
        yv[iy] = s0r;
        yv[iy + 1] = s0i;
        iy += sy;
      }
    }
  } else {
    m4 = lenx - lenx % 4;
    for (jc = 0; jc < leny; jc += NS) {
      nc = 2 * (leny - jc < NS ? leny - jc : NS);
      for (k = 0; k < nc; k++) {
        STRIP[k] = 0;
      }
      jx = oX;
      for (j = 0; j < m4; j += 4) {
        x0r = xv[jx];
        x0i = xv[jx + 1];
        x1r = xv[jx + sx];
        x1i = xv[jx + sx + 1];
        x2r = xv[jx + 2 * sx];
        x2i = xv[jx + 2 * sx + 1];
        x3r = xv[jx + 3 * sx];
        x3i = xv[jx + 3 * sx + 1];
        a0 = oA + jc * sb1 + j * sb2;
        a1 = a0 + sb2;
        a2 = a1 + sb2;
        a3 = a2 + sb2;
        if (noConj) {
          for (k = 0; k < nc; k += 2) {
            yr = STRIP[k];
            yi = STRIP[k + 1];
            b0r = Av[a0];
            b0i = Av[a0 + 1];
            yr += b0r * x0r - b0i * x0i;
            yi += b0r * x0i + b0i * x0r;
            b1r = Av[a1];
            b1i = Av[a1 + 1];
            yr += b1r * x1r - b1i * x1i;
            yi += b1r * x1i + b1i * x1r;
            b2r = Av[a2];
            b2i = Av[a2 + 1];
            yr += b2r * x2r - b2i * x2i;
            yi += b2r * x2i + b2i * x2r;
            b3r = Av[a3];
            b3i = Av[a3 + 1];
            yr += b3r * x3r - b3i * x3i;
            yi += b3r * x3i + b3i * x3r;
            STRIP[k] = yr;
            STRIP[k + 1] = yi;
            a0 += sb1;
            a1 += sb1;
            a2 += sb1;
            a3 += sb1;
          }
        } else {
          for (k = 0; k < nc; k += 2) {
            yr = STRIP[k];
            yi = STRIP[k + 1];
            b0r = Av[a0];
            b0i = Av[a0 + 1];
            yr += b0r * x0r + b0i * x0i;
            yi += b0r * x0i - b0i * x0r;
            b1r = Av[a1];
            b1i = Av[a1 + 1];
            yr += b1r * x1r + b1i * x1i;
            yi += b1r * x1i - b1i * x1r;
            b2r = Av[a2];
            b2i = Av[a2 + 1];
            yr += b2r * x2r + b2i * x2i;
            yi += b2r * x2i - b2i * x2r;
            b3r = Av[a3];
            b3i = Av[a3 + 1];
            yr += b3r * x3r + b3i * x3i;
            yi += b3r * x3i - b3i * x3r;
            STRIP[k] = yr;
            STRIP[k + 1] = yi;
            a0 += sb1;
            a1 += sb1;
            a2 += sb1;
            a3 += sb1;
          }
        }
        jx += 4 * sx;
      }
      for (; j < lenx; j++) {
        x0r = xv[jx];
        x0i = xv[jx + 1];
        a0 = oA + jc * sb1 + j * sb2;
        if (noConj) {
          for (k = 0; k < nc; k += 2) {
            b0r = Av[a0];
            b0i = Av[a0 + 1];
            STRIP[k] += b0r * x0r - b0i * x0i;
            STRIP[k + 1] += b0r * x0i + b0i * x0r;
            a0 += sb1;
          }
        } else {
          for (k = 0; k < nc; k += 2) {
            b0r = Av[a0];
            b0i = Av[a0 + 1];
            STRIP[k] += b0r * x0r + b0i * x0i;
            STRIP[k + 1] += b0r * x0i - b0i * x0r;
            a0 += sb1;
          }
        }
        jx += sx;
      }
      iy = oY + jc * sy;
      for (k = 0; k < nc; k += 2) {
        yv[iy] += alphaR * STRIP[k] - alphaI * STRIP[k + 1];
        yv[iy + 1] += alphaR * STRIP[k + 1] + alphaI * STRIP[k];
        iy += sy;
      }
    }
  }
  return y;
}
var base_default18 = zgemv;

// ../../../../../blahpack/lib/blas/zgerc/lib/base.js
function zgerc(M5, N, alpha, x, strideX, offsetX, y, strideY, offsetY, A, strideA1, strideA2, offsetA) {
  let m4, n4, ix, jy, jj, aj, ia0, ia1, ia2, ia3, t0r, t0i, t1r, t1i, t2r;
  let t2i, t3r, t3i, x0r, x0i, x1r, x1i, x2r, x2i, x3r, x3i, xr, xi, yr, yi;
  let tr, ti, i, j, k;
  if (M5 <= 0 || N <= 0) {
    return A;
  }
  const alphaRe = real(alpha);
  const alphaIm = imag(alpha);
  if (alphaRe === 0 && alphaIm === 0) {
    return A;
  }
  const Av = reinterpret(A, 0);
  const oA = offsetA * 2;
  const xv = reinterpret(x, 0);
  const yv = reinterpret(y, 0);
  const sx = strideX * 2;
  const sy = strideY * 2;
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  if ((sa1 < 0 ? -sa1 : sa1) <= (sa2 < 0 ? -sa2 : sa2)) {
    n4 = N - N % 4;
    jy = offsetY * 2;
    for (j = 0; j < n4; j += 4) {
      t0r = yv[jy];
      t0i = yv[jy + 1];
      t1r = yv[jy + sy];
      t1i = yv[jy + sy + 1];
      t2r = yv[jy + 2 * sy];
      t2i = yv[jy + 2 * sy + 1];
      t3r = yv[jy + 3 * sy];
      t3i = yv[jy + 3 * sy + 1];
      if ((t0r !== 0 || t0i !== 0) && (t1r !== 0 || t1i !== 0) && (t2r !== 0 || t2i !== 0) && (t3r !== 0 || t3i !== 0)) {
        tr = alphaRe * t0r + alphaIm * t0i;
        ti = alphaIm * t0r - alphaRe * t0i;
        t0r = tr;
        t0i = ti;
        tr = alphaRe * t1r + alphaIm * t1i;
        ti = alphaIm * t1r - alphaRe * t1i;
        t1r = tr;
        t1i = ti;
        tr = alphaRe * t2r + alphaIm * t2i;
        ti = alphaIm * t2r - alphaRe * t2i;
        t2r = tr;
        t2i = ti;
        tr = alphaRe * t3r + alphaIm * t3i;
        ti = alphaIm * t3r - alphaRe * t3i;
        t3r = tr;
        t3i = ti;
        ia0 = oA + j * sa2;
        ia1 = ia0 + sa2;
        ia2 = ia1 + sa2;
        ia3 = ia2 + sa2;
        ix = offsetX * 2;
        for (i = 0; i < M5; i++) {
          xr = xv[ix];
          xi = xv[ix + 1];
          Av[ia0] += xr * t0r - xi * t0i;
          Av[ia0 + 1] += xr * t0i + xi * t0r;
          Av[ia1] += xr * t1r - xi * t1i;
          Av[ia1 + 1] += xr * t1i + xi * t1r;
          Av[ia2] += xr * t2r - xi * t2i;
          Av[ia2 + 1] += xr * t2i + xi * t2r;
          Av[ia3] += xr * t3r - xi * t3i;
          Av[ia3 + 1] += xr * t3i + xi * t3r;
          ix += sx;
          ia0 += sa1;
          ia1 += sa1;
          ia2 += sa1;
          ia3 += sa1;
        }
      } else {
        jj = jy;
        aj = oA + j * sa2;
        for (k = 0; k < 4; k++) {
          yr = yv[jj];
          yi = yv[jj + 1];
          if (yr !== 0 || yi !== 0) {
            tr = alphaRe * yr + alphaIm * yi;
            ti = alphaIm * yr - alphaRe * yi;
            ia0 = aj;
            ix = offsetX * 2;
            for (i = 0; i < M5; i++) {
              xr = xv[ix];
              xi = xv[ix + 1];
              Av[ia0] += xr * tr - xi * ti;
              Av[ia0 + 1] += xr * ti + xi * tr;
              ix += sx;
              ia0 += sa1;
            }
          }
          jj += sy;
          aj += sa2;
        }
      }
      jy += 4 * sy;
    }
    for (; j < N; j++) {
      yr = yv[jy];
      yi = yv[jy + 1];
      if (yr !== 0 || yi !== 0) {
        tr = alphaRe * yr + alphaIm * yi;
        ti = alphaIm * yr - alphaRe * yi;
        ia0 = oA + j * sa2;
        ix = offsetX * 2;
        for (i = 0; i < M5; i++) {
          xr = xv[ix];
          xi = xv[ix + 1];
          Av[ia0] += xr * tr - xi * ti;
          Av[ia0 + 1] += xr * ti + xi * tr;
          ix += sx;
          ia0 += sa1;
        }
      }
      jy += sy;
    }
  } else {
    m4 = M5 - M5 % 4;
    ix = offsetX * 2;
    for (i = 0; i < m4; i += 4) {
      x0r = xv[ix];
      x0i = xv[ix + 1];
      x1r = xv[ix + sx];
      x1i = xv[ix + sx + 1];
      x2r = xv[ix + 2 * sx];
      x2i = xv[ix + 2 * sx + 1];
      x3r = xv[ix + 3 * sx];
      x3i = xv[ix + 3 * sx + 1];
      ia0 = oA + i * sa1;
      ia1 = ia0 + sa1;
      ia2 = ia1 + sa1;
      ia3 = ia2 + sa1;
      jy = offsetY * 2;
      for (j = 0; j < N; j++) {
        yr = yv[jy];
        yi = yv[jy + 1];
        if (yr !== 0 || yi !== 0) {
          tr = alphaRe * yr + alphaIm * yi;
          ti = alphaIm * yr - alphaRe * yi;
          Av[ia0] += x0r * tr - x0i * ti;
          Av[ia0 + 1] += x0r * ti + x0i * tr;
          Av[ia1] += x1r * tr - x1i * ti;
          Av[ia1 + 1] += x1r * ti + x1i * tr;
          Av[ia2] += x2r * tr - x2i * ti;
          Av[ia2 + 1] += x2r * ti + x2i * tr;
          Av[ia3] += x3r * tr - x3i * ti;
          Av[ia3 + 1] += x3r * ti + x3i * tr;
        }
        ia0 += sa2;
        ia1 += sa2;
        ia2 += sa2;
        ia3 += sa2;
        jy += sy;
      }
      ix += 4 * sx;
    }
    for (; i < M5; i++) {
      x0r = xv[ix];
      x0i = xv[ix + 1];
      ia0 = oA + i * sa1;
      jy = offsetY * 2;
      for (j = 0; j < N; j++) {
        yr = yv[jy];
        yi = yv[jy + 1];
        if (yr !== 0 || yi !== 0) {
          tr = alphaRe * yr + alphaIm * yi;
          ti = alphaIm * yr - alphaRe * yi;
          Av[ia0] += x0r * tr - x0i * ti;
          Av[ia0 + 1] += x0r * ti + x0i * tr;
        }
        ia0 += sa2;
        jy += sy;
      }
      ix += sx;
    }
  }
  return A;
}
var base_default19 = zgerc;

// ../../../../../blahpack/lib/blas/zaxpy/lib/base.js
function zaxpy(N, alpha, x, strideX, offsetX, y, strideY, offsetY) {
  let ix, iy, xr, xi, i;
  if (N <= 0) {
    return y;
  }
  const zaR = real(alpha);
  const zaI = imag(alpha);
  if (zaR === 0 && zaI === 0) {
    return y;
  }
  const xv = reinterpret(x, 0);
  const yv = reinterpret(y, 0);
  const sx = strideX * 2;
  const sy = strideY * 2;
  ix = offsetX * 2;
  iy = offsetY * 2;
  for (i = 0; i < N; i++) {
    xr = xv[ix];
    xi = xv[ix + 1];
    yv[iy] += zaR * xr - zaI * xi;
    yv[iy + 1] += zaR * xi + zaI * xr;
    ix += sx;
    iy += sy;
  }
  return y;
}
var base_default20 = zaxpy;

// ../../../../../blahpack/lib/lapack/ilazlr/lib/base.js
function ilazlr(M5, N, A, strideA1, strideA2, offsetA) {
  let result, re, im, i, j;
  if (M5 === 0 || N === 0) {
    return -1;
  }
  const Av = reinterpret(A, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const oA = offsetA * 2;
  re = Av[oA + (M5 - 1) * sa1 + 0 * sa2];
  im = Av[oA + (M5 - 1) * sa1 + 0 * sa2 + 1];
  if (re !== 0 || im !== 0) {
    return M5 - 1;
  }
  re = Av[oA + (M5 - 1) * sa1 + (N - 1) * sa2];
  im = Av[oA + (M5 - 1) * sa1 + (N - 1) * sa2 + 1];
  if (re !== 0 || im !== 0) {
    return M5 - 1;
  }
  result = -1;
  for (j = 0; j < N; j++) {
    i = M5 - 1;
    while (i >= 0) {
      re = Av[oA + i * sa1 + j * sa2];
      im = Av[oA + i * sa1 + j * sa2 + 1];
      if (re !== 0 || im !== 0) {
        break;
      }
      i -= 1;
    }
    if (i > result) {
      result = i;
    }
  }
  return result;
}
var base_default21 = ilazlr;

// ../../../../../blahpack/lib/lapack/ilazlc/lib/base.js
function ilazlc(M5, N, A, strideA1, strideA2, offsetA) {
  let re, im, i, j;
  if (N === 0) {
    return -1;
  }
  const Av = reinterpret(A, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const oA = offsetA * 2;
  re = Av[oA + 0 * sa1 + (N - 1) * sa2];
  im = Av[oA + 0 * sa1 + (N - 1) * sa2 + 1];
  if (re !== 0 || im !== 0) {
    return N - 1;
  }
  re = Av[oA + (M5 - 1) * sa1 + (N - 1) * sa2];
  im = Av[oA + (M5 - 1) * sa1 + (N - 1) * sa2 + 1];
  if (re !== 0 || im !== 0) {
    return N - 1;
  }
  for (j = N - 1; j >= 0; j--) {
    for (i = 0; i < M5; i++) {
      re = Av[oA + i * sa1 + j * sa2];
      im = Av[oA + i * sa1 + j * sa2 + 1];
      if (re !== 0 || im !== 0) {
        return j;
      }
    }
  }
  return -1;
}
var base_default22 = ilazlc;

// ../../../../../blahpack/lib/lapack/zlarf1f/lib/base.js
var ONE2 = new import_lib2.default(1, 0);
var ZERO2 = new import_lib2.default(0, 0);
function zlarf1f(side, M5, N, v, strideV, offsetV, tau, offsetTau, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork) {
  let lastv, lastc, wR, wI, cR, cI, vv, sv, ix, iw, ic, i;
  const tauv = reinterpret(tau, 0);
  const oT = offsetTau * 2;
  const tauR = tauv[oT];
  const tauI = tauv[oT + 1];
  if (M5 === 0 || N === 0) {
    return C;
  }
  const applyLeft = side === "left";
  lastv = 1;
  lastc = 0;
  if (tauR !== 0 || tauI !== 0) {
    if (applyLeft) {
      lastv = M5;
    } else {
      lastv = N;
    }
    vv = reinterpret(v, 0);
    sv = strideV * 2;
    ix = offsetV * 2 + (lastv - 1) * sv;
    while (lastv > 1 && vv[ix] === 0 && vv[ix + 1] === 0) {
      lastv -= 1;
      ix -= sv;
    }
    if (applyLeft) {
      lastc = base_default22(lastv, N, C, strideC1, strideC2, offsetC) + 1;
    } else {
      lastc = base_default21(M5, lastv, C, strideC1, strideC2, offsetC) + 1;
    }
  }
  if (lastc === 0) {
    return C;
  }
  const negTau = new import_lib2.default(-tauR, -tauI);
  if (applyLeft) {
    if (lastv === 1) {
      base_default13(lastc, new import_lib2.default(1 - tauR, 0 - tauI), C, strideC2, offsetC);
      return C;
    }
    base_default18("conjugate-transpose", lastv - 1, lastc, ONE2, C, strideC1, strideC2, offsetC + strideC1, v, strideV, offsetV + strideV, ZERO2, WORK, strideWork, offsetWork);
    const Cv = reinterpret(C, 0);
    const Wv = reinterpret(WORK, 0);
    const sc2 = strideC2 * 2;
    const sw = strideWork * 2;
    ic = offsetC * 2;
    iw = offsetWork * 2;
    for (i = 0; i < lastc; i++) {
      Wv[iw] += Cv[ic];
      Wv[iw + 1] -= Cv[ic + 1];
      ic += sc2;
      iw += sw;
    }
    ic = offsetC * 2;
    iw = offsetWork * 2;
    for (i = 0; i < lastc; i++) {
      wR = Wv[iw];
      wI = -Wv[iw + 1];
      cR = Cv[ic];
      cI = Cv[ic + 1];
      Cv[ic] = cR - (tauR * wR - tauI * wI);
      Cv[ic + 1] = cI - (tauR * wI + tauI * wR);
      ic += sc2;
      iw += sw;
    }
    base_default19(lastv - 1, lastc, negTau, v, strideV, offsetV + strideV, WORK, strideWork, offsetWork, C, strideC1, strideC2, offsetC + strideC1);
    return C;
  }
  if (lastv === 1) {
    base_default13(lastc, new import_lib2.default(1 - tauR, 0 - tauI), C, strideC1, offsetC);
    return C;
  }
  base_default18("no-transpose", lastc, lastv - 1, ONE2, C, strideC1, strideC2, offsetC + strideC2, v, strideV, offsetV + strideV, ZERO2, WORK, strideWork, offsetWork);
  base_default20(lastc, ONE2, C, strideC1, offsetC, WORK, strideWork, offsetWork);
  base_default20(lastc, negTau, WORK, strideWork, offsetWork, C, strideC1, offsetC);
  base_default19(lastc, lastv - 1, negTau, WORK, strideWork, offsetWork, v, strideV, offsetV + strideV, C, strideC1, strideC2, offsetC + strideC2);
  return C;
}
var base_default23 = zlarf1f;

// ../../../../../blahpack/lib/lapack/zgeqr2/lib/base.js
function zgeqr2(M5, N, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork) {
  let i;
  const tau_f64 = reinterpret(TAU, 0);
  const oT = offsetTAU * 2;
  const K = Math.min(M5, N);
  const conj_tau = new import_lib3.default(1);
  const conj_f64 = reinterpret(conj_tau, 0);
  for (i = 0; i < K; i++) {
    base_default17(M5 - i, A, offsetA + i * strideA1 + i * strideA2, A, strideA1, offsetA + Math.min(i + 1, M5 - 1) * strideA1 + i * strideA2, TAU, offsetTAU + i * strideTAU);
    if (i < N - 1) {
      conj_f64[0] = tau_f64[oT + i * strideTAU * 2];
      conj_f64[1] = -tau_f64[oT + i * strideTAU * 2 + 1];
      base_default23("left", M5 - i, N - i - 1, A, strideA1, offsetA + i * strideA1 + i * strideA2, conj_tau, 0, A, strideA1, strideA2, offsetA + i * strideA1 + (i + 1) * strideA2, WORK, strideWork, offsetWork);
    }
  }
  return 0;
}
var base_default24 = zgeqr2;

// ../../../../../blahpack/lib/lapack/zlarfb/lib/base.js
var import_lib4 = __toESM(require_lib38(), 1);

// ../../../../../blahpack/lib/blas/zcopy/lib/base.js
function zcopy(N, x, strideX, offsetX, y, strideY, offsetY) {
  let ix, iy, i;
  if (N <= 0) {
    return y;
  }
  const xv = reinterpret(x, 0);
  const yv = reinterpret(y, 0);
  ix = offsetX * 2;
  iy = offsetY * 2;
  const sx = strideX * 2;
  const sy = strideY * 2;
  for (i = 0; i < N; i++) {
    yv[iy] = xv[ix];
    yv[iy + 1] = xv[ix + 1];
    ix += sx;
    iy += sy;
  }
  return y;
}
var base_default25 = zcopy;

// ../../../../../blahpack/lib/blas/zgemm/lib/base.js
var KS = 1024;
var PB = new Float64Array(4 * KS);
function axpyForm(M5, N, K, alphaR, alphaI, A, ar, ak, oA, B, bk, bn, oB, csb, betaR, betaI, C, sc1, sc2, oC) {
  let c00R, c00I, c01R, c01I, c10R, c10I, c11R, c11I, a0R, a0I, a1R, a1I;
  let t0R, t0I, t1R, t1I, bR, bI, pa0, pa1, pb0, pb1, pak, pc, pcc, cR, cI;
  let tR, tI, aR, aI, pa, pb, l0, kn, i, j, l, q, h;
  const Av = reinterpret(A, 0);
  const Bv = reinterpret(B, 0);
  const Cv = reinterpret(C, 0);
  const bZero = betaR === 0 && betaI === 0;
  const bOne = betaR === 1 && betaI === 0;
  const mb = M5 - M5 % 2;
  const nb = N - N % 2;
  for (j = 0; j < nb; j += 2) {
    for (l0 = 0; l0 < K; l0 += KS) {
      kn = K - l0 < KS ? K - l0 : KS;
      pb0 = oB + j * bn + l0 * bk;
      pb1 = pb0 + bn;
      for (l = 0, q = 0; l < kn; l++, q += 4) {
        bR = Bv[pb0 + l * bk];
        bI = csb * Bv[pb0 + l * bk + 1];
        PB[q] = alphaR * bR - alphaI * bI;
        PB[q + 1] = alphaR * bI + alphaI * bR;
        bR = Bv[pb1 + l * bk];
        bI = csb * Bv[pb1 + l * bk + 1];
        PB[q + 2] = alphaR * bR - alphaI * bI;
        PB[q + 3] = alphaR * bI + alphaI * bR;
      }
      for (i = 0; i < mb; i += 2) {
        pc = oC + i * sc1 + j * sc2;
        pcc = pc + sc2;
        if (l0 === 0 && bZero) {
          c00R = 0;
          c00I = 0;
          c10R = 0;
          c10I = 0;
          c01R = 0;
          c01I = 0;
          c11R = 0;
          c11I = 0;
        } else {
          c00R = Cv[pc];
          c00I = Cv[pc + 1];
          c10R = Cv[pc + sc1];
          c10I = Cv[pc + sc1 + 1];
          c01R = Cv[pcc];
          c01I = Cv[pcc + 1];
          c11R = Cv[pcc + sc1];
          c11I = Cv[pcc + sc1 + 1];
          if (l0 === 0 && !bOne) {
            cR = c00R;
            c00R = betaR * cR - betaI * c00I;
            c00I = betaR * c00I + betaI * cR;
            cR = c10R;
            c10R = betaR * cR - betaI * c10I;
            c10I = betaR * c10I + betaI * cR;
            cR = c01R;
            c01R = betaR * cR - betaI * c01I;
            c01I = betaR * c01I + betaI * cR;
            cR = c11R;
            c11R = betaR * cR - betaI * c11I;
            c11I = betaR * c11I + betaI * cR;
          }
        }
        pa0 = oA + i * ar + l0 * ak;
        pa1 = pa0 + ar;
        for (l = 0, q = 0; l < kn; l++, q += 4) {
          pak = l * ak;
          a0R = Av[pa0 + pak];
          a0I = Av[pa0 + pak + 1];
          a1R = Av[pa1 + pak];
          a1I = Av[pa1 + pak + 1];
          t0R = PB[q];
          t0I = PB[q + 1];
          t1R = PB[q + 2];
          t1I = PB[q + 3];
          c00R += t0R * a0R - t0I * a0I;
          c00I += t0R * a0I + t0I * a0R;
          c10R += t0R * a1R - t0I * a1I;
          c10I += t0R * a1I + t0I * a1R;
          c01R += t1R * a0R - t1I * a0I;
          c01I += t1R * a0I + t1I * a0R;
          c11R += t1R * a1R - t1I * a1I;
          c11I += t1R * a1I + t1I * a1R;
        }
        Cv[pc] = c00R;
        Cv[pc + 1] = c00I;
        Cv[pc + sc1] = c10R;
        Cv[pc + sc1 + 1] = c10I;
        Cv[pcc] = c01R;
        Cv[pcc + 1] = c01I;
        Cv[pcc + sc1] = c11R;
        Cv[pcc + sc1 + 1] = c11I;
      }
      for (i = mb; i < M5; i++) {
        pa = oA + i * ar + l0 * ak;
        for (h = 0; h < 2; h++) {
          pc = oC + i * sc1 + (j + h) * sc2;
          if (l0 === 0 && bZero) {
            cR = 0;
            cI = 0;
          } else {
            cR = Cv[pc];
            cI = Cv[pc + 1];
            if (l0 === 0 && !bOne) {
              tR = cR;
              cR = betaR * tR - betaI * cI;
              cI = betaR * cI + betaI * tR;
            }
          }
          for (l = 0, q = 2 * h; l < kn; l++, q += 4) {
            aR = Av[pa + l * ak];
            aI = Av[pa + l * ak + 1];
            tR = PB[q];
            tI = PB[q + 1];
            cR += tR * aR - tI * aI;
            cI += tR * aI + tI * aR;
          }
          Cv[pc] = cR;
          Cv[pc + 1] = cI;
        }
      }
    }
  }
  for (j = nb; j < N; j++) {
    pb = oB + j * bn;
    for (i = 0; i < M5; i++) {
      pc = oC + i * sc1 + j * sc2;
      if (bZero) {
        cR = 0;
        cI = 0;
      } else {
        cR = Cv[pc];
        cI = Cv[pc + 1];
        if (!bOne) {
          tR = cR;
          cR = betaR * tR - betaI * cI;
          cI = betaR * cI + betaI * tR;
        }
      }
      pa = oA + i * ar;
      for (l = 0; l < K; l++) {
        bR = Bv[pb + l * bk];
        bI = csb * Bv[pb + l * bk + 1];
        tR = alphaR * bR - alphaI * bI;
        tI = alphaR * bI + alphaI * bR;
        aR = Av[pa + l * ak];
        aI = Av[pa + l * ak + 1];
        cR += tR * aR - tI * aI;
        cI += tR * aI + tI * aR;
      }
      Cv[pc] = cR;
      Cv[pc + 1] = cI;
    }
  }
}
function dotForm(M5, N, K, alphaR, alphaI, A, ar, ak, oA, csa, B, bk, bn, oB, csb, betaR, betaI, C, sc1, sc2, oC) {
  let c00R, c00I, c01R, c01I, c10R, c10I, c11R, c11I, a0R, a0I, a1R, a1I, b0R;
  let b0I, b1R, b1I, pa0, pa1, pb0, pb1, pak, pbk, pc, pcc, sR, sI, cR, cI;
  let tR, tI, aR, aI, bR, bI, pa, pb, i, j, l;
  const Av = reinterpret(A, 0);
  const Bv = reinterpret(B, 0);
  const Cv = reinterpret(C, 0);
  const bZero = betaR === 0 && betaI === 0;
  const mb = M5 - M5 % 2;
  const nb = N - N % 2;
  for (j = 0; j < nb; j += 2) {
    pb0 = oB + j * bn;
    pb1 = pb0 + bn;
    for (i = 0; i < mb; i += 2) {
      c00R = 0;
      c00I = 0;
      c01R = 0;
      c01I = 0;
      c10R = 0;
      c10I = 0;
      c11R = 0;
      c11I = 0;
      pa0 = oA + i * ar;
      pa1 = pa0 + ar;
      for (l = 0; l < K; l++) {
        pak = l * ak;
        pbk = l * bk;
        a0R = Av[pa0 + pak];
        a0I = csa * Av[pa0 + pak + 1];
        a1R = Av[pa1 + pak];
        a1I = csa * Av[pa1 + pak + 1];
        b0R = Bv[pb0 + pbk];
        b0I = csb * Bv[pb0 + pbk + 1];
        b1R = Bv[pb1 + pbk];
        b1I = csb * Bv[pb1 + pbk + 1];
        c00R += a0R * b0R - a0I * b0I;
        c00I += a0R * b0I + a0I * b0R;
        c10R += a1R * b0R - a1I * b0I;
        c10I += a1R * b0I + a1I * b0R;
        c01R += a0R * b1R - a0I * b1I;
        c01I += a0R * b1I + a0I * b1R;
        c11R += a1R * b1R - a1I * b1I;
        c11I += a1R * b1I + a1I * b1R;
      }
      pc = oC + i * sc1 + j * sc2;
      if (bZero) {
        pcc = pc;
        Cv[pcc] = alphaR * c00R - alphaI * c00I;
        Cv[pcc + 1] = alphaR * c00I + alphaI * c00R;
        Cv[pcc + sc1] = alphaR * c10R - alphaI * c10I;
        Cv[pcc + sc1 + 1] = alphaR * c10I + alphaI * c10R;
        pcc = pc + sc2;
        Cv[pcc] = alphaR * c01R - alphaI * c01I;
        Cv[pcc + 1] = alphaR * c01I + alphaI * c01R;
        Cv[pcc + sc1] = alphaR * c11R - alphaI * c11I;
        Cv[pcc + sc1 + 1] = alphaR * c11I + alphaI * c11R;
      } else {
        pcc = pc;
        sR = c00R;
        sI = c00I;
        cR = Cv[pcc];
        cI = Cv[pcc + 1];
        Cv[pcc] = alphaR * sR - alphaI * sI + (betaR * cR - betaI * cI);
        Cv[pcc + 1] = alphaR * sI + alphaI * sR + (betaR * cI + betaI * cR);
        sR = c10R;
        sI = c10I;
        cR = Cv[pcc + sc1];
        cI = Cv[pcc + sc1 + 1];
        Cv[pcc + sc1] = alphaR * sR - alphaI * sI + (betaR * cR - betaI * cI);
        Cv[pcc + sc1 + 1] = alphaR * sI + alphaI * sR + (betaR * cI + betaI * cR);
        pcc = pc + sc2;
        sR = c01R;
        sI = c01I;
        cR = Cv[pcc];
        cI = Cv[pcc + 1];
        Cv[pcc] = alphaR * sR - alphaI * sI + (betaR * cR - betaI * cI);
        Cv[pcc + 1] = alphaR * sI + alphaI * sR + (betaR * cI + betaI * cR);
        sR = c11R;
        sI = c11I;
        cR = Cv[pcc + sc1];
        cI = Cv[pcc + sc1 + 1];
        Cv[pcc + sc1] = alphaR * sR - alphaI * sI + (betaR * cR - betaI * cI);
        Cv[pcc + sc1 + 1] = alphaR * sI + alphaI * sR + (betaR * cI + betaI * cR);
      }
    }
  }
  for (j = 0; j < N; j++) {
    pb = oB + j * bn;
    for (i = j < nb ? mb : 0; i < M5; i++) {
      tR = 0;
      tI = 0;
      pa = oA + i * ar;
      for (l = 0; l < K; l++) {
        aR = Av[pa + l * ak];
        aI = csa * Av[pa + l * ak + 1];
        bR = Bv[pb + l * bk];
        bI = csb * Bv[pb + l * bk + 1];
        tR += aR * bR - aI * bI;
        tI += aR * bI + aI * bR;
      }
      pc = oC + i * sc1 + j * sc2;
      if (bZero) {
        Cv[pc] = alphaR * tR - alphaI * tI;
        Cv[pc + 1] = alphaR * tI + alphaI * tR;
      } else {
        cR = Cv[pc];
        cI = Cv[pc + 1];
        Cv[pc] = alphaR * tR - alphaI * tI + (betaR * cR - betaI * cI);
        Cv[pc + 1] = alphaR * tI + alphaI * tR + (betaR * cI + betaI * cR);
      }
    }
  }
}
function zgemm(transa, transb, M5, N, K, alpha, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB, beta, C, strideC1, strideC2, offsetC) {
  let pc, cR, cI, i, j;
  if (M5 === 0 || N === 0) {
    return C;
  }
  const alphaR = real(alpha);
  const alphaI = imag(alpha);
  const betaR = real(beta);
  const betaI = imag(beta);
  if ((alphaR === 0 && alphaI === 0 || K === 0) && betaR === 1 && betaI === 0) {
    return C;
  }
  const nota = transa === "no-transpose";
  const notb = transb === "no-transpose";
  const csa = transa === "conjugate-transpose" ? -1 : 1;
  const csb = transb === "conjugate-transpose" ? -1 : 1;
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const sb1 = strideB1 * 2;
  const sb2 = strideB2 * 2;
  const sc1 = strideC1 * 2;
  const sc2 = strideC2 * 2;
  const oC = offsetC * 2;
  const ar = nota ? sa1 : sa2;
  const ak = nota ? sa2 : sa1;
  const bk = notb ? sb1 : sb2;
  const bn = notb ? sb2 : sb1;
  if (alphaR === 0 && alphaI === 0 || nota && K === 0) {
    const Cv = reinterpret(C, 0);
    for (j = 0; j < N; j++) {
      pc = oC + j * sc2;
      if (betaR === 0 && betaI === 0) {
        for (i = 0; i < M5; i++) {
          Cv[pc] = 0;
          Cv[pc + 1] = 0;
          pc += sc1;
        }
      } else {
        for (i = 0; i < M5; i++) {
          cR = Cv[pc];
          cI = Cv[pc + 1];
          Cv[pc] = betaR * cR - betaI * cI;
          Cv[pc + 1] = betaR * cI + betaI * cR;
          pc += sc1;
        }
      }
    }
    return C;
  }
  if (nota) {
    axpyForm(M5, N, K, alphaR, alphaI, A, ar, ak, offsetA * 2, B, bk, bn, offsetB * 2, csb, betaR, betaI, C, sc1, sc2, oC);
  } else {
    dotForm(M5, N, K, alphaR, alphaI, A, ar, ak, offsetA * 2, csa, B, bk, bn, offsetB * 2, csb, betaR, betaI, C, sc1, sc2, oC);
  }
  return C;
}
var base_default26 = zgemm;

// ../../../../../blahpack/lib/blas/ztrmm/lib/base.js
var KC = 256;
var JC = 64;
var PACK = new Float64Array(4 * KC);
var PART = new Float64Array(4 * JC);
var EX = new Float64Array(2);
function referenceOrder(side, uplo, transa, diag, M5, N, alpha, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB) {
  const noconj = transa === "transpose";
  const nounit = diag === "non-unit";
  const upper = uplo === "upper";
  const alphaR = real(alpha);
  const alphaI = imag(alpha);
  const Av = reinterpret(A, 0);
  const Bv = reinterpret(B, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const sb1 = strideB1 * 2;
  const sb2 = strideB2 * 2;
  const oA = offsetA * 2;
  const oB = offsetB * 2;
  let tempR;
  let tempI;
  let ia;
  let ib;
  let jb;
  let kb;
  let ar;
  let ai;
  let br;
  let bi;
  let tr;
  let ti;
  let i;
  let j;
  let k;
  if (side === "left") {
    if (transa === "no-transpose") {
      if (upper) {
        for (j = 0; j < N; j++) {
          for (k = 0; k < M5; k++) {
            kb = oB + k * sb1 + j * sb2;
            br = Bv[kb];
            bi = Bv[kb + 1];
            if (br !== 0 || bi !== 0) {
              tempR = alphaR * br - alphaI * bi;
              tempI = alphaR * bi + alphaI * br;
              for (i = 0; i < k; i++) {
                ib = oB + i * sb1 + j * sb2;
                ia = oA + i * sa1 + k * sa2;
                ar = Av[ia];
                ai = Av[ia + 1];
                Bv[ib] += tempR * ar - tempI * ai;
                Bv[ib + 1] += tempR * ai + tempI * ar;
              }
              if (nounit) {
                ia = oA + k * sa1 + k * sa2;
                ar = Av[ia];
                ai = Av[ia + 1];
                Bv[kb] = tempR * ar - tempI * ai;
                Bv[kb + 1] = tempR * ai + tempI * ar;
              } else {
                Bv[kb] = tempR;
                Bv[kb + 1] = tempI;
              }
            }
          }
        }
      } else {
        for (j = 0; j < N; j++) {
          for (k = M5 - 1; k >= 0; k--) {
            kb = oB + k * sb1 + j * sb2;
            br = Bv[kb];
            bi = Bv[kb + 1];
            if (br !== 0 || bi !== 0) {
              tempR = alphaR * br - alphaI * bi;
              tempI = alphaR * bi + alphaI * br;
              Bv[kb] = tempR;
              Bv[kb + 1] = tempI;
              if (nounit) {
                ia = oA + k * sa1 + k * sa2;
                ar = Av[ia];
                ai = Av[ia + 1];
                Bv[kb] = tempR * ar - tempI * ai;
                Bv[kb + 1] = tempR * ai + tempI * ar;
              }
              for (i = k + 1; i < M5; i++) {
                ib = oB + i * sb1 + j * sb2;
                ia = oA + i * sa1 + k * sa2;
                ar = Av[ia];
                ai = Av[ia + 1];
                Bv[ib] += tempR * ar - tempI * ai;
                Bv[ib + 1] += tempR * ai + tempI * ar;
              }
            }
          }
        }
      }
    } else if (upper) {
      for (j = 0; j < N; j++) {
        for (i = M5 - 1; i >= 0; i--) {
          ib = oB + i * sb1 + j * sb2;
          tempR = Bv[ib];
          tempI = Bv[ib + 1];
          if (noconj) {
            if (nounit) {
              ia = oA + i * sa1 + i * sa2;
              ar = Av[ia];
              ai = Av[ia + 1];
              tr = tempR * ar - tempI * ai;
              ti = tempR * ai + tempI * ar;
              tempR = tr;
              tempI = ti;
            }
            for (k = 0; k < i; k++) {
              ia = oA + k * sa1 + i * sa2;
              kb = oB + k * sb1 + j * sb2;
              ar = Av[ia];
              ai = Av[ia + 1];
              tempR += ar * Bv[kb] - ai * Bv[kb + 1];
              tempI += ar * Bv[kb + 1] + ai * Bv[kb];
            }
          } else {
            if (nounit) {
              ia = oA + i * sa1 + i * sa2;
              ar = Av[ia];
              ai = -Av[ia + 1];
              tr = tempR * ar - tempI * ai;
              ti = tempR * ai + tempI * ar;
              tempR = tr;
              tempI = ti;
            }
            for (k = 0; k < i; k++) {
              ia = oA + k * sa1 + i * sa2;
              kb = oB + k * sb1 + j * sb2;
              ar = Av[ia];
              ai = -Av[ia + 1];
              tempR += ar * Bv[kb] - ai * Bv[kb + 1];
              tempI += ar * Bv[kb + 1] + ai * Bv[kb];
            }
          }
          Bv[ib] = alphaR * tempR - alphaI * tempI;
          Bv[ib + 1] = alphaR * tempI + alphaI * tempR;
        }
      }
    } else {
      for (j = 0; j < N; j++) {
        for (i = 0; i < M5; i++) {
          ib = oB + i * sb1 + j * sb2;
          tempR = Bv[ib];
          tempI = Bv[ib + 1];
          if (noconj) {
            if (nounit) {
              ia = oA + i * sa1 + i * sa2;
              ar = Av[ia];
              ai = Av[ia + 1];
              tr = tempR * ar - tempI * ai;
              ti = tempR * ai + tempI * ar;
              tempR = tr;
              tempI = ti;
            }
            for (k = i + 1; k < M5; k++) {
              ia = oA + k * sa1 + i * sa2;
              kb = oB + k * sb1 + j * sb2;
              ar = Av[ia];
              ai = Av[ia + 1];
              tempR += ar * Bv[kb] - ai * Bv[kb + 1];
              tempI += ar * Bv[kb + 1] + ai * Bv[kb];
            }
          } else {
            if (nounit) {
              ia = oA + i * sa1 + i * sa2;
              ar = Av[ia];
              ai = -Av[ia + 1];
              tr = tempR * ar - tempI * ai;
              ti = tempR * ai + tempI * ar;
              tempR = tr;
              tempI = ti;
            }
            for (k = i + 1; k < M5; k++) {
              ia = oA + k * sa1 + i * sa2;
              kb = oB + k * sb1 + j * sb2;
              ar = Av[ia];
              ai = -Av[ia + 1];
              tempR += ar * Bv[kb] - ai * Bv[kb + 1];
              tempI += ar * Bv[kb + 1] + ai * Bv[kb];
            }
          }
          Bv[ib] = alphaR * tempR - alphaI * tempI;
          Bv[ib + 1] = alphaR * tempI + alphaI * tempR;
        }
      }
    }
  } else if (transa === "no-transpose") {
    if (upper) {
      for (j = N - 1; j >= 0; j--) {
        tempR = alphaR;
        tempI = alphaI;
        if (nounit) {
          ia = oA + j * sa1 + j * sa2;
          ar = Av[ia];
          ai = Av[ia + 1];
          tr = tempR * ar - tempI * ai;
          ti = tempR * ai + tempI * ar;
          tempR = tr;
          tempI = ti;
        }
        for (i = 0; i < M5; i++) {
          ib = oB + i * sb1 + j * sb2;
          br = Bv[ib];
          bi = Bv[ib + 1];
          Bv[ib] = tempR * br - tempI * bi;
          Bv[ib + 1] = tempR * bi + tempI * br;
        }
        for (k = 0; k < j; k++) {
          ia = oA + k * sa1 + j * sa2;
          ar = Av[ia];
          ai = Av[ia + 1];
          if (ar !== 0 || ai !== 0) {
            tr = alphaR * ar - alphaI * ai;
            ti = alphaR * ai + alphaI * ar;
            for (i = 0; i < M5; i++) {
              ib = oB + i * sb1 + j * sb2;
              kb = oB + i * sb1 + k * sb2;
              Bv[ib] += tr * Bv[kb] - ti * Bv[kb + 1];
              Bv[ib + 1] += tr * Bv[kb + 1] + ti * Bv[kb];
            }
          }
        }
      }
    } else {
      for (j = 0; j < N; j++) {
        tempR = alphaR;
        tempI = alphaI;
        if (nounit) {
          ia = oA + j * sa1 + j * sa2;
          ar = Av[ia];
          ai = Av[ia + 1];
          tr = tempR * ar - tempI * ai;
          ti = tempR * ai + tempI * ar;
          tempR = tr;
          tempI = ti;
        }
        for (i = 0; i < M5; i++) {
          ib = oB + i * sb1 + j * sb2;
          br = Bv[ib];
          bi = Bv[ib + 1];
          Bv[ib] = tempR * br - tempI * bi;
          Bv[ib + 1] = tempR * bi + tempI * br;
        }
        for (k = j + 1; k < N; k++) {
          ia = oA + k * sa1 + j * sa2;
          ar = Av[ia];
          ai = Av[ia + 1];
          if (ar !== 0 || ai !== 0) {
            tr = alphaR * ar - alphaI * ai;
            ti = alphaR * ai + alphaI * ar;
            for (i = 0; i < M5; i++) {
              ib = oB + i * sb1 + j * sb2;
              kb = oB + i * sb1 + k * sb2;
              Bv[ib] += tr * Bv[kb] - ti * Bv[kb + 1];
              Bv[ib + 1] += tr * Bv[kb + 1] + ti * Bv[kb];
            }
          }
        }
      }
    }
  } else if (upper) {
    for (k = 0; k < N; k++) {
      for (j = 0; j < k; j++) {
        ia = oA + j * sa1 + k * sa2;
        ar = Av[ia];
        ai = Av[ia + 1];
        if (ar !== 0 || ai !== 0) {
          if (!noconj) {
            ai = -ai;
          }
          tr = alphaR * ar - alphaI * ai;
          ti = alphaR * ai + alphaI * ar;
          for (i = 0; i < M5; i++) {
            jb = oB + i * sb1 + j * sb2;
            kb = oB + i * sb1 + k * sb2;
            Bv[jb] += tr * Bv[kb] - ti * Bv[kb + 1];
            Bv[jb + 1] += tr * Bv[kb + 1] + ti * Bv[kb];
          }
        }
      }
      tempR = alphaR;
      tempI = alphaI;
      if (nounit) {
        ia = oA + k * sa1 + k * sa2;
        ar = Av[ia];
        ai = Av[ia + 1];
        if (!noconj) {
          ai = -ai;
        }
        tr = tempR * ar - tempI * ai;
        ti = tempR * ai + tempI * ar;
        tempR = tr;
        tempI = ti;
      }
      if (tempR !== 1 || tempI !== 0) {
        for (i = 0; i < M5; i++) {
          kb = oB + i * sb1 + k * sb2;
          br = Bv[kb];
          bi = Bv[kb + 1];
          Bv[kb] = tempR * br - tempI * bi;
          Bv[kb + 1] = tempR * bi + tempI * br;
        }
      }
    }
  } else {
    for (k = N - 1; k >= 0; k--) {
      for (j = k + 1; j < N; j++) {
        ia = oA + j * sa1 + k * sa2;
        ar = Av[ia];
        ai = Av[ia + 1];
        if (ar !== 0 || ai !== 0) {
          if (!noconj) {
            ai = -ai;
          }
          tr = alphaR * ar - alphaI * ai;
          ti = alphaR * ai + alphaI * ar;
          for (i = 0; i < M5; i++) {
            jb = oB + i * sb1 + j * sb2;
            kb = oB + i * sb1 + k * sb2;
            Bv[jb] += tr * Bv[kb] - ti * Bv[kb + 1];
            Bv[jb + 1] += tr * Bv[kb + 1] + ti * Bv[kb];
          }
        }
      }
      tempR = alphaR;
      tempI = alphaI;
      if (nounit) {
        ia = oA + k * sa1 + k * sa2;
        ar = Av[ia];
        ai = Av[ia + 1];
        if (!noconj) {
          ai = -ai;
        }
        tr = tempR * ar - tempI * ai;
        ti = tempR * ai + tempI * ar;
        tempR = tr;
        tempI = ti;
      }
      if (tempR !== 1 || tempI !== 0) {
        for (i = 0; i < M5; i++) {
          kb = oB + i * sb1 + k * sb2;
          br = Bv[kb];
          bi = Bv[kb + 1];
          Bv[kb] = tempR * br - tempI * bi;
          Bv[kb + 1] = tempR * bi + tempI * br;
        }
      }
    }
  }
}
function scanTriangle(nr, nounit, zeros, Av, ea1, ea2, oa) {
  const d = nounit ? 1 : 0;
  let s0 = 0;
  let s1 = 0;
  let r0 = 0;
  let ar;
  let ai;
  let n0;
  let pa;
  let st;
  let i;
  let k;
  const bycol = Math.abs(ea1) <= Math.abs(ea2);
  st = bycol ? ea1 : ea2;
  for (k = 0; k < nr; k++) {
    if (bycol) {
      pa = oa + k * ea2;
      n0 = k + d;
    } else {
      pa = oa + k * ea1 + (k + 1 - d) * ea2;
      n0 = nr - k - 1 + d;
    }
    if (zeros) {
      for (i = 0; i < n0; i++) {
        ar = Av[pa];
        ai = Av[pa + 1];
        s0 += ar;
        s1 += ai;
        r0 += 1 / (Math.abs(ar) + Math.abs(ai));
        pa += st;
      }
    } else {
      for (i = 0; i < n0; i++) {
        s0 += Av[pa];
        s1 += Av[pa + 1];
        pa += st;
      }
    }
  }
  s0 += s1;
  if (s0 - s0 !== 0) {
    return 2;
  }
  return r0 - r0 === 0 ? 0 : 1;
}
function hasNonFinite(M5, N, Xv, sx1, sx2, ox) {
  let s0 = 0;
  let s1 = 0;
  let n0;
  let n1;
  let s;
  let t;
  let p;
  let i;
  let j;
  if (Math.abs(sx1) <= Math.abs(sx2)) {
    n0 = M5;
    n1 = N;
    s = sx1;
    t = sx2;
  } else {
    n0 = N;
    n1 = M5;
    s = sx2;
    t = sx1;
  }
  for (j = 0; j < n1; j++) {
    p = ox + j * t;
    for (i = 0; i < n0; i++) {
      s0 += Xv[p] * 0;
      s1 += Xv[p + 1] * 0;
      p += s;
    }
  }
  return s0 + s1 !== 0;
}
function skipsScaling(N, nounit, alphaR, alphaI, cs, Av, sd, oa) {
  let pa;
  let ar;
  let ai;
  let k;
  if (!nounit) {
    return alphaR === 1 && alphaI === 0;
  }
  pa = oa;
  for (k = 0; k < N; k++) {
    ar = Av[pa];
    ai = cs * Av[pa + 1];
    if (alphaR * ar - alphaI * ai === 1 && alphaR * ai + alphaI * ar === 0) {
      return true;
    }
    pa += sd;
  }
  return false;
}
function leftColumn(upper, nounit, M5, i0, alphaR, alphaI, Av, sa1, sa2, oA, Bv, sb1, ob) {
  let tempR;
  let tempI;
  let ia;
  let ib;
  let kb;
  let ar;
  let ai;
  let br;
  let bi;
  let s;
  let i;
  let k;
  for (s = 0; s < M5; s++) {
    k = upper ? s : M5 - 1 - s;
    kb = ob + k * sb1;
    br = Bv[kb];
    bi = Bv[kb + 1];
    if (br === 0 && bi === 0) {
      continue;
    }
    if (k < i0) {
      tempR = br;
      tempI = bi;
    } else {
      tempR = alphaR * br - alphaI * bi;
      tempI = alphaR * bi + alphaI * br;
    }
    if (nounit) {
      ia = oA + k * (sa1 + sa2);
      ar = Av[ia];
      ai = Av[ia + 1];
      Bv[kb] = tempR * ar - tempI * ai;
      Bv[kb + 1] = tempR * ai + tempI * ar;
    } else {
      Bv[kb] = tempR;
      Bv[kb + 1] = tempI;
    }
    if (upper) {
      for (i = 0; i < k; i++) {
        ib = ob + i * sb1;
        ia = oA + i * sa1 + k * sa2;
        ar = Av[ia];
        ai = Av[ia + 1];
        Bv[ib] += tempR * ar - tempI * ai;
        Bv[ib + 1] += tempR * ai + tempI * ar;
      }
    } else {
      for (i = k + 1; i < M5; i++) {
        ib = ob + i * sb1;
        ia = oA + i * sa1 + k * sa2;
        ar = Av[ia];
        ai = Av[ia + 1];
        Bv[ib] += tempR * ar - tempI * ai;
        Bv[ib + 1] += tempR * ai + tempI * ar;
      }
    }
  }
}
function exactElem(i, j, nr, eup, desc, nounit, right, notrans, alphaR, alphaI, Av, ea1, ea2, oA, cs, Bv, eb1, eb2, oB) {
  let pa;
  let pb;
  let ar;
  let ai;
  let br;
  let bi;
  let dr;
  let di;
  let tr;
  let ti;
  let sa;
  let sb;
  let l0;
  let l1;
  let l;
  pa = oA + i * (ea1 + ea2);
  pb = oB + i * eb1 + j * eb2;
  br = Bv[pb];
  bi = Bv[pb + 1];
  dr = alphaR;
  di = alphaI;
  if (nounit) {
    ar = Av[pa];
    ai = cs * Av[pa + 1];
    dr = ar;
    di = ai;
    if (right) {
      dr = alphaR * ar - alphaI * ai;
      di = alphaR * ai + alphaI * ar;
    }
  }
  tr = br;
  ti = bi;
  if (right) {
    if (notrans || dr !== 1 || di !== 0) {
      tr = dr * br - di * bi;
      ti = dr * bi + di * br;
    }
  } else if (nounit && (br !== 0 || bi !== 0)) {
    tr = dr * br - di * bi;
    ti = dr * bi + di * br;
  }
  l0 = 0;
  l1 = i;
  sa = ea2;
  sb = eb1;
  if (eup) {
    l0 = i + 1;
    l1 = nr - i - 1;
  } else if (desc) {
    l0 = i - 1;
    sa = -ea2;
    sb = -eb1;
  }
  pa = oA + i * ea1 + l0 * ea2;
  pb = oB + l0 * eb1 + j * eb2;
  for (l = 0; l < l1; l++) {
    ar = Av[pa];
    ai = cs * Av[pa + 1];
    br = Bv[pb];
    bi = Bv[pb + 1];
    pa += sa;
    pb += sb;
    if (right) {
      if (ar === 0 && ai === 0) {
        continue;
      }
      dr = alphaR * ar - alphaI * ai;
      ai = alphaR * ai + alphaI * ar;
      ar = dr;
    } else if (br === 0 && bi === 0) {
      continue;
    }
    tr += ar * br - ai * bi;
    ti += ar * bi + ai * br;
  }
  EX[0] = tr;
  EX[1] = ti;
}
function singleRow(i, nr, nc, eup, desc, nounit, right, notrans, zs, alphaR, alphaI, Av, ea1, ea2, oA, cs, Bv, eb1, eb2, oB) {
  let d0r;
  let d0i;
  let pa0;
  let pb0;
  let pl;
  let sa;
  let sb;
  let nl;
  let pa;
  let pb;
  let ar;
  let ai;
  let br;
  let bi;
  let er;
  let ei;
  let dm;
  let tr;
  let ti;
  let j;
  let l;
  pa = oA + i * (ea1 + ea2);
  d0r = 1;
  d0i = 0;
  if (nounit) {
    ar = Av[pa];
    ai = cs * Av[pa + 1];
    if (right) {
      d0r = alphaR * ar - alphaI * ai;
      d0i = alphaR * ai + alphaI * ar;
    } else {
      d0r = ar;
      d0i = ai;
    }
  } else if (right) {
    d0r = alphaR;
    d0i = alphaI;
  }
  dm = (nounit || right) && !(right && !notrans && d0r === 1 && d0i === 0);
  nl = eup ? 0 : i;
  if (desc) {
    pa0 = pa - ea2;
    pb0 = oB + (i - 1) * eb1;
    sa = -ea2;
    sb = -eb1;
  } else {
    pa0 = oA + i * ea1;
    pb0 = oB;
    sa = ea2;
    sb = eb1;
  }
  for (j = 0; j < nc; j++) {
    pb = oB + i * eb1 + j * eb2;
    br = Bv[pb];
    bi = Bv[pb + 1];
    if (dm) {
      tr = d0r * br - d0i * bi;
      ti = d0r * bi + d0i * br;
    } else {
      tr = br;
      ti = bi;
    }
    pa = pa0;
    pl = pb0 + j * eb2;
    for (l = 0; l < nl; l++) {
      ar = Av[pa];
      ai = cs * Av[pa + 1];
      if (right) {
        er = alphaR * ar - alphaI * ai;
        ai = alphaR * ai + alphaI * ar;
        ar = er;
      }
      er = Bv[pl];
      ei = Bv[pl + 1];
      tr += ar * er - ai * ei;
      ti += ar * ei + ai * er;
      pa += sa;
      pl += sb;
    }
    if (zs && (tr === 0 || ti === 0)) {
      exactElem(i, j, nr, eup, desc, nounit, right, notrans, alphaR, alphaI, Av, ea1, ea2, oA, cs, Bv, eb1, eb2, oB);
      tr = EX[0];
      ti = EX[1];
    }
    if (!right && !notrans) {
      Bv[pb] = alphaR * tr - alphaI * ti;
      Bv[pb + 1] = alphaR * ti + alphaI * tr;
    } else {
      Bv[pb] = tr;
      Bv[pb + 1] = ti;
    }
  }
}
function ztrmm(side, uplo, transa, diag, M5, N, alpha, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB) {
  let c00r, c00i, c01r, c01i, c10r, c10i, c11r, c11i;
  let b00r, b00i, b01r, b01i, b10r, b10i, b11r, b11i;
  let t01r, t01i, d0r, d0i, d1r, d1i, a0r, a0i, a1r, a1i, e0r, e0i, e1r, e1i;
  let eup, ea1, ea2, eb1, eb2, nr, nc, pd, pa, pa0, pa1, pb, pb0, pb1;
  let pw, ar, ai, br, bi, tr, i0, i, j, l, t;
  let nl, qa, lb, sa, sb, X, dq, sq, xcs, kc, nch, jw, jb, je, ch, ln, pac, pbc, pbn, q, q0, two, m0, m1, zs;
  if (M5 === 0 || N === 0) {
    return B;
  }
  const alphaR = real(alpha);
  const alphaI = imag(alpha);
  const Av = reinterpret(A, 0);
  const oA = offsetA * 2;
  const Bv = reinterpret(B, 0);
  const oB = offsetB * 2;
  if (alphaR === 0 && alphaI === 0) {
    for (j = 0; j < N; j++) {
      pb = oB + j * strideB2 * 2;
      for (i = 0; i < M5; i++) {
        Bv[pb] = 0;
        Bv[pb + 1] = 0;
        pb += strideB1 * 2;
      }
    }
    return B;
  }
  const nounit = diag === "non-unit";
  eup = uplo === "upper";
  const conjSign = transa === "conjugate-transpose" ? -1 : 1;
  if (side === "left") {
    nr = M5;
    nc = N;
    ea1 = strideA1 * 2;
    ea2 = strideA2 * 2;
    eb1 = strideB1 * 2;
    eb2 = strideB2 * 2;
  } else {
    nr = N;
    nc = M5;
    ea1 = strideA2 * 2;
    ea2 = strideA1 * 2;
    eb1 = strideB2 * 2;
    eb2 = strideB1 * 2;
    eup = !eup;
  }
  if (transa !== "no-transpose") {
    tr = ea1;
    ea1 = ea2;
    ea2 = tr;
    eup = !eup;
  }
  if (eup) {
    l = scanTriangle(nr, nounit, side !== "left", Av, ea1, ea2, oA);
  } else {
    l = scanTriangle(nr, nounit, side !== "left", Av, ea2, ea1, oA);
  }
  zs = l === 1 && side !== "left";
  if (l !== 2 && side !== "left" && (l === 1 || transa !== "no-transpose" && skipsScaling(N, nounit, alphaR, alphaI, conjSign, Av, (strideA1 + strideA2) * 2, oA))) {
    l = hasNonFinite(M5, N, Bv, strideB1 * 2, strideB2 * 2, oB) ? 2 : 0;
  }
  if (alphaR - alphaR !== 0 || alphaI - alphaI !== 0 || l === 2) {
    referenceOrder(side, uplo, transa, diag, M5, N, alpha, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB);
    return B;
  }
  const left = side === "left";
  const right = !left;
  const f2 = left && transa !== "no-transpose";
  const desc = left === (transa === "no-transpose");
  const cornerFirst = eup || desc;
  const notrans = transa === "no-transpose";
  const dmul = nounit || right;
  if (left && notrans) {
    for (j = 0; j < N; j++) {
      pb = oB + j * eb2;
      for (i = 0; i < M5; i++) {
        br = Bv[pb];
        bi = Bv[pb + 1];
        ar = alphaR * br - alphaI * bi;
        ai = alphaR * bi + alphaI * br;
        if (ar === 0 && ai === 0) {
          if (br !== 0 || bi !== 0) {
            leftColumn(eup, nounit, M5, i, alphaR, alphaI, Av, ea1, ea2, oA, Bv, eb1, oB + j * eb2);
            referenceOrder(side, uplo, transa, diag, M5, N - j - 1, alpha, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB + (j + 1) * strideB2);
            nc = j;
            j = N;
            break;
          }
          zs = true;
        } else {
          Bv[pb] = ar;
          Bv[pb + 1] = ai;
        }
        pb += eb1;
      }
    }
  }
  const mb = nr - nr % 2;
  const nt = mb / 2;
  b01r = 0;
  b01i = 0;
  b11r = 0;
  b11i = 0;
  if (!eup && mb < nr) {
    singleRow(mb, nr, nc, eup, desc, nounit, right, notrans, zs, alphaR, alphaI, Av, ea1, ea2, oA, conjSign, Bv, eb1, eb2, oB);
  }
  for (t = 0; t < nt; t++) {
    i0 = eup ? 2 * t : mb - 2 - 2 * t;
    pd = oA + i0 * (ea1 + ea2);
    pa = eup ? pd + ea2 : pd + ea1;
    ar = Av[pa];
    ai = conjSign * Av[pa + 1];
    if (nounit) {
      d0r = Av[pd];
      d0i = conjSign * Av[pd + 1];
      d1r = Av[pd + ea1 + ea2];
      d1i = conjSign * Av[pd + ea1 + ea2 + 1];
      if (right) {
        tr = d0r;
        d0r = alphaR * tr - alphaI * d0i;
        d0i = alphaR * d0i + alphaI * tr;
        tr = d1r;
        d1r = alphaR * tr - alphaI * d1i;
        d1i = alphaR * d1i + alphaI * tr;
      }
    } else {
      d0r = alphaR;
      d0i = alphaI;
      d1r = alphaR;
      d1i = alphaI;
    }
    if (right) {
      t01r = alphaR * ar - alphaI * ai;
      t01i = alphaR * ai + alphaI * ar;
    } else {
      t01r = ar;
      t01i = ai;
    }
    m0 = dmul && !(right && !notrans && d0r === 1 && d0i === 0);
    m1 = dmul && !(right && !notrans && d1r === 1 && d1i === 0);
    if (eup) {
      nl = nr - i0 - 2;
      qa = pd + 2 * ea2;
      lb = i0 + 2;
      sa = ea2;
      sb = eb1;
    } else if (desc) {
      nl = i0;
      qa = pd - ea2;
      lb = i0 - 1;
      sa = -ea2;
      sb = -eb1;
    } else {
      nl = i0;
      qa = oA + i0 * ea1;
      lb = 0;
      sa = ea2;
      sb = eb1;
    }
    if (right) {
      X = PACK;
      dq = 2;
      sq = 4;
      xcs = 1;
      kc = KC;
      nch = Math.max(1, Math.ceil(nl / KC));
    } else {
      X = Av;
      dq = ea1;
      sq = sa;
      xcs = conjSign;
      kc = nl;
      nch = 1;
    }
    jw = nch === 1 ? nc : JC;
    for (jb = 0; jb < nc; jb += jw) {
      je = Math.min(jb + jw, nc);
      pac = qa;
      pbc = oB + lb * eb1;
      for (ch = 0; ch < nch; ch++) {
        ln = Math.min(nl - ch * kc, kc);
        pbn = pbc;
        if (right) {
          pa = pac;
          for (q = 0; q < 4 * ln; q += 4) {
            ar = Av[pa];
            ai = conjSign * Av[pa + 1];
            PACK[q] = alphaR * ar - alphaI * ai;
            PACK[q + 1] = alphaR * ai + alphaI * ar;
            ar = Av[pa + ea1];
            ai = conjSign * Av[pa + ea1 + 1];
            PACK[q + 2] = alphaR * ar - alphaI * ai;
            PACK[q + 3] = alphaR * ai + alphaI * ar;
            pa += sa;
            pbn += sb;
          }
          q0 = 0;
        } else {
          q0 = pac;
        }
        for (j = jb; j < je; j += 2) {
          two = j + 1 < je;
          pb = oB + i0 * eb1 + j * eb2;
          if (ch === 0) {
            b00r = Bv[pb];
            b00i = Bv[pb + 1];
            b10r = Bv[pb + eb1];
            b10i = Bv[pb + eb1 + 1];
            if (two) {
              b01r = Bv[pb + eb2];
              b01i = Bv[pb + eb2 + 1];
              b11r = Bv[pb + eb2 + eb1];
              b11i = Bv[pb + eb2 + eb1 + 1];
            }
            c00r = b00r;
            c00i = b00i;
            c01r = b01r;
            c01i = b01i;
            c10r = b10r;
            c10i = b10i;
            c11r = b11r;
            c11i = b11i;
            if (m0) {
              c00r = d0r * b00r - d0i * b00i;
              c00i = d0r * b00i + d0i * b00r;
              c01r = d0r * b01r - d0i * b01i;
              c01i = d0r * b01i + d0i * b01r;
            }
            if (m1) {
              c10r = d1r * b10r - d1i * b10i;
              c10i = d1r * b10i + d1i * b10r;
              c11r = d1r * b11r - d1i * b11i;
              c11i = d1r * b11i + d1i * b11r;
            }
            if (eup) {
              c00r += t01r * b10r - t01i * b10i;
              c00i += t01r * b10i + t01i * b10r;
              c01r += t01r * b11r - t01i * b11i;
              c01i += t01r * b11i + t01i * b11r;
            } else if (desc) {
              c10r += t01r * b00r - t01i * b00i;
              c10i += t01r * b00i + t01i * b00r;
              c11r += t01r * b01r - t01i * b01i;
              c11i += t01r * b01i + t01i * b01r;
            }
          } else {
            pw = 4 * (j - jb);
            c00r = PART[pw];
            c00i = PART[pw + 1];
            c10r = PART[pw + 2];
            c10i = PART[pw + 3];
            c01r = PART[pw + 4];
            c01i = PART[pw + 5];
            c11r = PART[pw + 6];
            c11i = PART[pw + 7];
          }
          pa0 = q0;
          pa1 = q0 + dq;
          pb0 = pbc + j * eb2;
          if (two) {
            pb1 = pb0 + eb2;
            for (l = 0; l < ln; l++) {
              a0r = X[pa0];
              a0i = xcs * X[pa0 + 1];
              a1r = X[pa1];
              a1i = xcs * X[pa1 + 1];
              e0r = Bv[pb0];
              e0i = Bv[pb0 + 1];
              e1r = Bv[pb1];
              e1i = Bv[pb1 + 1];
              c00r += a0r * e0r - a0i * e0i;
              c00i += a0r * e0i + a0i * e0r;
              c01r += a0r * e1r - a0i * e1i;
              c01i += a0r * e1i + a0i * e1r;
              c10r += a1r * e0r - a1i * e0i;
              c10i += a1r * e0i + a1i * e0r;
              c11r += a1r * e1r - a1i * e1i;
              c11i += a1r * e1i + a1i * e1r;
              pa0 += sq;
              pa1 += sq;
              pb0 += sb;
              pb1 += sb;
            }
          } else {
            for (l = 0; l < ln; l++) {
              a0r = X[pa0];
              a0i = xcs * X[pa0 + 1];
              a1r = X[pa1];
              a1i = xcs * X[pa1 + 1];
              e0r = Bv[pb0];
              e0i = Bv[pb0 + 1];
              c00r += a0r * e0r - a0i * e0i;
              c00i += a0r * e0i + a0i * e0r;
              c10r += a1r * e0r - a1i * e0i;
              c10i += a1r * e0i + a1i * e0r;
              pa0 += sq;
              pa1 += sq;
              pb0 += sb;
            }
          }
          if (ch < nch - 1) {
            pw = 4 * (j - jb);
            PART[pw] = c00r;
            PART[pw + 1] = c00i;
            PART[pw + 2] = c10r;
            PART[pw + 3] = c10i;
            PART[pw + 4] = c01r;
            PART[pw + 5] = c01i;
            PART[pw + 6] = c11r;
            PART[pw + 7] = c11i;
            continue;
          }
          if (!cornerFirst) {
            b00r = Bv[pb];
            b00i = Bv[pb + 1];
            c10r += t01r * b00r - t01i * b00i;
            c10i += t01r * b00i + t01i * b00r;
            if (two) {
              b01r = Bv[pb + eb2];
              b01i = Bv[pb + eb2 + 1];
              c11r += t01r * b01r - t01i * b01i;
              c11i += t01r * b01i + t01i * b01r;
            }
          }
          if (zs) {
            if (c00r === 0 || c00i === 0) {
              exactElem(i0, j, nr, eup, desc, nounit, right, notrans, alphaR, alphaI, Av, ea1, ea2, oA, conjSign, Bv, eb1, eb2, oB);
              c00r = EX[0];
              c00i = EX[1];
            }
            if (c10r === 0 || c10i === 0) {
              exactElem(i0 + 1, j, nr, eup, desc, nounit, right, notrans, alphaR, alphaI, Av, ea1, ea2, oA, conjSign, Bv, eb1, eb2, oB);
              c10r = EX[0];
              c10i = EX[1];
            }
            if (two && (c01r === 0 || c01i === 0)) {
              exactElem(i0, j + 1, nr, eup, desc, nounit, right, notrans, alphaR, alphaI, Av, ea1, ea2, oA, conjSign, Bv, eb1, eb2, oB);
              c01r = EX[0];
              c01i = EX[1];
            }
            if (two && (c11r === 0 || c11i === 0)) {
              exactElem(i0 + 1, j + 1, nr, eup, desc, nounit, right, notrans, alphaR, alphaI, Av, ea1, ea2, oA, conjSign, Bv, eb1, eb2, oB);
              c11r = EX[0];
              c11i = EX[1];
            }
          }
          if (f2) {
            tr = c00r;
            c00r = alphaR * tr - alphaI * c00i;
            c00i = alphaR * c00i + alphaI * tr;
            tr = c10r;
            c10r = alphaR * tr - alphaI * c10i;
            c10i = alphaR * c10i + alphaI * tr;
            tr = c01r;
            c01r = alphaR * tr - alphaI * c01i;
            c01i = alphaR * c01i + alphaI * tr;
            tr = c11r;
            c11r = alphaR * tr - alphaI * c11i;
            c11i = alphaR * c11i + alphaI * tr;
          }
          Bv[pb] = c00r;
          Bv[pb + 1] = c00i;
          Bv[pb + eb1] = c10r;
          Bv[pb + eb1 + 1] = c10i;
          if (two) {
            Bv[pb + eb2] = c01r;
            Bv[pb + eb2 + 1] = c01i;
            Bv[pb + eb2 + eb1] = c11r;
            Bv[pb + eb2 + eb1 + 1] = c11i;
          }
        }
        pac = pa;
        pbc = pbn;
      }
    }
  }
  if (eup && mb < nr) {
    singleRow(mb, nr, nc, eup, desc, nounit, right, notrans, zs, alphaR, alphaI, Av, ea1, ea2, oA, conjSign, Bv, eb1, eb2, oB);
  }
  return B;
}
var base_default27 = ztrmm;

// ../../../../../blahpack/lib/lapack/zlacgv/lib/base.js
function zlacgv(N, x, strideX, offsetX) {
  let ix, i;
  if (N <= 0) {
    return x;
  }
  const xv = reinterpret(x, 0);
  ix = offsetX * 2;
  const sx = strideX * 2;
  for (i = 0; i < N; i++) {
    xv[ix + 1] = -xv[ix + 1];
    ix += sx;
  }
  return x;
}
var base_default28 = zlacgv;

// ../../../../../blahpack/lib/lapack/zlarfb/lib/base.js
var ONE3 = new import_lib4.default(1, 0);
var NEGONE = new import_lib4.default(-1, -0);
function zlarfb(side, trans, direct, storev, M5, N, K, V, strideV1, strideV2, offsetV, T, strideT1, strideT2, offsetT, C, strideC1, strideC2, offsetC, WORK, strideWork1, strideWork2, offsetWork) {
  let iw, ic, i, j;
  let transt;
  if (M5 <= 0 || N <= 0) {
    return C;
  }
  const Cv = reinterpret(C, 0);
  const Wv = reinterpret(WORK, 0);
  const sw1 = strideWork1 * 2;
  const sw2 = strideWork2 * 2;
  const sc1 = strideC1 * 2;
  const sc2 = strideC2 * 2;
  const oW = offsetWork * 2;
  const oC = offsetC * 2;
  if (trans === "no-transpose") {
    transt = "conjugate-transpose";
  } else {
    transt = "no-transpose";
  }
  if (storev === "columnwise") {
    if (direct === "forward") {
      if (side === "left") {
        for (j = 0; j < K; j++) {
          base_default25(N, C, strideC2, offsetC + j * strideC1, WORK, strideWork1, offsetWork + j * strideWork2);
          base_default28(N, WORK, strideWork1, offsetWork + j * strideWork2);
        }
        base_default27("right", "lower", "no-transpose", "unit", N, K, ONE3, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
        if (M5 > K) {
          base_default26(
            "conjugate-transpose",
            "no-transpose",
            N,
            K,
            M5 - K,
            ONE3,
            C,
            strideC1,
            strideC2,
            offsetC + K * strideC1,
            V,
            strideV1,
            strideV2,
            offsetV + K * strideV1,
            ONE3,
            WORK,
            strideWork1,
            strideWork2,
            offsetWork
          );
        }
        base_default27("right", "upper", transt, "non-unit", N, K, ONE3, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
        if (M5 > K) {
          base_default26(
            "no-transpose",
            "conjugate-transpose",
            M5 - K,
            N,
            K,
            NEGONE,
            V,
            strideV1,
            strideV2,
            offsetV + K * strideV1,
            WORK,
            strideWork1,
            strideWork2,
            offsetWork,
            ONE3,
            C,
            strideC1,
            strideC2,
            offsetC + K * strideC1
          );
        }
        base_default27("right", "lower", "conjugate-transpose", "unit", N, K, ONE3, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
        for (j = 0; j < K; j++) {
          for (i = 0; i < N; i++) {
            ic = oC + j * sc1 + i * sc2;
            iw = oW + i * sw1 + j * sw2;
            Cv[ic] -= Wv[iw];
            Cv[ic + 1] -= -Wv[iw + 1];
          }
        }
      } else if (side === "right") {
        for (j = 0; j < K; j++) {
          base_default25(M5, C, strideC1, offsetC + j * strideC2, WORK, strideWork1, offsetWork + j * strideWork2);
        }
        base_default27("right", "lower", "no-transpose", "unit", M5, K, ONE3, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
        if (N > K) {
          base_default26(
            "no-transpose",
            "no-transpose",
            M5,
            K,
            N - K,
            ONE3,
            C,
            strideC1,
            strideC2,
            offsetC + K * strideC2,
            V,
            strideV1,
            strideV2,
            offsetV + K * strideV1,
            ONE3,
            WORK,
            strideWork1,
            strideWork2,
            offsetWork
          );
        }
        base_default27("right", "upper", trans, "non-unit", M5, K, ONE3, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
        if (N > K) {
          base_default26(
            "no-transpose",
            "conjugate-transpose",
            M5,
            N - K,
            K,
            NEGONE,
            WORK,
            strideWork1,
            strideWork2,
            offsetWork,
            V,
            strideV1,
            strideV2,
            offsetV + K * strideV1,
            ONE3,
            C,
            strideC1,
            strideC2,
            offsetC + K * strideC2
          );
        }
        base_default27("right", "lower", "conjugate-transpose", "unit", M5, K, ONE3, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
        for (j = 0; j < K; j++) {
          for (i = 0; i < M5; i++) {
            ic = oC + i * sc1 + j * sc2;
            iw = oW + i * sw1 + j * sw2;
            Cv[ic] -= Wv[iw];
            Cv[ic + 1] -= Wv[iw + 1];
          }
        }
      }
    } else if (side === "left") {
      for (j = 0; j < K; j++) {
        base_default25(N, C, strideC2, offsetC + (M5 - K + j) * strideC1, WORK, strideWork1, offsetWork + j * strideWork2);
        base_default28(N, WORK, strideWork1, offsetWork + j * strideWork2);
      }
      base_default27("right", "upper", "no-transpose", "unit", N, K, ONE3, V, strideV1, strideV2, offsetV + (M5 - K) * strideV1, WORK, strideWork1, strideWork2, offsetWork);
      if (M5 > K) {
        base_default26(
          "conjugate-transpose",
          "no-transpose",
          N,
          K,
          M5 - K,
          ONE3,
          C,
          strideC1,
          strideC2,
          offsetC,
          V,
          strideV1,
          strideV2,
          offsetV,
          ONE3,
          WORK,
          strideWork1,
          strideWork2,
          offsetWork
        );
      }
      base_default27("right", "lower", transt, "non-unit", N, K, ONE3, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
      if (M5 > K) {
        base_default26(
          "no-transpose",
          "conjugate-transpose",
          M5 - K,
          N,
          K,
          NEGONE,
          V,
          strideV1,
          strideV2,
          offsetV,
          WORK,
          strideWork1,
          strideWork2,
          offsetWork,
          ONE3,
          C,
          strideC1,
          strideC2,
          offsetC
        );
      }
      base_default27("right", "upper", "conjugate-transpose", "unit", N, K, ONE3, V, strideV1, strideV2, offsetV + (M5 - K) * strideV1, WORK, strideWork1, strideWork2, offsetWork);
      for (j = 0; j < K; j++) {
        for (i = 0; i < N; i++) {
          ic = oC + (M5 - K + j) * sc1 + i * sc2;
          iw = oW + i * sw1 + j * sw2;
          Cv[ic] -= Wv[iw];
          Cv[ic + 1] -= -Wv[iw + 1];
        }
      }
    } else if (side === "right") {
      for (j = 0; j < K; j++) {
        base_default25(M5, C, strideC1, offsetC + (N - K + j) * strideC2, WORK, strideWork1, offsetWork + j * strideWork2);
      }
      base_default27("right", "upper", "no-transpose", "unit", M5, K, ONE3, V, strideV1, strideV2, offsetV + (N - K) * strideV1, WORK, strideWork1, strideWork2, offsetWork);
      if (N > K) {
        base_default26(
          "no-transpose",
          "no-transpose",
          M5,
          K,
          N - K,
          ONE3,
          C,
          strideC1,
          strideC2,
          offsetC,
          V,
          strideV1,
          strideV2,
          offsetV,
          ONE3,
          WORK,
          strideWork1,
          strideWork2,
          offsetWork
        );
      }
      base_default27("right", "lower", trans, "non-unit", M5, K, ONE3, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
      if (N > K) {
        base_default26(
          "no-transpose",
          "conjugate-transpose",
          M5,
          N - K,
          K,
          NEGONE,
          WORK,
          strideWork1,
          strideWork2,
          offsetWork,
          V,
          strideV1,
          strideV2,
          offsetV,
          ONE3,
          C,
          strideC1,
          strideC2,
          offsetC
        );
      }
      base_default27("right", "upper", "conjugate-transpose", "unit", M5, K, ONE3, V, strideV1, strideV2, offsetV + (N - K) * strideV1, WORK, strideWork1, strideWork2, offsetWork);
      for (j = 0; j < K; j++) {
        for (i = 0; i < M5; i++) {
          ic = oC + i * sc1 + (N - K + j) * sc2;
          iw = oW + i * sw1 + j * sw2;
          Cv[ic] -= Wv[iw];
          Cv[ic + 1] -= Wv[iw + 1];
        }
      }
    }
  } else if (direct === "forward") {
    if (side === "left") {
      for (j = 0; j < K; j++) {
        base_default25(N, C, strideC2, offsetC + j * strideC1, WORK, strideWork1, offsetWork + j * strideWork2);
        base_default28(N, WORK, strideWork1, offsetWork + j * strideWork2);
      }
      base_default27("right", "upper", "conjugate-transpose", "unit", N, K, ONE3, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
      if (M5 > K) {
        base_default26(
          "conjugate-transpose",
          "conjugate-transpose",
          N,
          K,
          M5 - K,
          ONE3,
          C,
          strideC1,
          strideC2,
          offsetC + K * strideC1,
          V,
          strideV1,
          strideV2,
          offsetV + K * strideV2,
          ONE3,
          WORK,
          strideWork1,
          strideWork2,
          offsetWork
        );
      }
      base_default27("right", "upper", transt, "non-unit", N, K, ONE3, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
      if (M5 > K) {
        base_default26(
          "conjugate-transpose",
          "conjugate-transpose",
          M5 - K,
          N,
          K,
          NEGONE,
          V,
          strideV1,
          strideV2,
          offsetV + K * strideV2,
          WORK,
          strideWork1,
          strideWork2,
          offsetWork,
          ONE3,
          C,
          strideC1,
          strideC2,
          offsetC + K * strideC1
        );
      }
      base_default27("right", "upper", "no-transpose", "unit", N, K, ONE3, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
      for (j = 0; j < K; j++) {
        for (i = 0; i < N; i++) {
          ic = oC + j * sc1 + i * sc2;
          iw = oW + i * sw1 + j * sw2;
          Cv[ic] -= Wv[iw];
          Cv[ic + 1] -= -Wv[iw + 1];
        }
      }
    } else if (side === "right") {
      for (j = 0; j < K; j++) {
        base_default25(M5, C, strideC1, offsetC + j * strideC2, WORK, strideWork1, offsetWork + j * strideWork2);
      }
      base_default27("right", "upper", "conjugate-transpose", "unit", M5, K, ONE3, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
      if (N > K) {
        base_default26(
          "no-transpose",
          "conjugate-transpose",
          M5,
          K,
          N - K,
          ONE3,
          C,
          strideC1,
          strideC2,
          offsetC + K * strideC2,
          V,
          strideV1,
          strideV2,
          offsetV + K * strideV2,
          ONE3,
          WORK,
          strideWork1,
          strideWork2,
          offsetWork
        );
      }
      base_default27("right", "upper", trans, "non-unit", M5, K, ONE3, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
      if (N > K) {
        base_default26(
          "no-transpose",
          "no-transpose",
          M5,
          N - K,
          K,
          NEGONE,
          WORK,
          strideWork1,
          strideWork2,
          offsetWork,
          V,
          strideV1,
          strideV2,
          offsetV + K * strideV2,
          ONE3,
          C,
          strideC1,
          strideC2,
          offsetC + K * strideC2
        );
      }
      base_default27("right", "upper", "no-transpose", "unit", M5, K, ONE3, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
      for (j = 0; j < K; j++) {
        for (i = 0; i < M5; i++) {
          ic = oC + i * sc1 + j * sc2;
          iw = oW + i * sw1 + j * sw2;
          Cv[ic] -= Wv[iw];
          Cv[ic + 1] -= Wv[iw + 1];
        }
      }
    }
  } else if (side === "left") {
    for (j = 0; j < K; j++) {
      base_default25(N, C, strideC2, offsetC + (M5 - K + j) * strideC1, WORK, strideWork1, offsetWork + j * strideWork2);
      base_default28(N, WORK, strideWork1, offsetWork + j * strideWork2);
    }
    base_default27("right", "lower", "conjugate-transpose", "unit", N, K, ONE3, V, strideV1, strideV2, offsetV + (M5 - K) * strideV2, WORK, strideWork1, strideWork2, offsetWork);
    if (M5 > K) {
      base_default26(
        "conjugate-transpose",
        "conjugate-transpose",
        N,
        K,
        M5 - K,
        ONE3,
        C,
        strideC1,
        strideC2,
        offsetC,
        V,
        strideV1,
        strideV2,
        offsetV,
        ONE3,
        WORK,
        strideWork1,
        strideWork2,
        offsetWork
      );
    }
    base_default27("right", "lower", transt, "non-unit", N, K, ONE3, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
    if (M5 > K) {
      base_default26(
        "conjugate-transpose",
        "conjugate-transpose",
        M5 - K,
        N,
        K,
        NEGONE,
        V,
        strideV1,
        strideV2,
        offsetV,
        WORK,
        strideWork1,
        strideWork2,
        offsetWork,
        ONE3,
        C,
        strideC1,
        strideC2,
        offsetC
      );
    }
    base_default27("right", "lower", "no-transpose", "unit", N, K, ONE3, V, strideV1, strideV2, offsetV + (M5 - K) * strideV2, WORK, strideWork1, strideWork2, offsetWork);
    for (j = 0; j < K; j++) {
      for (i = 0; i < N; i++) {
        ic = oC + (M5 - K + j) * sc1 + i * sc2;
        iw = oW + i * sw1 + j * sw2;
        Cv[ic] -= Wv[iw];
        Cv[ic + 1] -= -Wv[iw + 1];
      }
    }
  } else if (side === "right") {
    for (j = 0; j < K; j++) {
      base_default25(M5, C, strideC1, offsetC + (N - K + j) * strideC2, WORK, strideWork1, offsetWork + j * strideWork2);
    }
    base_default27("right", "lower", "conjugate-transpose", "unit", M5, K, ONE3, V, strideV1, strideV2, offsetV + (N - K) * strideV2, WORK, strideWork1, strideWork2, offsetWork);
    if (N > K) {
      base_default26(
        "no-transpose",
        "conjugate-transpose",
        M5,
        K,
        N - K,
        ONE3,
        C,
        strideC1,
        strideC2,
        offsetC,
        V,
        strideV1,
        strideV2,
        offsetV,
        ONE3,
        WORK,
        strideWork1,
        strideWork2,
        offsetWork
      );
    }
    base_default27("right", "lower", trans, "non-unit", M5, K, ONE3, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
    if (N > K) {
      base_default26(
        "no-transpose",
        "no-transpose",
        M5,
        N - K,
        K,
        NEGONE,
        WORK,
        strideWork1,
        strideWork2,
        offsetWork,
        V,
        strideV1,
        strideV2,
        offsetV,
        ONE3,
        C,
        strideC1,
        strideC2,
        offsetC
      );
    }
    base_default27("right", "lower", "no-transpose", "unit", M5, K, ONE3, V, strideV1, strideV2, offsetV + (N - K) * strideV2, WORK, strideWork1, strideWork2, offsetWork);
    for (j = 0; j < K; j++) {
      for (i = 0; i < M5; i++) {
        ic = oC + i * sc1 + (N - K + j) * sc2;
        iw = oW + i * sw1 + j * sw2;
        Cv[ic] -= Wv[iw];
        Cv[ic + 1] -= Wv[iw + 1];
      }
    }
  }
  return C;
}
var base_default29 = zlarfb;

// ../../../../../blahpack/lib/lapack/zlarft/lib/base.js
var import_lib5 = __toESM(require_lib38(), 1);

// ../../../../../blahpack/lib/lapack/zlacpy/lib/base.js
function zlacpy(uplo, M5, N, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB) {
  let ia, ib, i, j;
  const Av = reinterpret(A, 0);
  const Bv = reinterpret(B, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const sb1 = strideB1 * 2;
  const sb2 = strideB2 * 2;
  const oA = offsetA * 2;
  const oB = offsetB * 2;
  if (uplo === "upper") {
    for (j = 0; j < N; j++) {
      ia = oA + j * sa2;
      ib = oB + j * sb2;
      for (i = 0; i <= j && i < M5; i++) {
        Bv[ib + i * sb1] = Av[ia + i * sa1];
        Bv[ib + i * sb1 + 1] = Av[ia + i * sa1 + 1];
      }
    }
  } else if (uplo === "lower") {
    for (j = 0; j < N; j++) {
      ia = oA + j * sa2;
      ib = oB + j * sb2;
      for (i = j; i < M5; i++) {
        Bv[ib + i * sb1] = Av[ia + i * sa1];
        Bv[ib + i * sb1 + 1] = Av[ia + i * sa1 + 1];
      }
    }
  } else {
    for (j = 0; j < N; j++) {
      ia = oA + j * sa2;
      ib = oB + j * sb2;
      for (i = 0; i < M5; i++) {
        Bv[ib + i * sb1] = Av[ia + i * sa1];
        Bv[ib + i * sb1 + 1] = Av[ia + i * sa1 + 1];
      }
    }
  }
  return B;
}
var base_default30 = zlacpy;

// ../../../../../blahpack/lib/lapack/zlarft/lib/base.js
var ONE4 = new import_lib5.default(1, 0);
var NEG_ONE = new import_lib5.default(-1, 0);
function zlarft(direct, storev, N, K, V, strideV1, strideV2, offsetV, TAU, strideTAU, offsetTAU, T, strideT1, strideT2, offsetT) {
  let TAUv, dirf, colv, KL, Vv, Tv, iv, it, L, i, j;
  if (N === 0 || K === 0) {
    return T;
  }
  if (N === 1 || K === 1) {
    Tv = reinterpret(T, 0);
    TAUv = reinterpret(TAU, 0);
    Tv[offsetT * 2] = TAUv[offsetTAU * 2];
    Tv[offsetT * 2 + 1] = TAUv[offsetTAU * 2 + 1];
    return T;
  }
  L = Math.floor(K / 2);
  KL = K - L;
  dirf = direct === "forward";
  colv = storev === "columnwise";
  if (dirf && colv) {
    zlarft(direct, storev, N, L, V, strideV1, strideV2, offsetV, TAU, strideTAU, offsetTAU, T, strideT1, strideT2, offsetT);
    zlarft(direct, storev, N - L, KL, V, strideV1, strideV2, offsetV + L * strideV1 + L * strideV2, TAU, strideTAU, offsetTAU + L * strideTAU, T, strideT1, strideT2, offsetT + L * strideT1 + L * strideT2);
    Vv = reinterpret(V, 0);
    Tv = reinterpret(T, 0);
    for (j = 0; j < L; j++) {
      for (i = 0; i < KL; i++) {
        it = 2 * (offsetT + j * strideT1 + (L + i) * strideT2);
        iv = 2 * (offsetV + (L + i) * strideV1 + j * strideV2);
        Tv[it] = Vv[iv];
        Tv[it + 1] = -Vv[iv + 1];
      }
    }
    base_default27("right", "lower", "no-transpose", "unit", L, KL, ONE4, V, strideV1, strideV2, offsetV + L * strideV1 + L * strideV2, T, strideT1, strideT2, offsetT + L * strideT2);
    base_default26("conjugate-transpose", "no-transpose", L, KL, N - K, ONE4, V, strideV1, strideV2, offsetV + K * strideV1, V, strideV1, strideV2, offsetV + K * strideV1 + L * strideV2, ONE4, T, strideT1, strideT2, offsetT + L * strideT2);
    base_default27("left", "upper", "no-transpose", "non-unit", L, KL, NEG_ONE, T, strideT1, strideT2, offsetT, T, strideT1, strideT2, offsetT + L * strideT2);
    base_default27("right", "upper", "no-transpose", "non-unit", L, KL, ONE4, T, strideT1, strideT2, offsetT + L * strideT1 + L * strideT2, T, strideT1, strideT2, offsetT + L * strideT2);
  } else if (dirf) {
    zlarft(direct, storev, N, L, V, strideV1, strideV2, offsetV, TAU, strideTAU, offsetTAU, T, strideT1, strideT2, offsetT);
    zlarft(direct, storev, N - L, KL, V, strideV1, strideV2, offsetV + L * strideV1 + L * strideV2, TAU, strideTAU, offsetTAU + L * strideTAU, T, strideT1, strideT2, offsetT + L * strideT1 + L * strideT2);
    base_default30("all", L, KL, V, strideV1, strideV2, offsetV + L * strideV2, T, strideT1, strideT2, offsetT + L * strideT2);
    base_default27("right", "upper", "conjugate-transpose", "unit", L, KL, ONE4, V, strideV1, strideV2, offsetV + L * strideV1 + L * strideV2, T, strideT1, strideT2, offsetT + L * strideT2);
    base_default26("no-transpose", "conjugate-transpose", L, KL, N - K, ONE4, V, strideV1, strideV2, offsetV + K * strideV2, V, strideV1, strideV2, offsetV + L * strideV1 + K * strideV2, ONE4, T, strideT1, strideT2, offsetT + L * strideT2);
    base_default27("left", "upper", "no-transpose", "non-unit", L, KL, NEG_ONE, T, strideT1, strideT2, offsetT, T, strideT1, strideT2, offsetT + L * strideT2);
    base_default27("right", "upper", "no-transpose", "non-unit", L, KL, ONE4, T, strideT1, strideT2, offsetT + L * strideT1 + L * strideT2, T, strideT1, strideT2, offsetT + L * strideT2);
  } else if (colv) {
    zlarft(direct, storev, N - L, KL, V, strideV1, strideV2, offsetV, TAU, strideTAU, offsetTAU, T, strideT1, strideT2, offsetT);
    zlarft(direct, storev, N, L, V, strideV1, strideV2, offsetV + KL * strideV2, TAU, strideTAU, offsetTAU + KL * strideTAU, T, strideT1, strideT2, offsetT + KL * strideT1 + KL * strideT2);
    Vv = reinterpret(V, 0);
    Tv = reinterpret(T, 0);
    for (j = 0; j < KL; j++) {
      for (i = 0; i < L; i++) {
        it = 2 * (offsetT + (KL + i) * strideT1 + j * strideT2);
        iv = 2 * (offsetV + (N - K + j) * strideV1 + (KL + i) * strideV2);
        Tv[it] = Vv[iv];
        Tv[it + 1] = -Vv[iv + 1];
      }
    }
    base_default27("right", "upper", "no-transpose", "unit", L, KL, ONE4, V, strideV1, strideV2, offsetV + (N - K) * strideV1, T, strideT1, strideT2, offsetT + KL * strideT1);
    base_default26("conjugate-transpose", "no-transpose", L, KL, N - K, ONE4, V, strideV1, strideV2, offsetV + KL * strideV2, V, strideV1, strideV2, offsetV, ONE4, T, strideT1, strideT2, offsetT + KL * strideT1);
    base_default27("left", "lower", "no-transpose", "non-unit", L, KL, NEG_ONE, T, strideT1, strideT2, offsetT + KL * strideT1 + KL * strideT2, T, strideT1, strideT2, offsetT + KL * strideT1);
    base_default27("right", "lower", "no-transpose", "non-unit", L, KL, ONE4, T, strideT1, strideT2, offsetT, T, strideT1, strideT2, offsetT + KL * strideT1);
  } else {
    zlarft(direct, storev, N - L, KL, V, strideV1, strideV2, offsetV, TAU, strideTAU, offsetTAU, T, strideT1, strideT2, offsetT);
    zlarft(direct, storev, N, L, V, strideV1, strideV2, offsetV + KL * strideV1, TAU, strideTAU, offsetTAU + KL * strideTAU, T, strideT1, strideT2, offsetT + KL * strideT1 + KL * strideT2);
    base_default30("all", L, KL, V, strideV1, strideV2, offsetV + KL * strideV1 + (N - K) * strideV2, T, strideT1, strideT2, offsetT + KL * strideT1);
    base_default27("right", "lower", "conjugate-transpose", "unit", L, KL, ONE4, V, strideV1, strideV2, offsetV + (N - K) * strideV2, T, strideT1, strideT2, offsetT + KL * strideT1);
    base_default26("no-transpose", "conjugate-transpose", L, KL, N - K, ONE4, V, strideV1, strideV2, offsetV + KL * strideV1, V, strideV1, strideV2, offsetV, ONE4, T, strideT1, strideT2, offsetT + KL * strideT1);
    base_default27("left", "lower", "no-transpose", "non-unit", L, KL, NEG_ONE, T, strideT1, strideT2, offsetT + KL * strideT1 + KL * strideT2, T, strideT1, strideT2, offsetT + KL * strideT1);
    base_default27("right", "lower", "no-transpose", "non-unit", L, KL, ONE4, T, strideT1, strideT2, offsetT, T, strideT1, strideT2, offsetT + KL * strideT1);
  }
  return T;
}
var base_default31 = zlarft;

// ../../../../../blahpack/lib/lapack/ieeeck/lib/base.js
function ieeeck(ispec, zero, one) {
  let NEGZRO;
  let NEWZRO;
  let POSINF;
  let NEGINF;
  let NAN1;
  let NAN2;
  let NAN3;
  let NAN4;
  let NAN5;
  let NAN6;
  zero = Math.fround(zero);
  one = Math.fround(one);
  POSINF = Math.fround(one / zero);
  if (POSINF <= one) {
    return 0;
  }
  NEGINF = Math.fround(-one / zero);
  if (NEGINF >= zero) {
    return 0;
  }
  NEGZRO = Math.fround(one / Math.fround(NEGINF + one));
  if (NEGZRO !== zero) {
    return 0;
  }
  NEGINF = Math.fround(one / NEGZRO);
  NEWZRO = Math.fround(NEGZRO + zero);
  if (NEGINF >= zero || NEWZRO !== zero) {
    return 0;
  }
  POSINF = Math.fround(one / NEWZRO);
  if (POSINF <= one) {
    return 0;
  }
  NEGINF = Math.fround(NEGINF * POSINF);
  POSINF = Math.fround(POSINF * POSINF);
  if (NEGINF >= zero || POSINF <= one) {
    return 0;
  }
  if (ispec === 0) {
    return 1;
  }
  NAN1 = Math.fround(POSINF + NEGINF);
  NAN2 = Math.fround(POSINF / NEGINF);
  NAN3 = Math.fround(POSINF / POSINF);
  NAN4 = Math.fround(POSINF * zero);
  NAN5 = Math.fround(NEGINF * NEGZRO);
  NAN6 = Math.fround(NAN5 * zero);
  if (!Number.isNaN(NAN1) || !Number.isNaN(NAN2) || !Number.isNaN(NAN3) || !Number.isNaN(NAN4) || !Number.isNaN(NAN5) || !Number.isNaN(NAN6)) {
    return 0;
  }
  return 1;
}
var base_default32 = ieeeck;

// ../../../../../blahpack/lib/lapack/iparmq/lib/base.js
var INMIN = 12;
var INWIN = 13;
var INIBL = 14;
var ISHFTS = 15;
var IACC22 = 16;
var ICOST = 17;
var NMIN = 75;
var K22MIN = 14;
var KACMIN = 14;
var NIBBLE = 14;
var KNWSWP = 500;
var RCOST = 10;
var LOGTWO = Math.fround(Math.log(2));
var BLANKS = "      ";
function nint(x) {
  return Math.floor(x + 0.5);
}
function iparmq(ispec, name, opts, N, ilo, ihi) {
  let subnam;
  let iparm;
  let NH;
  let NS3;
  let ic;
  let s;
  let i;
  NH = 0;
  NS3 = 0;
  if (ispec === ISHFTS || ispec === INWIN || ispec === IACC22) {
    NH = ihi - ilo + 1;
    NS3 = 2;
    if (NH >= 30) {
      NS3 = 4;
    }
    if (NH >= 60) {
      NS3 = 10;
    }
    if (NH >= 150) {
      NS3 = Math.max(10, NH / nint(Math.fround(Math.fround(Math.log(Math.fround(NH))) / LOGTWO)) | 0);
    }
    if (NH >= 590) {
      NS3 = 64;
    }
    if (NH >= 3e3) {
      NS3 = 128;
    }
    if (NH >= 6e3) {
      NS3 = 256;
    }
    NS3 = Math.max(2, NS3 - NS3 % 2);
  }
  if (ispec === INMIN) {
    return NMIN;
  }
  if (ispec === INIBL) {
    return NIBBLE;
  }
  if (ispec === ISHFTS) {
    return NS3;
  }
  if (ispec === INWIN) {
    if (NH <= KNWSWP) {
      return NS3;
    }
    return 3 * NS3 / 2 | 0;
  }
  if (ispec === IACC22) {
    subnam = (name + BLANKS).slice(0, 6);
    ic = subnam.charCodeAt(0);
    if (ic >= 97 && ic <= 122) {
      s = String.fromCharCode(ic - 32);
      for (i = 1; i < 6; i++) {
        ic = subnam.charCodeAt(i);
        s += ic >= 97 && ic <= 122 ? String.fromCharCode(ic - 32) : subnam.charAt(i);
      }
      subnam = s;
    }
    iparm = 0;
    if (subnam.slice(1, 6) === "GGHRD" || subnam.slice(1, 6) === "GGHD3") {
      iparm = 1;
      if (NH >= K22MIN) {
        iparm = 2;
      }
    } else if (subnam.slice(3, 6) === "EXC") {
      if (NH >= KACMIN) {
        iparm = 1;
      }
      if (NH >= K22MIN) {
        iparm = 2;
      }
    } else if (subnam.slice(1, 6) === "HSEQR" || subnam.slice(1, 5) === "LAQR") {
      if (NS3 >= KACMIN) {
        iparm = 1;
      }
      if (NS3 >= K22MIN) {
        iparm = 2;
      }
    }
    return iparm;
  }
  if (ispec === ICOST) {
    return RCOST;
  }
  return -1;
}
var base_default33 = iparmq;

// ../../../../../blahpack/lib/lapack/ilaenv/lib/base.js
var BLANKS2 = "                ";
var ONE_POINT_SIX = Math.fround(1.6);
function isBlockedSuffix(c4) {
  return c4 === "QR" || c4 === "RQ" || c4 === "LQ" || c4 === "QL" || c4 === "HR" || c4 === "TR" || c4 === "BR";
}
function tallSkinnyBlock(n1, n2) {
  if (n1 * n2 <= 131072 || n1 <= 8192) {
    return n1;
  }
  return 32768 / n2 | 0;
}
function blockSize(subnam, sname, cname, twostage, n1, n2, n3, n4) {
  const c2 = subnam.slice(1, 3);
  const c3 = subnam.slice(3, 6);
  const c4 = c3.slice(1, 3);
  if (subnam.slice(1, 6) === "LAORH") {
    return 32;
  }
  if (c2 === "GE") {
    if (c3 === "TRF") {
      return 64;
    }
    if (c3 === "QRF" || c3 === "RQF" || c3 === "LQF" || c3 === "QLF") {
      return 32;
    }
    if (c3 === "QR ") {
      if (n3 === 1) {
        return tallSkinnyBlock(n1, n2);
      }
      return 1;
    }
    if (c3 === "LQ ") {
      if (n3 === 2) {
        return tallSkinnyBlock(n1, n2);
      }
      return 1;
    }
    if (c3 === "HRD" || c3 === "BRD") {
      return 32;
    }
    if (c3 === "TRI") {
      return 64;
    }
    if (subnam.slice(3, 7) === "QP3RK") {
      return 32;
    }
    return 1;
  }
  if (c2 === "PO") {
    if (c3 === "TRF") {
      return 64;
    }
    return 1;
  }
  if (c2 === "SY") {
    if (c3 === "TRF") {
      return twostage ? 192 : 64;
    }
    if (sname && c3 === "TRD") {
      return 32;
    }
    if (sname && c3 === "GST") {
      return 64;
    }
    return 1;
  }
  if (cname && c2 === "HE") {
    if (c3 === "TRF") {
      return twostage ? 192 : 64;
    }
    if (c3 === "TRD") {
      return 32;
    }
    if (c3 === "GST") {
      return 64;
    }
    return 1;
  }
  if (sname && c2 === "OR" || cname && c2 === "UN") {
    if (/^[GM]/.test(c3) && isBlockedSuffix(c4)) {
      return 32;
    }
    return 1;
  }
  if (c2 === "GB") {
    if (c3 === "TRF") {
      return n4 <= 64 ? 1 : 32;
    }
    return 1;
  }
  if (c2 === "PB") {
    if (c3 === "TRF") {
      return n2 <= 64 ? 1 : 32;
    }
    return 1;
  }
  if (c2 === "TR") {
    if (c3 === "TRI" || c3 === "EVC") {
      return 64;
    }
    if (c3 === "SYL") {
      if (sname) {
        return Math.min(Math.max(48, Math.min(n1, n2) * 16 / 100 | 0), 240);
      }
      return Math.min(Math.max(24, Math.min(n1, n2) * 8 / 100 | 0), 80);
    }
    return 1;
  }
  if (c2 === "LA") {
    if (c3 === "UUM") {
      return 64;
    }
    if (c3 === "TRS") {
      return 32;
    }
    return 1;
  }
  if (sname && c2 === "ST") {
    return 1;
  }
  if (c2 === "GG") {
    return 32;
  }
  return 1;
}
function minBlockSize(subnam) {
  if (subnam.slice(1, 3) === "SY" && subnam.slice(3, 6) === "TRF") {
    return 8;
  }
  return 2;
}
function crossover(subnam, sname, cname) {
  const c2 = subnam.slice(1, 3);
  const c3 = subnam.slice(3, 6);
  const c4 = c3.slice(1, 3);
  if (c2 === "GE") {
    if (c3 === "QRF" || c3 === "RQF" || c3 === "LQF" || c3 === "QLF" || c3 === "HRD" || c3 === "BRD") {
      return 128;
    }
    if (subnam.slice(3, 7) === "QP3RK") {
      return 128;
    }
    return 0;
  }
  if (c2 === "SY") {
    if (sname && c3 === "TRD") {
      return 32;
    }
    return 0;
  }
  if (cname && c2 === "HE") {
    if (c3 === "TRD") {
      return 32;
    }
    return 0;
  }
  if (sname && c2 === "OR" || cname && c2 === "UN") {
    if (/^G/.test(c3) && isBlockedSuffix(c4)) {
      return 128;
    }
    return 0;
  }
  if (c2 === "GG") {
    return 128;
  }
  return 0;
}
function ilaenv(ispec, name, opts, n1, n2, n3, n4) {
  let subnam;
  let sname;
  let cname;
  let ic;
  let s;
  let i;
  if (ispec === 1 || ispec === 2 || ispec === 3) {
    subnam = (name + BLANKS2).slice(0, 16);
    ic = subnam.charCodeAt(0);
    if (ic >= 97 && ic <= 122) {
      s = String.fromCharCode(ic - 32);
      for (i = 1; i < 6; i++) {
        ic = subnam.charCodeAt(i);
        s += ic >= 97 && ic <= 122 ? String.fromCharCode(ic - 32) : subnam.charAt(i);
      }
      subnam = s + subnam.slice(6);
    }
    sname = /^[SD]/.test(subnam);
    cname = /^[CZ]/.test(subnam);
    if (!(cname || sname)) {
      return 1;
    }
    if (ispec === 1) {
      return blockSize(subnam, sname, cname, /^.{10}2/.test(subnam), n1, n2, n3, n4);
    }
    if (ispec === 2) {
      return minBlockSize(subnam);
    }
    return crossover(subnam, sname, cname);
  }
  switch (ispec) {
    case 4:
      return 6;
    case 5:
      return 2;
    case 6:
      return Math.trunc(Math.fround(Math.fround(Math.min(n1, n2)) * ONE_POINT_SIX));
    case 7:
      return 1;
    case 8:
      return 50;
    case 9:
      return 25;
    case 10:
      return base_default32(1, 0, 1);
    case 11:
      return base_default32(0, 0, 1);
    case 12:
    case 13:
    case 14:
    case 15:
    case 16:
    case 17:
      return base_default33(ispec, name, opts, n1, n2, n3);
    default:
      return -1;
  }
}
var base_default34 = ilaenv;

// ../../../../../blahpack/lib/lapack/zgeqrf/lib/base.js
function zgeqrf(M5, N, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork) {
  let nx, ldwork, nbmin, iws, nb, ib, i;
  const K = Math.min(M5, N);
  if (K === 0) {
    return 0;
  }
  const lwork = Math.floor((WORK.length - offsetWork) / Math.abs(strideWork));
  nb = base_default34(1, "ZGEQRF", " ", M5, N, -1, -1);
  nbmin = 2;
  nx = 0;
  iws = N;
  ldwork = N;
  if (nb > 1 && nb < K) {
    nx = Math.max(0, base_default34(3, "ZGEQRF", " ", M5, N, -1, -1));
    if (nx < K) {
      iws = ldwork * nb;
      if (lwork < iws) {
        nb = Math.floor(lwork / ldwork);
        nbmin = Math.max(2, base_default34(2, "ZGEQRF", " ", M5, N, -1, -1));
      }
    }
  }
  if (nb >= nbmin && nb < K && nx < K) {
    i = 0;
    while (i <= K - 1 - nx) {
      ib = Math.min(K - i, nb);
      base_default24(M5 - i, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, WORK, strideWork, offsetWork);
      if (i + ib < N) {
        base_default31("forward", "columnwise", M5 - i, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, WORK, strideWork, strideWork * ldwork, offsetWork);
        base_default29("left", "conjugate-transpose", "forward", "columnwise", M5 - i, N - i - ib, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, WORK, strideWork, strideWork * ldwork, offsetWork, A, strideA1, strideA2, offsetA + i * strideA1 + (i + ib) * strideA2, WORK, strideWork, strideWork * ldwork, offsetWork + ib * strideWork);
      }
      i += nb;
    }
  } else {
    i = 0;
  }
  if (i <= K - 1) {
    base_default24(M5 - i, N - i, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, WORK, strideWork, offsetWork);
  }
  return 0;
}
var base_default35 = zgeqrf;

// ../../../../../blahpack/lib/lapack/zgghrd/lib/base.js
var import_lib6 = __toESM(require_lib60(), 1);
var import_lib7 = __toESM(require_lib38(), 1);

// ../../../../../blahpack/lib/lapack/zlartg/lib/base.js
var SAFMIN = 22250738585072014e-324;
var SAFMAX = 449423283715579e293;
var RTMIN = Math.sqrt(SAFMIN);
var RTMAX_HALF = Math.sqrt(SAFMAX / 2);
var RTMAX_QTR = Math.sqrt(SAFMAX / 4);
function abssq(re, im) {
  return re * re + im * im;
}
function zlartg(f, offsetF, g, offsetG, c, offsetC, s, offsetS, r, offsetR) {
  let fsr, fsi, gsr, gsi, f2, g1, g2, h2, sr, si, rr, ri, t0, t1, t2, cc, d;
  let u, v, w, ngsi;
  const Fv = reinterpret(f, 0);
  const oF = offsetF * 2;
  const Gv = reinterpret(g, 0);
  const oG = offsetG * 2;
  const Sv = reinterpret(s, 0);
  const oS = offsetS * 2;
  const Rv = reinterpret(r, 0);
  const oR = offsetR * 2;
  const fr = Fv[oF];
  const fi = Fv[oF + 1];
  const gr = Gv[oG];
  const gi = Gv[oG + 1];
  const ngi = -gi;
  if (gr === 0 && gi === 0) {
    c[offsetC] = 1;
    Sv[oS] = 0;
    Sv[oS + 1] = 0;
    Rv[oR] = fr;
    Rv[oR + 1] = fi;
    return;
  }
  if (fr === 0 && fi === 0) {
    cc = 0;
    if (gr === 0) {
      d = Math.abs(gi);
      rr = d;
      ri = 0;
      sr = mixed_default.rdivRe(gr, -gi, d);
      si = mixed_default.rdivIm(gr, -gi, d);
    } else if (gi === 0) {
      d = Math.abs(gr);
      rr = d;
      ri = 0;
      sr = mixed_default.rdivRe(gr, -gi, d);
      si = mixed_default.rdivIm(gr, -gi, d);
    } else {
      g1 = Math.max(Math.abs(gr), Math.abs(gi));
      if (g1 > RTMIN && g1 < RTMAX_HALF) {
        g2 = abssq(gr, gi);
        d = Math.sqrt(g2);
        sr = mixed_default.rdivRe(gr, -gi, d);
        si = mixed_default.rdivIm(gr, -gi, d);
        rr = d;
        ri = 0;
      } else {
        u = Math.min(SAFMAX, Math.max(SAFMIN, g1));
        gsr = mixed_default.rdivRe(gr, gi, u);
        gsi = mixed_default.rdivIm(gr, gi, u);
        g2 = abssq(gsr, gsi);
        d = Math.sqrt(g2);
        sr = mixed_default.rdivRe(gsr, -gsi, d);
        si = mixed_default.rdivIm(gsr, -gsi, d);
        rr = d * u;
        ri = 0;
      }
    }
    c[offsetC] = cc;
    Sv[oS] = sr;
    Sv[oS + 1] = si;
    Rv[oR] = rr;
    Rv[oR + 1] = ri;
    return;
  }
  const f1 = Math.max(Math.abs(fr), Math.abs(fi));
  g1 = Math.max(Math.abs(gr), Math.abs(gi));
  if (f1 > RTMIN && f1 < RTMAX_QTR && g1 > RTMIN && g1 < RTMAX_QTR) {
    f2 = abssq(fr, fi);
    g2 = abssq(gr, gi);
    h2 = f2 + g2;
    if (f2 >= h2 * SAFMIN) {
      cc = Math.sqrt(f2 / h2);
      rr = mixed_default.rdivRe(fr, fi, cc);
      ri = mixed_default.rdivIm(fr, fi, cc);
      if (f2 > RTMIN && h2 < RTMAX_QTR * 2) {
        t0 = Math.sqrt(f2 * h2);
        t1 = mixed_default.rdivRe(fr, fi, t0);
        t2 = mixed_default.rdivIm(fr, fi, t0);
        sr = gr * t1 - ngi * t2;
        si = gr * t2 + ngi * t1;
      } else {
        t0 = mixed_default.rdivRe(rr, ri, h2);
        t1 = mixed_default.rdivIm(rr, ri, h2);
        sr = gr * t0 - ngi * t1;
        si = gr * t1 + ngi * t0;
      }
    } else {
      d = Math.sqrt(f2 * h2);
      cc = f2 / d;
      if (cc >= SAFMIN) {
        rr = mixed_default.rdivRe(fr, fi, cc);
        ri = mixed_default.rdivIm(fr, fi, cc);
      } else {
        t0 = h2 / d;
        rr = mixed_default.rmulRe(t0, fr, fi);
        ri = mixed_default.rmulIm(t0, fr, fi);
      }
      t0 = mixed_default.rdivRe(fr, fi, d);
      t1 = mixed_default.rdivIm(fr, fi, d);
      sr = gr * t0 - ngi * t1;
      si = gr * t1 + ngi * t0;
    }
  } else {
    u = Math.min(SAFMAX, Math.max(SAFMIN, f1, g1));
    gsr = mixed_default.rdivRe(gr, gi, u);
    gsi = mixed_default.rdivIm(gr, gi, u);
    ngsi = -gsi;
    g2 = abssq(gsr, gsi);
    if (f1 / u < RTMIN) {
      v = Math.min(SAFMAX, Math.max(SAFMIN, f1));
      w = v / u;
      fsr = mixed_default.rdivRe(fr, fi, v);
      fsi = mixed_default.rdivIm(fr, fi, v);
      f2 = abssq(fsr, fsi);
      h2 = f2 * (w * w) + g2;
    } else {
      w = 1;
      fsr = mixed_default.rdivRe(fr, fi, u);
      fsi = mixed_default.rdivIm(fr, fi, u);
      f2 = abssq(fsr, fsi);
      h2 = f2 + g2;
    }
    if (f2 >= h2 * SAFMIN) {
      cc = Math.sqrt(f2 / h2);
      rr = mixed_default.rdivRe(fsr, fsi, cc);
      ri = mixed_default.rdivIm(fsr, fsi, cc);
      if (f2 > RTMIN && h2 < RTMAX_QTR * 2) {
        t0 = Math.sqrt(f2 * h2);
        t1 = mixed_default.rdivRe(fsr, fsi, t0);
        t2 = mixed_default.rdivIm(fsr, fsi, t0);
        sr = gsr * t1 - ngsi * t2;
        si = gsr * t2 + ngsi * t1;
      } else {
        t0 = mixed_default.rdivRe(rr, ri, h2);
        t1 = mixed_default.rdivIm(rr, ri, h2);
        sr = gsr * t0 - ngsi * t1;
        si = gsr * t1 + ngsi * t0;
      }
    } else {
      d = Math.sqrt(f2 * h2);
      cc = f2 / d;
      if (cc >= SAFMIN) {
        rr = mixed_default.rdivRe(fsr, fsi, cc);
        ri = mixed_default.rdivIm(fsr, fsi, cc);
      } else {
        t0 = h2 / d;
        rr = mixed_default.rmulRe(t0, fsr, fsi);
        ri = mixed_default.rmulIm(t0, fsr, fsi);
      }
      t0 = mixed_default.rdivRe(fsr, fsi, d);
      t1 = mixed_default.rdivIm(fsr, fsi, d);
      sr = gsr * t0 - ngsi * t1;
      si = gsr * t1 + ngsi * t0;
    }
    cc *= w;
    t0 = rr;
    rr = mixed_default.rmulRe(u, t0, ri);
    ri = mixed_default.rmulIm(u, t0, ri);
  }
  c[offsetC] = cc;
  Sv[oS] = sr;
  Sv[oS + 1] = si;
  Rv[oR] = rr;
  Rv[oR + 1] = ri;
}
var base_default36 = zlartg;

// ../../../../../blahpack/lib/lapack/zlaset/lib/base.js
function zlaset(uplo, M5, N, alpha, beta, A, strideA1, strideA2, offsetA) {
  let idx, i, j;
  const alphaRe = real(alpha);
  const alphaIm = imag(alpha);
  const betaRe = real(beta);
  const betaIm = imag(beta);
  const Av = reinterpret(A, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const oA = offsetA * 2;
  const mn = Math.min(M5, N);
  if (uplo === "upper") {
    for (j = 1; j < N; j++) {
      idx = oA + j * sa2;
      for (i = 0; i < Math.min(j, M5); i++) {
        Av[idx] = alphaRe;
        Av[idx + 1] = alphaIm;
        idx += sa1;
      }
    }
    idx = oA;
    for (i = 0; i < mn; i++) {
      Av[idx] = betaRe;
      Av[idx + 1] = betaIm;
      idx += sa1 + sa2;
    }
  } else if (uplo === "lower") {
    for (j = 0; j < Math.min(M5, N); j++) {
      idx = oA + (j + 1) * sa1 + j * sa2;
      for (i = j + 1; i < M5; i++) {
        Av[idx] = alphaRe;
        Av[idx + 1] = alphaIm;
        idx += sa1;
      }
    }
    idx = oA;
    for (i = 0; i < mn; i++) {
      Av[idx] = betaRe;
      Av[idx + 1] = betaIm;
      idx += sa1 + sa2;
    }
  } else {
    for (j = 0; j < N; j++) {
      idx = oA + j * sa2;
      for (i = 0; i < M5; i++) {
        Av[idx] = alphaRe;
        Av[idx + 1] = alphaIm;
        idx += sa1;
      }
    }
    idx = oA;
    for (i = 0; i < mn; i++) {
      Av[idx] = betaRe;
      Av[idx + 1] = betaIm;
      idx += sa1 + sa2;
    }
  }
  return A;
}
var base_default37 = zlaset;

// ../../../../../blahpack/lib/lapack/zrot/lib/base.js
function zrot(N, x, strideX, offsetX, y, strideY, offsetY, c, s) {
  let stemp_r, stemp_i, cxr, cxi, cyr, cyi, ix, iy, i;
  if (N <= 0) {
    return y;
  }
  const sr = s[0];
  const si = s[1];
  const nsi = -si;
  const cxv = reinterpret(x, 0);
  const cyv = y === x ? cxv : reinterpret(y, 0);
  const sx = strideX * 2;
  const sy = strideY * 2;
  ix = offsetX * 2;
  iy = offsetY * 2;
  for (i = 0; i < N; i++) {
    cxr = cxv[ix];
    cxi = cxv[ix + 1];
    cyr = cyv[iy];
    cyi = cyv[iy + 1];
    stemp_r = mixed_default.rmulRe(c, cxr, cxi) + (sr * cyr - si * cyi);
    stemp_i = mixed_default.rmulIm(c, cxr, cxi) + (sr * cyi + si * cyr);
    cyv[iy] = mixed_default.rmulRe(c, cyr, cyi) - (sr * cxr - nsi * cxi);
    cyv[iy + 1] = mixed_default.rmulIm(c, cyr, cyi) - (sr * cxi + nsi * cxr);
    cxv[ix] = stemp_r;
    cxv[ix + 1] = stemp_i;
    ix += sx;
    iy += sy;
  }
  return y;
}
var base_default38 = zrot;

// ../../../../../blahpack/lib/lapack/zgghrd/lib/base.js
function zgghrd(compq, compz, N, ilo, ihi, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB, Q2, strideQ1, strideQ2, offsetQ, Z, strideZ1, strideZ2, offsetZ) {
  let icompq, icompz, jcol, jrow, ilq, ilz, idx, sr, si, c;
  if (compq === "none") {
    ilq = false;
    icompq = 1;
  } else if (compq === "update") {
    ilq = true;
    icompq = 2;
  } else if (compq === "initialize") {
    ilq = true;
    icompq = 3;
  } else {
    icompq = 0;
  }
  if (compz === "none") {
    ilz = false;
    icompz = 1;
  } else if (compz === "update") {
    ilz = true;
    icompz = 2;
  } else if (compz === "initialize") {
    ilz = true;
    icompz = 3;
  } else {
    icompz = 0;
  }
  if (icompq <= 0) {
    return -1;
  }
  if (icompz <= 0) {
    return -2;
  }
  if (N < 0) {
    return -3;
  }
  const Av = reinterpret(A, 0);
  const Bv = reinterpret(B, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const sb1 = strideB1 * 2;
  const sb2 = strideB2 * 2;
  const oA = offsetA * 2;
  const oB = offsetB * 2;
  const alpha = new import_lib7.default(0, 0);
  const beta = new import_lib7.default(1, 0);
  if (icompq === 3) {
    base_default37("all", N, N, alpha, beta, Q2, strideQ1, strideQ2, offsetQ);
  }
  if (icompz === 3) {
    base_default37("all", N, N, alpha, beta, Z, strideZ1, strideZ2, offsetZ);
  }
  if (N <= 1) {
    return 0;
  }
  for (jcol = 0; jcol < N - 1; jcol++) {
    for (jrow = jcol + 1; jrow < N; jrow++) {
      idx = oB + jrow * sb1 + jcol * sb2;
      Bv[idx] = 0;
      Bv[idx + 1] = 0;
    }
  }
  const f = new import_lib6.default(1);
  const fv = reinterpret(f, 0);
  const g = new import_lib6.default(1);
  const gv = reinterpret(g, 0);
  const cArr = new Float64Array(1);
  const sArr = new import_lib6.default(1);
  const sv = reinterpret(sArr, 0);
  const rArr = new import_lib6.default(1);
  const rv = reinterpret(rArr, 0);
  const s = new Float64Array(2);
  for (jcol = ilo - 1; jcol <= ihi - 3; jcol++) {
    for (jrow = ihi - 1; jrow >= jcol + 2; jrow--) {
      idx = oA + (jrow - 1) * sa1 + jcol * sa2;
      fv[0] = Av[idx];
      fv[1] = Av[idx + 1];
      idx = oA + jrow * sa1 + jcol * sa2;
      gv[0] = Av[idx];
      gv[1] = Av[idx + 1];
      base_default36(f, 0, g, 0, cArr, 0, sArr, 0, rArr, 0);
      c = cArr[0];
      sr = sv[0];
      si = sv[1];
      idx = oA + (jrow - 1) * sa1 + jcol * sa2;
      Av[idx] = rv[0];
      Av[idx + 1] = rv[1];
      idx = oA + jrow * sa1 + jcol * sa2;
      Av[idx] = 0;
      Av[idx + 1] = 0;
      s[0] = sr;
      s[1] = si;
      base_default38(N - (jcol + 1), A, strideA2, offsetA + (jrow - 1) * strideA1 + (jcol + 1) * strideA2, A, strideA2, offsetA + jrow * strideA1 + (jcol + 1) * strideA2, c, s);
      base_default38(N + 1 - jrow, B, strideB2, offsetB + (jrow - 1) * strideB1 + (jrow - 1) * strideB2, B, strideB2, offsetB + jrow * strideB1 + (jrow - 1) * strideB2, c, s);
      if (ilq) {
        s[0] = sr;
        s[1] = -si;
        base_default38(N, Q2, strideQ1, offsetQ + (jrow - 1) * strideQ2, Q2, strideQ1, offsetQ + jrow * strideQ2, c, s);
      }
      idx = oB + jrow * sb1 + jrow * sb2;
      fv[0] = Bv[idx];
      fv[1] = Bv[idx + 1];
      idx = oB + jrow * sb1 + (jrow - 1) * sb2;
      gv[0] = Bv[idx];
      gv[1] = Bv[idx + 1];
      base_default36(f, 0, g, 0, cArr, 0, sArr, 0, rArr, 0);
      c = cArr[0];
      sr = sv[0];
      si = sv[1];
      idx = oB + jrow * sb1 + jrow * sb2;
      Bv[idx] = rv[0];
      Bv[idx + 1] = rv[1];
      idx = oB + jrow * sb1 + (jrow - 1) * sb2;
      Bv[idx] = 0;
      Bv[idx + 1] = 0;
      s[0] = sr;
      s[1] = si;
      base_default38(ihi, A, strideA1, offsetA + jrow * strideA2, A, strideA1, offsetA + (jrow - 1) * strideA2, c, s);
      base_default38(jrow, B, strideB1, offsetB + jrow * strideB2, B, strideB1, offsetB + (jrow - 1) * strideB2, c, s);
      if (ilz) {
        base_default38(N, Z, strideZ1, offsetZ + jrow * strideZ2, Z, strideZ1, offsetZ + (jrow - 1) * strideZ2, c, s);
      }
    }
  }
  return 0;
}
var base_default39 = zgghrd;

// ../../../../../blahpack/lib/lapack/zhgeqz/lib/base.js
var import_lib9 = __toESM(require_lib60(), 1);
var import_lib10 = __toESM(require_lib38(), 1);

// ../../../../../blahpack/lib/lapack/zlanhs/lib/base.js
function zlanhs(norm, N, A, strideA1, strideA2, offsetA, WORK, strideWork, offsetWork) {
  const scaleOut = new Float64Array(1);
  const sumsq = new Float64Array(1);
  let value, scale2, sum, lim, aij, wi, i, j;
  const Av = reinterpret(A, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const oA = offsetA * 2;
  if (norm === "max") {
    value = 0;
    for (j = 0; j < N; j++) {
      lim = Math.min(N, j + 2);
      aij = oA + j * sa2;
      for (i = 0; i < lim; i++) {
        sum = hypot(Av[aij], Av[aij + 1]);
        if (value < sum || sum !== sum) {
          value = sum;
        }
        aij += sa1;
      }
    }
  } else if (norm === "one-norm") {
    value = 0;
    for (j = 0; j < N; j++) {
      sum = 0;
      lim = Math.min(N, j + 2);
      aij = oA + j * sa2;
      for (i = 0; i < lim; i++) {
        sum += hypot(Av[aij], Av[aij + 1]);
        aij += sa1;
      }
      if (value < sum || sum !== sum) {
        value = sum;
      }
    }
  } else if (norm === "inf-norm") {
    for (i = 0; i < N; i++) {
      WORK[offsetWork + i * strideWork] = 0;
    }
    for (j = 0; j < N; j++) {
      lim = Math.min(N, j + 2);
      aij = oA + j * sa2;
      wi = offsetWork;
      for (i = 0; i < lim; i++) {
        WORK[wi] += hypot(Av[aij], Av[aij + 1]);
        aij += sa1;
        wi += strideWork;
      }
    }
    value = 0;
    for (i = 0; i < N; i++) {
      sum = WORK[offsetWork + i * strideWork];
      if (value < sum || sum !== sum) {
        value = sum;
      }
    }
  } else if (norm === "frobenius") {
    scale2 = 0;
    sum = 1;
    for (j = 0; j < N; j++) {
      lim = Math.min(N, j + 2);
      scaleOut[0] = scale2;
      sumsq[0] = sum;
      base_default2(lim, A, strideA1, offsetA + j * strideA2, scaleOut, sumsq);
      scale2 = scaleOut[0];
      sum = sumsq[0];
    }
    value = scale2 * Math.sqrt(sum);
  } else {
    value = 0;
  }
  return value;
}
var base_default40 = zlanhs;

// ../../../../../blahpack/lib/cmplx.js
var import_lib8 = __toESM(require_lib38(), 1);
var DIV_SCRATCH = new Float64Array(2);
var SQRT_SMALL = 4909093465297727e-106;
var SQRT_BIG = 3273390607896142e135;
var SQRT_UP = 4149515568880993e165;
var SQRT_DOWN = 2409919865102884e-196;
var SQRT_UP_ROOT = 2037035976334486e75;
var SQRT_DOWN_ROOT = 4909093465297727e-106;
function cabsAt(arr, idx) {
  return hypot(arr[idx], arr[idx + 1]);
}
function cabs2(z) {
  return hypot(real(z), imag(z));
}
function cabs1At(arr, idx) {
  return Math.abs(arr[idx]) + Math.abs(arr[idx + 1]);
}
function cmulAt(out, oi, a, ai, b, bi) {
  const ar = a[ai];
  const aim = a[ai + 1];
  const br = b[bi];
  const bim = b[bi + 1];
  out[oi] = ar * br - aim * bim;
  out[oi + 1] = ar * bim + aim * br;
}
function cdivTo(out, oo, ar, ai, br, bi) {
  let r;
  let d;
  if (Math.abs(bi) <= Math.abs(br)) {
    r = bi / br;
    d = br + bi * r;
    out[oo] = (ar + ai * r) / d;
    out[oo + 1] = (ai - ar * r) / d;
  } else {
    r = br / bi;
    d = bi + br * r;
    out[oo] = (ar * r + ai) / d;
    out[oo + 1] = (ai * r - ar) / d;
  }
  return out;
}
function cdivAt(out, oi, a, ai, b, bi) {
  return cdivTo(out, oi, a[ai], a[ai + 1], b[bi], b[bi + 1]);
}
function csqrtStore(out, oo, re, im, t) {
  const o = Math.abs(im) / (2 * t);
  const negIm = im < 0 || im === 0 && 1 / im < 0;
  if (re > 0 || re === 0 && 1 / re > 0) {
    out[oo] = t;
    out[oo + 1] = negIm ? -o : o;
  } else {
    out[oo] = o;
    out[oo + 1] = negIm ? -t : t;
  }
  return out;
}
function csqrtSpecial(out, oo, re, im) {
  const ax = Math.abs(re);
  const ay = Math.abs(im);
  const negIm = im < 0 || im === 0 && 1 / im < 0;
  if (ay === Infinity) {
    out[oo] = Infinity;
    out[oo + 1] = im;
    return out;
  }
  if (re !== re) {
    out[oo] = NaN;
    out[oo + 1] = NaN;
    return out;
  }
  if (ax === Infinity) {
    if (re > 0) {
      out[oo] = Infinity;
      out[oo + 1] = im === im ? negIm ? -0 : 0 : im;
    } else {
      out[oo] = im === im ? 0 : NaN;
      out[oo + 1] = negIm ? -Infinity : Infinity;
    }
    return out;
  }
  if (im !== im) {
    out[oo] = NaN;
    out[oo + 1] = NaN;
    return out;
  }
  if (ax === 0 && ay === 0) {
    out[oo] = 0;
    out[oo + 1] = im;
    return out;
  }
  let k = SQRT_UP;
  let kr = SQRT_DOWN_ROOT;
  if (Math.max(ax, ay) > SQRT_BIG) {
    k = SQRT_DOWN;
    kr = SQRT_UP_ROOT;
  }
  const xs = re * k;
  const ys = im * k;
  return csqrtStore(out, oo, re, im, Math.sqrt((Math.abs(xs) + Math.sqrt(fmaSquare(xs, ys * ys))) * 0.5) * kr);
}
function csqrtTo(out, oo, re, im) {
  const ax = Math.abs(re);
  const m = Math.max(ax, Math.abs(im));
  if (!(m >= SQRT_SMALL && m <= SQRT_BIG)) {
    return csqrtSpecial(out, oo, re, im);
  }
  return csqrtStore(out, oo, re, im, Math.sqrt((ax + Math.sqrt(fmaSquare(re, im * im))) * 0.5));
}
function cdiv(a, b) {
  const q = cdivTo(DIV_SCRATCH, 0, real(a), imag(a), real(b), imag(b));
  return new import_lib8.default(q[0], q[1]);
}
function cmul(z1, z2) {
  return new import_lib8.default(z1.re * z2.re - z1.im * z2.im, z1.re * z2.im + z1.im * z2.re);
}
function cadd(z1, z2) {
  return new import_lib8.default(z1.re + z2.re, z1.im + z2.im);
}
function csub(z1, z2) {
  return new import_lib8.default(z1.re - z2.re, z1.im - z2.im);
}
function cneg(z) {
  return new import_lib8.default(-z.re, -z.im);
}
function conj(z) {
  return new import_lib8.default(z.re, -z.im);
}
function cabs22(z) {
  return z.re * z.re + z.im * z.im;
}
var cmplx_default = {
  "mul": cmul,
  "add": cadd,
  "div": cdiv,
  "sub": csub,
  "neg": cneg,
  "abs": cabs2,
  "abs2": cabs22,
  "conj": conj,
  "real": real,
  "imag": imag,
  "absAt": cabsAt,
  "abs1At": cabs1At,
  "mulAt": cmulAt,
  "divAt": cdivAt,
  "divTo": cdivTo,
  "sqrtTo": csqrtTo
};

// ../../../../../blahpack/lib/lapack/zhgeqz/lib/base.js
var ZERO3 = 0;
var ONE5 = 1;
var HALF3 = 0.5;
var CDIV = new Float64Array(2);
var ZLADIV_X = new import_lib9.default(1);
var ZLADIV_Y = new import_lib9.default(1);
var ZLADIV_OUT = new import_lib9.default(1);
var ZLADIV_Xv = reinterpret(ZLADIV_X, 0);
var ZLADIV_Yv = reinterpret(ZLADIV_Y, 0);
var ZLADIV_OUTv = reinterpret(ZLADIV_OUT, 0);
function zhgeqz(job, compq, compz, N, ilo, ihi, H, strideH1, strideH2, offsetH, T, strideT1, strideT2, offsetT, ALPHA, strideALPHA, offsetALPHA, BETA, strideBETA, offsetBETA, Q2, strideQ1, strideQ2, offsetQ, Z, strideZ1, strideZ2, offsetZ, WORK, strideWork, offsetWork, RWORK, strideRWork, offsetRWork) {
  let ilazro;
  let ifrstm;
  let ilastm;
  let istart;
  let ilschr;
  let ilazr2;
  let ifirst;
  let signbc;
  let ctemp2;
  let ctemp3;
  let eshift;
  let ascale;
  let bscale;
  let safmin;
  const ALPHAv = reinterpret(ALPHA, 0);
  let jiter, tempr, temp2;
  let shift;
  let abi22;
  let abi12;
  let ctemp;
  let iiter;
  let ilast;
  const BETAv = reinterpret(BETA, 0);
  let done, absb, info = NaN, temp;
  let atol;
  let btol;
  let ad11;
  let ad12;
  let ad21;
  let ad22;
  let u12;
  let ilq;
  let ilz;
  let ulp;
  let sh1;
  let sh2;
  let sq1;
  let sq2;
  let st1;
  let st2;
  let sz1;
  let sz2;
  let rq1;
  let rz1;
  let cArr;
  let sArr;
  let fv, gv;
  let rArr;
  let sv;
  let rv;
  const oAL = offsetALPHA * 2;
  const oBE = offsetBETA * 2;
  const sAL = strideALPHA * 2;
  const sBE = strideBETA * 2;
  const Hv = reinterpret(H, 0);
  const Tv = reinterpret(T, 0);
  const Qv = reinterpret(Q2, 0);
  const Zv = reinterpret(Z, 0);
  const oH = offsetH * 2;
  const oT = offsetT * 2;
  let j;
  let c;
  let s;
  let f;
  let g;
  let x;
  let y;
  sh1 = strideH1 * 2;
  sh2 = strideH2 * 2;
  st1 = strideT1 * 2;
  st2 = strideT2 * 2;
  sq1 = strideQ1 * 2;
  sq2 = strideQ2 * 2;
  sz1 = strideZ1 * 2;
  sz2 = strideZ2 * 2;
  ilschr = job === "schur";
  ilq = compq === "update" || compq === "initialize";
  ilz = compz === "update" || compz === "initialize";
  rq1 = strideQ1;
  rz1 = strideZ1;
  f = new import_lib9.default(1);
  fv = reinterpret(f, 0);
  g = new import_lib9.default(1);
  gv = reinterpret(g, 0);
  cArr = new Float64Array(1);
  sArr = new import_lib9.default(1);
  sv = reinterpret(sArr, 0);
  rArr = new import_lib9.default(1);
  rv = reinterpret(rArr, 0);
  s = new Float64Array(2);
  signbc = new Float64Array(2);
  ctemp = new Float64Array(2);
  ctemp2 = new Float64Array(2);
  ctemp3 = new Float64Array(2);
  eshift = new Float64Array(2);
  shift = new Float64Array(2);
  ad11 = new Float64Array(2);
  ad12 = new Float64Array(2);
  ad21 = new Float64Array(2);
  ad22 = new Float64Array(2);
  u12 = new Float64Array(2);
  abi22 = new Float64Array(2);
  abi12 = new Float64Array(2);
  x = new Float64Array(2);
  y = new Float64Array(2);
  if (compq === "initialize") {
    base_default37(
      "all",
      N,
      N,
      new import_lib10.default(0, 0),
      new import_lib10.default(1, 0),
      Q2,
      strideQ1,
      strideQ2,
      offsetQ
    );
  }
  if (compz === "initialize") {
    base_default37(
      "all",
      N,
      N,
      new import_lib10.default(0, 0),
      new import_lib10.default(1, 0),
      Z,
      strideZ1,
      strideZ2,
      offsetZ
    );
  }
  const in0 = ihi + 1 - ilo;
  safmin = base_default("safe-minimum");
  ulp = base_default("epsilon") * base_default("base");
  const anorm = base_default40("frobenius", in0, H, strideH1, strideH2, offsetH + (ilo - 1) * strideH1 + (ilo - 1) * strideH2, RWORK, strideRWork, offsetRWork);
  const bnorm = base_default40("frobenius", in0, T, strideT1, strideT2, offsetT + (ilo - 1) * strideT1 + (ilo - 1) * strideT2, RWORK, strideRWork, offsetRWork);
  atol = Math.max(safmin, ulp * anorm);
  btol = Math.max(safmin, ulp * bnorm);
  ascale = ONE5 / Math.max(safmin, anorm);
  bscale = ONE5 / Math.max(safmin, bnorm);
  for (j = ihi; j < N; j++) {
    absb = cabs3(Tv, oT + j * st1 + j * st2);
    if (absb > safmin) {
      cmplx_default.divTo(signbc, 0, Tv[oT + j * st1 + j * st2], Tv[oT + j * st1 + j * st2 + 1], absb, 0);
      signbc[1] = -signbc[1];
      Tv[oT + j * st1 + j * st2] = absb;
      Tv[oT + j * st1 + j * st2 + 1] = ZERO3;
      if (ilschr) {
        base_default13(j, new import_lib10.default(signbc[0], signbc[1]), T, strideT1, offsetT + j * strideT2);
        base_default13(j + 1, new import_lib10.default(signbc[0], signbc[1]), H, strideH1, offsetH + j * strideH2);
      } else {
        base_default13(1, new import_lib10.default(signbc[0], signbc[1]), H, strideH1, offsetH + j * strideH1 + j * strideH2);
      }
      if (ilz) {
        base_default13(N, new import_lib10.default(signbc[0], signbc[1]), Z, strideZ1, offsetZ + j * strideZ2);
      }
    } else {
      Tv[oT + j * st1 + j * st2] = ZERO3;
      Tv[oT + j * st1 + j * st2 + 1] = ZERO3;
    }
    ALPHAv[oAL + j * sAL] = Hv[oH + j * sh1 + j * sh2];
    ALPHAv[oAL + j * sAL + 1] = Hv[oH + j * sh1 + j * sh2 + 1];
    BETAv[oBE + j * sBE] = Tv[oT + j * st1 + j * st2];
    BETAv[oBE + j * sBE + 1] = Tv[oT + j * st1 + j * st2 + 1];
  }
  if (ihi < ilo) {
    return setEigenvaluesBelow();
  }
  ilast = ihi - 1;
  if (ilschr) {
    ifrstm = 0;
    ilastm = N - 1;
  } else {
    ifrstm = ilo - 1;
    ilastm = ihi - 1;
  }
  iiter = 0;
  eshift[0] = ZERO3;
  eshift[1] = ZERO3;
  const maxit = 30 * (ihi - ilo + 1);
  done = false;
  for (jiter = 1; jiter <= maxit; jiter++) {
    if (ilast === ilo - 1) {
      deflateAndExtract();
      if (done) {
        return info;
      }
      continue;
    }
    if (cabs1At2(Hv, oH + ilast * sh1 + (ilast - 1) * sh2) <= Math.max(safmin, ulp * (cabs1At2(Hv, oH + ilast * sh1 + ilast * sh2) + cabs1At2(Hv, oH + (ilast - 1) * sh1 + (ilast - 1) * sh2)))) {
      Hv[oH + ilast * sh1 + (ilast - 1) * sh2] = ZERO3;
      Hv[oH + ilast * sh1 + (ilast - 1) * sh2 + 1] = ZERO3;
      deflateAndExtract();
      if (done) {
        return info;
      }
      continue;
    }
    if (cabs3(Tv, oT + ilast * st1 + ilast * st2) <= btol) {
      Tv[oT + ilast * st1 + ilast * st2] = ZERO3;
      Tv[oT + ilast * st1 + ilast * st2 + 1] = ZERO3;
      handleZeroTdiag();
      if (done) {
        return info;
      }
      continue;
    }
    if (!scanAndProcess()) {
      info = 2 * N + 1;
      return info;
    }
    if (done) {
      return info;
    }
  }
  info = ilast + 1;
  return info;
  function setEigenvaluesBelow() {
    let jj, ab;
    for (jj = 0; jj < ilo - 1; jj++) {
      ab = cabs3(Tv, oT + jj * st1 + jj * st2);
      if (ab > safmin) {
        cmplx_default.divTo(signbc, 0, Tv[oT + jj * st1 + jj * st2], Tv[oT + jj * st1 + jj * st2 + 1], ab, 0);
        signbc[1] = -signbc[1];
        Tv[oT + jj * st1 + jj * st2] = ab;
        Tv[oT + jj * st1 + jj * st2 + 1] = ZERO3;
        if (ilschr) {
          base_default13(jj, new import_lib10.default(signbc[0], signbc[1]), T, strideT1, offsetT + jj * strideT2);
          base_default13(jj + 1, new import_lib10.default(signbc[0], signbc[1]), H, strideH1, offsetH + jj * strideH2);
        } else {
          base_default13(1, new import_lib10.default(signbc[0], signbc[1]), H, strideH1, offsetH + jj * strideH1 + jj * strideH2);
        }
        if (ilz) {
          base_default13(N, new import_lib10.default(signbc[0], signbc[1]), Z, strideZ1, offsetZ + jj * strideZ2);
        }
      } else {
        Tv[oT + jj * st1 + jj * st2] = ZERO3;
        Tv[oT + jj * st1 + jj * st2 + 1] = ZERO3;
      }
      ALPHAv[oAL + jj * sAL] = Hv[oH + jj * sh1 + jj * sh2];
      ALPHAv[oAL + jj * sAL + 1] = Hv[oH + jj * sh1 + jj * sh2 + 1];
      BETAv[oBE + jj * sBE] = Tv[oT + jj * st1 + jj * st2];
      BETAv[oBE + jj * sBE + 1] = Tv[oT + jj * st1 + jj * st2 + 1];
    }
    return 0;
  }
  function handleZeroTdiag() {
    const idx1 = oH + ilast * sh1 + ilast * sh2;
    fv[0] = Hv[idx1];
    fv[1] = Hv[idx1 + 1];
    const idx2 = oH + ilast * sh1 + (ilast - 1) * sh2;
    gv[0] = Hv[idx2];
    gv[1] = Hv[idx2 + 1];
    base_default36(f, 0, g, 0, cArr, 0, sArr, 0, rArr, 0);
    c = cArr[0];
    s[0] = sv[0];
    s[1] = sv[1];
    Hv[idx1] = rv[0];
    Hv[idx1 + 1] = rv[1];
    Hv[idx2] = ZERO3;
    Hv[idx2 + 1] = ZERO3;
    base_default38(
      ilast - ifrstm,
      H,
      strideH1,
      offsetH + ifrstm * strideH1 + ilast * strideH2,
      H,
      strideH1,
      offsetH + ifrstm * strideH1 + (ilast - 1) * strideH2,
      c,
      s
    );
    base_default38(
      ilast - ifrstm,
      T,
      strideT1,
      offsetT + ifrstm * strideT1 + ilast * strideT2,
      T,
      strideT1,
      offsetT + ifrstm * strideT1 + (ilast - 1) * strideT2,
      c,
      s
    );
    if (ilz) {
      base_default38(
        N,
        Z,
        rz1,
        offsetZ + ilast * strideZ2,
        Z,
        rz1,
        offsetZ + (ilast - 1) * strideZ2,
        c,
        s
      );
    }
    deflateAndExtract();
  }
  function deflateAndExtract() {
    let idx;
    const ab = cabs3(Tv, oT + ilast * st1 + ilast * st2);
    if (ab > safmin) {
      cmplx_default.divTo(signbc, 0, Tv[oT + ilast * st1 + ilast * st2], Tv[oT + ilast * st1 + ilast * st2 + 1], ab, 0);
      signbc[1] = -signbc[1];
      Tv[oT + ilast * st1 + ilast * st2] = ab;
      Tv[oT + ilast * st1 + ilast * st2 + 1] = ZERO3;
      if (ilschr) {
        base_default13(ilast - ifrstm, new import_lib10.default(signbc[0], signbc[1]), T, strideT1, offsetT + ifrstm * strideT1 + ilast * strideT2);
        base_default13(ilast + 1 - ifrstm, new import_lib10.default(signbc[0], signbc[1]), H, strideH1, offsetH + ifrstm * strideH1 + ilast * strideH2);
      } else {
        base_default13(1, new import_lib10.default(signbc[0], signbc[1]), H, strideH1, offsetH + ilast * strideH1 + ilast * strideH2);
      }
      if (ilz) {
        base_default13(N, new import_lib10.default(signbc[0], signbc[1]), Z, strideZ1, offsetZ + ilast * strideZ2);
      }
    } else {
      Tv[oT + ilast * st1 + ilast * st2] = ZERO3;
      Tv[oT + ilast * st1 + ilast * st2 + 1] = ZERO3;
    }
    idx = oH + ilast * sh1 + ilast * sh2;
    ALPHAv[oAL + ilast * sAL] = Hv[idx];
    ALPHAv[oAL + ilast * sAL + 1] = Hv[idx + 1];
    idx = oT + ilast * st1 + ilast * st2;
    BETAv[oBE + ilast * sBE] = Tv[idx];
    BETAv[oBE + ilast * sBE + 1] = Tv[idx + 1];
    ilast -= 1;
    if (ilast < ilo - 1) {
      info = setEigenvaluesBelow();
      done = true;
      return;
    }
    iiter = 0;
    eshift[0] = ZERO3;
    eshift[1] = ZERO3;
    if (!ilschr) {
      ilastm = ilast;
      if (ifrstm > ilast) {
        ifrstm = ilo - 1;
      }
    }
  }
  function scanAndProcess() {
    let found, jj;
    found = false;
    for (jj = ilast - 1; jj >= ilo - 1; jj--) {
      if (jj === ilo - 1) {
        ilazro = true;
      } else if (cabs1At2(Hv, oH + jj * sh1 + (jj - 1) * sh2) <= Math.max(safmin, ulp * (cabs1At2(Hv, oH + jj * sh1 + jj * sh2) + cabs1At2(Hv, oH + (jj - 1) * sh1 + (jj - 1) * sh2)))) {
        Hv[oH + jj * sh1 + (jj - 1) * sh2] = ZERO3;
        Hv[oH + jj * sh1 + (jj - 1) * sh2 + 1] = ZERO3;
        ilazro = true;
      } else {
        ilazro = false;
      }
      if (cabs3(Tv, oT + jj * st1 + jj * st2) < btol) {
        Tv[oT + jj * st1 + jj * st2] = ZERO3;
        Tv[oT + jj * st1 + jj * st2 + 1] = ZERO3;
        ilazr2 = false;
        if (!ilazro) {
          if (cabs1At2(Hv, oH + jj * sh1 + (jj - 1) * sh2) * (ascale * cabs1At2(Hv, oH + (jj + 1) * sh1 + jj * sh2)) <= cabs1At2(Hv, oH + jj * sh1 + jj * sh2) * (ascale * atol)) {
            ilazr2 = true;
          }
        }
        if (ilazro || ilazr2) {
          found = handleBothTestsPass(jj);
          if (found) {
            return true;
          }
          handleZeroTdiag();
          return true;
        }
        chaseZeroToBottom(jj);
        handleZeroTdiag();
        return true;
      }
      if (ilazro) {
        ifirst = jj;
        doQZStep();
        return true;
      }
    }
    return false;
  }
  function handleBothTestsPass(jj) {
    let idx1, idx2, t1r, t1i, kk;
    for (kk = jj; kk <= ilast - 1; kk++) {
      idx1 = oH + kk * sh1 + kk * sh2;
      fv[0] = Hv[idx1];
      fv[1] = Hv[idx1 + 1];
      idx2 = oH + (kk + 1) * sh1 + kk * sh2;
      gv[0] = Hv[idx2];
      gv[1] = Hv[idx2 + 1];
      base_default36(f, 0, g, 0, cArr, 0, sArr, 0, rArr, 0);
      c = cArr[0];
      s[0] = sv[0];
      s[1] = sv[1];
      Hv[idx1] = rv[0];
      Hv[idx1 + 1] = rv[1];
      Hv[idx2] = ZERO3;
      Hv[idx2 + 1] = ZERO3;
      base_default38(
        ilastm - kk,
        H,
        strideH2,
        offsetH + kk * strideH1 + (kk + 1) * strideH2,
        H,
        strideH2,
        offsetH + (kk + 1) * strideH1 + (kk + 1) * strideH2,
        c,
        s
      );
      base_default38(
        ilastm - kk,
        T,
        strideT2,
        offsetT + kk * strideT1 + (kk + 1) * strideT2,
        T,
        strideT2,
        offsetT + (kk + 1) * strideT1 + (kk + 1) * strideT2,
        c,
        s
      );
      if (ilq) {
        s[1] = -s[1];
        base_default38(
          N,
          Q2,
          rq1,
          offsetQ + kk * strideQ2,
          Q2,
          rq1,
          offsetQ + (kk + 1) * strideQ2,
          c,
          s
        );
        s[1] = -s[1];
      }
      if (ilazr2) {
        idx1 = oH + kk * sh1 + (kk - 1) * sh2;
        t1r = Hv[idx1];
        t1i = Hv[idx1 + 1];
        Hv[idx1] = mixed_default.rmulRe(c, t1r, t1i);
        Hv[idx1 + 1] = mixed_default.rmulIm(c, t1r, t1i);
      }
      ilazr2 = false;
      if (cabs1At2(Tv, oT + (kk + 1) * st1 + (kk + 1) * st2) >= btol) {
        if (kk + 1 >= ilast) {
          deflateAndExtract();
          return true;
        }
        ifirst = kk + 1;
        doQZStep();
        return true;
      }
      Tv[oT + (kk + 1) * st1 + (kk + 1) * st2] = ZERO3;
      Tv[oT + (kk + 1) * st1 + (kk + 1) * st2 + 1] = ZERO3;
    }
    return false;
  }
  function chaseZeroToBottom(jj) {
    let idx1, idx2, kk;
    for (kk = jj; kk <= ilast - 1; kk++) {
      idx1 = oT + kk * st1 + (kk + 1) * st2;
      fv[0] = Tv[idx1];
      fv[1] = Tv[idx1 + 1];
      idx2 = oT + (kk + 1) * st1 + (kk + 1) * st2;
      gv[0] = Tv[idx2];
      gv[1] = Tv[idx2 + 1];
      base_default36(f, 0, g, 0, cArr, 0, sArr, 0, rArr, 0);
      c = cArr[0];
      s[0] = sv[0];
      s[1] = sv[1];
      Tv[idx1] = rv[0];
      Tv[idx1 + 1] = rv[1];
      Tv[idx2] = ZERO3;
      Tv[idx2 + 1] = ZERO3;
      if (kk < ilastm - 1) {
        base_default38(
          ilastm - kk - 1,
          T,
          strideT2,
          offsetT + kk * strideT1 + (kk + 2) * strideT2,
          T,
          strideT2,
          offsetT + (kk + 1) * strideT1 + (kk + 2) * strideT2,
          c,
          s
        );
      }
      base_default38(
        ilastm - kk + 2,
        H,
        strideH2,
        offsetH + kk * strideH1 + (kk - 1) * strideH2,
        H,
        strideH2,
        offsetH + (kk + 1) * strideH1 + (kk - 1) * strideH2,
        c,
        s
      );
      if (ilq) {
        s[1] = -s[1];
        base_default38(
          N,
          Q2,
          rq1,
          offsetQ + kk * strideQ2,
          Q2,
          rq1,
          offsetQ + (kk + 1) * strideQ2,
          c,
          s
        );
        s[1] = -s[1];
      }
      idx1 = oH + (kk + 1) * sh1 + kk * sh2;
      fv[0] = Hv[idx1];
      fv[1] = Hv[idx1 + 1];
      idx2 = oH + (kk + 1) * sh1 + (kk - 1) * sh2;
      gv[0] = Hv[idx2];
      gv[1] = Hv[idx2 + 1];
      base_default36(f, 0, g, 0, cArr, 0, sArr, 0, rArr, 0);
      c = cArr[0];
      s[0] = sv[0];
      s[1] = sv[1];
      Hv[idx1] = rv[0];
      Hv[idx1 + 1] = rv[1];
      Hv[idx2] = ZERO3;
      Hv[idx2 + 1] = ZERO3;
      base_default38(
        kk + 1 - ifrstm,
        H,
        strideH1,
        offsetH + ifrstm * strideH1 + kk * strideH2,
        H,
        strideH1,
        offsetH + ifrstm * strideH1 + (kk - 1) * strideH2,
        c,
        s
      );
      base_default38(
        kk - ifrstm,
        T,
        strideT1,
        offsetT + ifrstm * strideT1 + kk * strideT2,
        T,
        strideT1,
        offsetT + ifrstm * strideT1 + (kk - 1) * strideT2,
        c,
        s
      );
      if (ilz) {
        base_default38(
          N,
          Z,
          rz1,
          offsetZ + kk * strideZ2,
          Z,
          rz1,
          offsetZ + (kk - 1) * strideZ2,
          c,
          s
        );
      }
    }
  }
  function doQZStep() {
    let divi, divr, t1r, t1i, btr, bti, idx, jj;
    iiter += 1;
    if (!ilschr) {
      ifrstm = ifirst;
    }
    if (iiter % 10 === 0) {
      if (iiter % 20 === 0 && bscale * cabs1At2(Tv, oT + ilast * st1 + ilast * st2) > safmin) {
        divr = mixed_default.rmulRe(bscale, Tv[oT + ilast * st1 + ilast * st2], Tv[oT + ilast * st1 + ilast * st2 + 1]);
        divi = mixed_default.rmulIm(bscale, Tv[oT + ilast * st1 + ilast * st2], Tv[oT + ilast * st1 + ilast * st2 + 1]);
        t1r = mixed_default.rmulRe(ascale, Hv[oH + ilast * sh1 + ilast * sh2], Hv[oH + ilast * sh1 + ilast * sh2 + 1]);
        t1i = mixed_default.rmulIm(ascale, Hv[oH + ilast * sh1 + ilast * sh2], Hv[oH + ilast * sh1 + ilast * sh2 + 1]);
        cmplx_default.divTo(ctemp, 0, t1r, t1i, divr, divi);
        eshift[0] += ctemp[0];
        eshift[1] += ctemp[1];
      } else {
        idx = oT + (ilast - 1) * st1 + (ilast - 1) * st2;
        divr = mixed_default.rmulRe(bscale, Tv[idx], Tv[idx + 1]);
        divi = mixed_default.rmulIm(bscale, Tv[idx], Tv[idx + 1]);
        idx = oH + ilast * sh1 + (ilast - 1) * sh2;
        t1r = mixed_default.rmulRe(ascale, Hv[idx], Hv[idx + 1]);
        t1i = mixed_default.rmulIm(ascale, Hv[idx], Hv[idx + 1]);
        cmplx_default.divTo(ctemp, 0, t1r, t1i, divr, divi);
        eshift[0] += ctemp[0];
        eshift[1] += ctemp[1];
      }
      shift[0] = eshift[0];
      shift[1] = eshift[1];
    } else {
      computeWilkinsonShift();
    }
    istart = ifirst;
    for (jj = ilast - 1; jj >= ifirst + 1; jj--) {
      istart = jj;
      idx = oH + jj * sh1 + jj * sh2;
      btr = mixed_default.rmulRe(bscale, Tv[oT + jj * st1 + jj * st2], Tv[oT + jj * st1 + jj * st2 + 1]);
      bti = mixed_default.rmulIm(bscale, Tv[oT + jj * st1 + jj * st2], Tv[oT + jj * st1 + jj * st2 + 1]);
      t1r = mixed_default.rmulRe(ascale, Hv[idx], Hv[idx + 1]) - (shift[0] * btr - shift[1] * bti);
      t1i = mixed_default.rmulIm(ascale, Hv[idx], Hv[idx + 1]) - (shift[0] * bti + shift[1] * btr);
      temp = Math.abs(t1r) + Math.abs(t1i);
      temp2 = ascale * cabs1At2(Hv, oH + (jj + 1) * sh1 + jj * sh2);
      tempr = Math.max(temp, temp2);
      if (tempr < ONE5 && tempr !== ZERO3) {
        temp /= tempr;
        temp2 /= tempr;
      }
      if (cabs1At2(Hv, oH + jj * sh1 + (jj - 1) * sh2) * temp2 <= temp * atol) {
        break;
      }
    }
    if (jj < ifirst + 1) {
      istart = ifirst;
    }
    idx = oH + istart * sh1 + istart * sh2;
    btr = mixed_default.rmulRe(bscale, Tv[oT + istart * st1 + istart * st2], Tv[oT + istart * st1 + istart * st2 + 1]);
    bti = mixed_default.rmulIm(bscale, Tv[oT + istart * st1 + istart * st2], Tv[oT + istart * st1 + istart * st2 + 1]);
    ctemp[0] = mixed_default.rmulRe(ascale, Hv[idx], Hv[idx + 1]) - (shift[0] * btr - shift[1] * bti);
    ctemp[1] = mixed_default.rmulIm(ascale, Hv[idx], Hv[idx + 1]) - (shift[0] * bti + shift[1] * btr);
    idx = oH + (istart + 1) * sh1 + istart * sh2;
    ctemp2[0] = mixed_default.rmulRe(ascale, Hv[idx], Hv[idx + 1]);
    ctemp2[1] = mixed_default.rmulIm(ascale, Hv[idx], Hv[idx + 1]);
    fv[0] = ctemp[0];
    fv[1] = ctemp[1];
    gv[0] = ctemp2[0];
    gv[1] = ctemp2[1];
    base_default36(f, 0, g, 0, cArr, 0, sArr, 0, rArr, 0);
    c = cArr[0];
    s[0] = sv[0];
    s[1] = sv[1];
    doQZSweep();
  }
  function computeWilkinsonShift() {
    let divr, divi, idx, t1r, t1i, t2r, t2i, tr, ti;
    idx = oT + (ilast - 1) * st1 + ilast * st2;
    t1r = mixed_default.rmulRe(bscale, Tv[idx], Tv[idx + 1]);
    t1i = mixed_default.rmulIm(bscale, Tv[idx], Tv[idx + 1]);
    idx = oT + ilast * st1 + ilast * st2;
    divr = mixed_default.rmulRe(bscale, Tv[idx], Tv[idx + 1]);
    divi = mixed_default.rmulIm(bscale, Tv[idx], Tv[idx + 1]);
    cmplx_default.divTo(u12, 0, t1r, t1i, divr, divi);
    idx = oH + (ilast - 1) * sh1 + (ilast - 1) * sh2;
    t1r = mixed_default.rmulRe(ascale, Hv[idx], Hv[idx + 1]);
    t1i = mixed_default.rmulIm(ascale, Hv[idx], Hv[idx + 1]);
    idx = oT + (ilast - 1) * st1 + (ilast - 1) * st2;
    divr = mixed_default.rmulRe(bscale, Tv[idx], Tv[idx + 1]);
    divi = mixed_default.rmulIm(bscale, Tv[idx], Tv[idx + 1]);
    cmplx_default.divTo(ad11, 0, t1r, t1i, divr, divi);
    idx = oH + ilast * sh1 + (ilast - 1) * sh2;
    t1r = mixed_default.rmulRe(ascale, Hv[idx], Hv[idx + 1]);
    t1i = mixed_default.rmulIm(ascale, Hv[idx], Hv[idx + 1]);
    cmplx_default.divTo(ad21, 0, t1r, t1i, divr, divi);
    idx = oH + (ilast - 1) * sh1 + ilast * sh2;
    t1r = mixed_default.rmulRe(ascale, Hv[idx], Hv[idx + 1]);
    t1i = mixed_default.rmulIm(ascale, Hv[idx], Hv[idx + 1]);
    idx = oT + ilast * st1 + ilast * st2;
    divr = mixed_default.rmulRe(bscale, Tv[idx], Tv[idx + 1]);
    divi = mixed_default.rmulIm(bscale, Tv[idx], Tv[idx + 1]);
    cmplx_default.divTo(ad12, 0, t1r, t1i, divr, divi);
    idx = oH + ilast * sh1 + ilast * sh2;
    t1r = mixed_default.rmulRe(ascale, Hv[idx], Hv[idx + 1]);
    t1i = mixed_default.rmulIm(ascale, Hv[idx], Hv[idx + 1]);
    cmplx_default.divTo(ad22, 0, t1r, t1i, divr, divi);
    abi22[0] = ad22[0] - (u12[0] * ad21[0] - u12[1] * ad21[1]);
    abi22[1] = ad22[1] - (u12[0] * ad21[1] + u12[1] * ad21[0]);
    abi12[0] = ad12[0] - (u12[0] * ad11[0] - u12[1] * ad11[1]);
    abi12[1] = ad12[1] - (u12[0] * ad11[1] + u12[1] * ad11[0]);
    shift[0] = abi22[0];
    shift[1] = abi22[1];
    cmplx_default.sqrtTo(ctemp, 0, abi12[0], abi12[1]);
    cmplx_default.sqrtTo(ctemp2, 0, ad21[0], ad21[1]);
    ctemp3[0] = ctemp[0] * ctemp2[0] - ctemp[1] * ctemp2[1];
    ctemp3[1] = ctemp[0] * ctemp2[1] + ctemp[1] * ctemp2[0];
    temp = Math.abs(ctemp3[0]) + Math.abs(ctemp3[1]);
    if (ctemp3[0] !== ZERO3 || ctemp3[1] !== ZERO3) {
      t1r = ad11[0] - shift[0];
      t1i = ad11[1] - shift[1];
      x[0] = mixed_default.rmulRe(HALF3, t1r, t1i);
      x[1] = mixed_default.rmulIm(HALF3, t1r, t1i);
      temp2 = Math.abs(x[0]) + Math.abs(x[1]);
      temp = Math.max(temp, temp2);
      cmplx_default.divTo(CDIV, 0, x[0], x[1], temp, 0);
      t1r = CDIV[0];
      t1i = CDIV[1];
      tr = t1r * t1r - t1i * t1i;
      ti = t1r * t1i + t1i * t1r;
      cmplx_default.divTo(CDIV, 0, ctemp3[0], ctemp3[1], temp, 0);
      t2r = CDIV[0];
      t2i = CDIV[1];
      divr = t2r * t2r - t2i * t2i;
      divi = t2r * t2i + t2i * t2r;
      tr += divr;
      ti += divi;
      cmplx_default.sqrtTo(y, 0, tr, ti);
      t1r = y[0];
      t1i = y[1];
      y[0] = mixed_default.rmulRe(temp, t1r, t1i);
      y[1] = mixed_default.rmulIm(temp, t1r, t1i);
      if (temp2 > ZERO3) {
        cmplx_default.divTo(CDIV, 0, x[0], x[1], temp2, 0);
        t1r = CDIV[0];
        t1i = CDIV[1];
        if (t1r * y[0] + t1i * y[1] < ZERO3) {
          y[0] = -y[0];
          y[1] = -y[1];
        }
      }
      t1r = x[0] + y[0];
      t1i = x[1] + y[1];
      ZLADIV_Xv[0] = ctemp3[0];
      ZLADIV_Xv[1] = ctemp3[1];
      ZLADIV_Yv[0] = t1r;
      ZLADIV_Yv[1] = t1i;
      base_default16(ZLADIV_X, 0, ZLADIV_Y, 0, ZLADIV_OUT, 0);
      shift[0] -= ctemp3[0] * ZLADIV_OUTv[0] - ctemp3[1] * ZLADIV_OUTv[1];
      shift[1] -= ctemp3[0] * ZLADIV_OUTv[1] + ctemp3[1] * ZLADIV_OUTv[0];
    }
  }
  function doQZSweep() {
    let idx1, idx2, sr, si, p1, p2, p3, p4, jj, kk, mn;
    for (jj = istart; jj <= ilast - 1; jj++) {
      if (jj > istart) {
        idx1 = oH + jj * sh1 + (jj - 1) * sh2;
        fv[0] = Hv[idx1];
        fv[1] = Hv[idx1 + 1];
        idx2 = oH + (jj + 1) * sh1 + (jj - 1) * sh2;
        gv[0] = Hv[idx2];
        gv[1] = Hv[idx2 + 1];
        base_default36(f, 0, g, 0, cArr, 0, sArr, 0, rArr, 0);
        c = cArr[0];
        s[0] = sv[0];
        s[1] = sv[1];
        Hv[idx1] = rv[0];
        Hv[idx1 + 1] = rv[1];
        Hv[idx2] = ZERO3;
        Hv[idx2 + 1] = ZERO3;
      }
      sr = s[0];
      si = s[1];
      p1 = oH + jj * sh1 + jj * sh2;
      p2 = p1 + sh1;
      p3 = oT + jj * st1 + jj * st2;
      p4 = p3 + st1;
      for (kk = jj; kk <= ilastm; kk++) {
        rotPair(Hv, p1, p2, c, sr, si, sr, -si);
        rotPair(Tv, p3, p4, c, sr, si, sr, -si);
        p1 += sh2;
        p2 += sh2;
        p3 += st2;
        p4 += st2;
      }
      if (ilq) {
        p1 = offsetQ * 2 + jj * sq2;
        p2 = p1 + sq2;
        for (kk = 0; kk < N; kk++) {
          rotPair(Qv, p1, p2, c, sr, -si, sr, si);
          p1 += sq1;
          p2 += sq1;
        }
      }
      idx1 = oT + (jj + 1) * st1 + (jj + 1) * st2;
      fv[0] = Tv[idx1];
      fv[1] = Tv[idx1 + 1];
      idx2 = oT + (jj + 1) * st1 + jj * st2;
      gv[0] = Tv[idx2];
      gv[1] = Tv[idx2 + 1];
      base_default36(f, 0, g, 0, cArr, 0, sArr, 0, rArr, 0);
      c = cArr[0];
      s[0] = sv[0];
      s[1] = sv[1];
      Tv[idx1] = rv[0];
      Tv[idx1 + 1] = rv[1];
      Tv[idx2] = ZERO3;
      Tv[idx2 + 1] = ZERO3;
      mn = Math.min(jj + 2, ilast);
      sr = s[0];
      si = s[1];
      p1 = oH + ifrstm * sh1 + (jj + 1) * sh2;
      p2 = p1 - sh2;
      for (kk = ifrstm; kk <= mn; kk++) {
        rotPair(Hv, p1, p2, c, sr, si, sr, -si);
        p1 += sh1;
        p2 += sh1;
      }
      p1 = oT + ifrstm * st1 + (jj + 1) * st2;
      p2 = p1 - st2;
      for (kk = ifrstm; kk <= jj; kk++) {
        rotPair(Tv, p1, p2, c, sr, si, sr, -si);
        p1 += st1;
        p2 += st1;
      }
      if (ilz) {
        p1 = offsetZ * 2 + (jj + 1) * sz2;
        p2 = p1 - sz2;
        for (kk = 0; kk < N; kk++) {
          rotPair(Zv, p1, p2, c, sr, si, sr, -si);
          p1 += sz1;
          p2 += sz1;
        }
      }
    }
  }
}
function rotPair(v, p1, p2, c, ar, ai, br, bi) {
  const v1r = v[p1];
  const v1i = v[p1 + 1];
  const v2r = v[p2];
  const v2i = v[p2 + 1];
  v[p1] = mixed_default.rmulRe(c, v1r, v1i) + (ar * v2r - ai * v2i);
  v[p1 + 1] = mixed_default.rmulIm(c, v1r, v1i) + (ar * v2i + ai * v2r);
  v[p2] = -(br * v1r - bi * v1i) + mixed_default.rmulRe(c, v2r, v2i);
  v[p2 + 1] = -(br * v1i + bi * v1r) + mixed_default.rmulIm(c, v2r, v2i);
}
function cabs1At2(arr, idx) {
  return Math.abs(arr[idx]) + Math.abs(arr[idx + 1]);
}
function cabs3(arr, idx) {
  const re = arr[idx];
  const im = arr[idx + 1];
  return hypot(re, im);
}
var base_default41 = zhgeqz;

// ../../../../../blahpack/lib/lapack/zggbak/lib/base.js
function zggbak(job, side, N, ilo, ihi, LSCALE, strideLSCALE, offsetLSCALE, RSCALE, strideRSCALE, offsetRSCALE, M5, V, strideV1, strideV2, offsetV) {
  let i, k;
  const rightv = side === "right";
  const leftv = side === "left";
  const sv1 = strideV1;
  const sv2 = strideV2;
  const oV = offsetV;
  const sL = strideLSCALE;
  const sR = strideRSCALE;
  const oL = offsetLSCALE;
  const oR = offsetRSCALE;
  if (N === 0) {
    return 0;
  }
  if (M5 === 0) {
    return 0;
  }
  if (job === "none") {
    return 0;
  }
  if (ilo !== ihi) {
    if (job === "scale" || job === "both") {
      if (rightv) {
        for (i = ilo - 1; i <= ihi - 1; i++) {
          base_default9(M5, RSCALE[oR + i * sR], V, sv2, oV + i * sv1);
        }
      }
      if (leftv) {
        for (i = ilo - 1; i <= ihi - 1; i++) {
          base_default9(M5, LSCALE[oL + i * sL], V, sv2, oV + i * sv1);
        }
      }
    }
  }
  if (job === "permute" || job === "both") {
    if (rightv) {
      if (ilo !== 1) {
        for (i = ilo - 2; i >= 0; i--) {
          k = Math.trunc(RSCALE[oR + i * sR]) - 1;
          if (k === i) {
            continue;
          }
          base_default10(M5, V, sv2, oV + i * sv1, V, sv2, oV + k * sv1);
        }
      }
      if (ihi !== N) {
        for (i = ihi; i < N; i++) {
          k = Math.trunc(RSCALE[oR + i * sR]) - 1;
          if (k === i) {
            continue;
          }
          base_default10(M5, V, sv2, oV + i * sv1, V, sv2, oV + k * sv1);
        }
      }
    }
    if (leftv) {
      if (ilo !== 1) {
        for (i = ilo - 2; i >= 0; i--) {
          k = Math.trunc(LSCALE[oL + i * sL]) - 1;
          if (k === i) {
            continue;
          }
          base_default10(M5, V, sv2, oV + i * sv1, V, sv2, oV + k * sv1);
        }
      }
      if (ihi !== N) {
        for (i = ihi; i < N; i++) {
          k = Math.trunc(LSCALE[oL + i * sL]) - 1;
          if (k === i) {
            continue;
          }
          base_default10(M5, V, sv2, oV + i * sv1, V, sv2, oV + k * sv1);
        }
      }
    }
  }
  return 0;
}
var base_default42 = zggbak;

// ../../../../../blahpack/lib/lapack/zunm2r/lib/base.js
var import_lib11 = __toESM(require_lib60(), 1);
function zunm2r(side, trans, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork) {
  let mi = NaN, ni = NaN, ic = NaN, jc = NaN, i1, i2, i3, i;
  if (M5 === 0 || N === 0 || K === 0) {
    return 0;
  }
  const left = side === "left";
  const notran = trans === "no-transpose";
  const TAUv = reinterpret(TAU, 0);
  if (left && !notran || !left && notran) {
    i1 = 0;
    i2 = K;
    i3 = 1;
  } else {
    i1 = K - 1;
    i2 = -1;
    i3 = -1;
  }
  if (left) {
    ni = N;
    jc = 0;
  } else {
    mi = M5;
    ic = 0;
  }
  const taui = new import_lib11.default(1);
  const tauiv = reinterpret(taui, 0);
  for (i = i1; i !== i2; i += i3) {
    if (left) {
      mi = M5 - i;
      ic = i;
    } else {
      ni = N - i;
      jc = i;
    }
    if (notran) {
      tauiv[0] = TAUv[(offsetTAU + i * strideTAU) * 2];
      tauiv[1] = TAUv[(offsetTAU + i * strideTAU) * 2 + 1];
    } else {
      tauiv[0] = TAUv[(offsetTAU + i * strideTAU) * 2];
      tauiv[1] = -TAUv[(offsetTAU + i * strideTAU) * 2 + 1];
    }
    base_default23(
      side,
      mi,
      ni,
      A,
      strideA1,
      offsetA + i * strideA1 + i * strideA2,
      taui,
      0,
      C,
      strideC1,
      strideC2,
      offsetC + ic * strideC1 + jc * strideC2,
      WORK,
      strideWork,
      offsetWork
    );
  }
  return 0;
}
var base_default43 = zunm2r;

// ../../../../../blahpack/lib/lapack/zunmqr/lib/base.js
var NBMAX = 64;
var LDT = NBMAX + 1;
var TSIZE = LDT * NBMAX;
function zunmqr(side, trans, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork) {
  let nw, nq, mi = NaN, ni = NaN, ic = NaN, jc = NaN, ib, i1, i2, i3, i;
  const left = side === "left";
  const notran = trans === "no-transpose";
  if (left) {
    nq = M5;
    nw = Math.max(1, N);
  } else {
    nq = N;
    nw = Math.max(1, M5);
  }
  if (M5 === 0 || N === 0 || K === 0) {
    return 0;
  }
  const lwork = Math.floor((WORK.length - offsetWork) / Math.abs(strideWork));
  const opts = side.charAt(0).toUpperCase() + trans.charAt(0).toUpperCase();
  let nb = Math.min(NBMAX, base_default34(1, "ZUNMQR", opts, M5, N, K, -1));
  const lwkopt = nw * nb + TSIZE;
  let nbmin = 2;
  const ldwork = nw;
  if (nb > 1 && nb < K && lwork < lwkopt) {
    nb = Math.trunc((lwork - TSIZE) / ldwork);
    nbmin = Math.max(2, base_default34(2, "ZUNMQR", opts, M5, N, K, -1));
  }
  if (nb < nbmin || nb >= K) {
    return base_default43(side, trans, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork);
  }
  const T = WORK;
  const offsetT = offsetWork + nw * nb;
  const ldt = LDT;
  if (left && !notran || !left && notran) {
    i1 = 0;
    i2 = K;
    i3 = nb;
  } else {
    i1 = Math.floor((K - 1) / nb) * nb;
    i2 = -1;
    i3 = -nb;
  }
  if (left) {
    ni = N;
    jc = 0;
  } else {
    mi = M5;
    ic = 0;
  }
  for (i = i1; i3 > 0 ? i < i2 : i > i2; i += i3) {
    ib = Math.min(nb, K - i);
    base_default31("forward", "columnwise", nq - i, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, T, 1, ldt, offsetT);
    if (left) {
      mi = M5 - i;
      ic = i;
    } else {
      ni = N - i;
      jc = i;
    }
    base_default29(side, trans, "forward", "columnwise", mi, ni, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, T, 1, ldt, offsetT, C, strideC1, strideC2, offsetC + ic * strideC1 + jc * strideC2, WORK, 1, ldwork, offsetWork);
  }
  return 0;
}
var base_default44 = zunmqr;

// ../../../../../blahpack/lib/lapack/ztgevc/lib/base.js
var import_lib12 = __toESM(require_lib60(), 1);
var import_lib13 = __toESM(require_lib38(), 1);
var ZERO4 = 0;
var ONE6 = 1;
var CZERO = new import_lib13.default(0, 0);
var CONE = new import_lib13.default(1, 0);
var ZLADIV_X2 = new import_lib12.default(1);
var ZLADIV_Y2 = new import_lib12.default(1);
var ZLADIV_OUT2 = new import_lib12.default(1);
var ZLADIV_Xv2 = reinterpret(ZLADIV_X2, 0);
var ZLADIV_Yv2 = reinterpret(ZLADIV_Y2, 0);
var ZLADIV_OUTv2 = reinterpret(ZLADIV_OUT2, 0);
function abs1(arr, idx) {
  return Math.abs(arr[idx]) + Math.abs(arr[idx + 1]);
}
function ztgevc(side, howmny, SELECT2, strideSELECT, offsetSELECT, N, S, strideS1, strideS2, offsetS, P2, strideP1, strideP2, offsetP, VL, strideVL1, strideVL2, offsetVL, VR, strideVR1, strideVR2, offsetVR, mm, M5, WORK, strideWork, offsetWork, RWORK, strideRWork, offsetRWork) {
  let acoefa, acoeff, bcoefa, sumaRe, sumaIm, sumbRe, sumbIm, ilcomp, anorm;
  let bnorm, scale2, sbeta, dmin, temp, xmax, ieig, isrc, ibeg, iend, idx2;
  let sjjr, sjji, pjjr, pjji, big, lsa, lsb, idx, srr, sri, prr, pri, je, jr;
  let im, sr, si, pr, pi, dr, di, tr, ti, wr, wi, j, i;
  const compl = side === "left" || side === "both";
  const compr = side === "right" || side === "both";
  const ilback = howmny === "backtransform";
  const ilall = howmny === "all" || howmny === "backtransform";
  if (N === 0) {
    M5[0] = 0;
    return 0;
  }
  if (ilall) {
    im = N;
  } else {
    im = 0;
    for (j = 0; j < N; j++) {
      if (SELECT2[offsetSELECT + j * strideSELECT]) {
        im += 1;
      }
    }
  }
  M5[0] = im;
  const Sv = reinterpret(S, 0);
  const Pv = reinterpret(P2, 0);
  const VLv = reinterpret(VL, 0);
  const VRv = reinterpret(VR, 0);
  const WORKv = reinterpret(WORK, 0);
  const oW = offsetWork * 2;
  const sW = strideWork * 2;
  const sS1 = strideS1 * 2;
  const sS2 = strideS2 * 2;
  const oS = offsetS * 2;
  const sP1 = strideP1 * 2;
  const sP2 = strideP2 * 2;
  const oP = offsetP * 2;
  const sVL1 = strideVL1 * 2;
  const sVL2 = strideVL2 * 2;
  const oVL = offsetVL * 2;
  const sVR1 = strideVR1 * 2;
  const sVR2 = strideVR2 * 2;
  const oVR = offsetVR * 2;
  const safmin = base_default("safe-minimum");
  big = ONE6 / safmin;
  const ulp = base_default("epsilon") * base_default("base");
  const small = safmin * N / ulp;
  big = ONE6 / small;
  const bignum = ONE6 / (safmin * N);
  anorm = abs1(Sv, oS);
  bnorm = abs1(Pv, oP);
  RWORK[offsetRWork] = ZERO4;
  RWORK[offsetRWork + N * strideRWork] = ZERO4;
  for (j = 1; j < N; j++) {
    RWORK[offsetRWork + j * strideRWork] = ZERO4;
    RWORK[offsetRWork + (N + j) * strideRWork] = ZERO4;
    for (i = 0; i < j; i++) {
      RWORK[offsetRWork + j * strideRWork] += abs1(Sv, oS + i * sS1 + j * sS2);
      RWORK[offsetRWork + (N + j) * strideRWork] += abs1(Pv, oP + i * sP1 + j * sP2);
    }
    anorm = Math.max(anorm, RWORK[offsetRWork + j * strideRWork] + abs1(Sv, oS + j * sS1 + j * sS2));
    bnorm = Math.max(bnorm, RWORK[offsetRWork + (N + j) * strideRWork] + abs1(Pv, oP + j * sP1 + j * sP2));
  }
  const ascale = ONE6 / Math.max(anorm, safmin);
  const bscale = ONE6 / Math.max(bnorm, safmin);
  const salpha = new Float64Array(2);
  const bcoeff = new Float64Array(2);
  const sum = new Float64Array(2);
  const d = new Float64Array(2);
  const ca = new Float64Array(2);
  const cb = new Float64Array(2);
  if (compl) {
    ieig = 0;
    for (je = 0; je < N; je++) {
      if (ilall) {
        ilcomp = true;
      } else {
        ilcomp = SELECT2[offsetSELECT + je * strideSELECT];
      }
      if (!ilcomp) {
        continue;
      }
      ieig += 1;
      idx = oS + je * sS1 + je * sS2;
      idx2 = oP + je * sP1 + je * sP2;
      if (abs1(Sv, idx) <= safmin && Math.abs(Pv[idx2]) <= safmin) {
        for (jr = 0; jr < N; jr++) {
          VLv[oVL + jr * sVL1 + (ieig - 1) * sVL2] = 0;
          VLv[oVL + jr * sVL1 + (ieig - 1) * sVL2 + 1] = 0;
        }
        VLv[oVL + (ieig - 1) * sVL1 + (ieig - 1) * sVL2] = 1;
        VLv[oVL + (ieig - 1) * sVL1 + (ieig - 1) * sVL2 + 1] = 0;
        continue;
      }
      temp = ONE6 / Math.max(
        abs1(Sv, idx) * ascale,
        Math.abs(Pv[idx2]) * bscale,
        safmin
      );
      tr = mixed_default.rmulRe(temp, Sv[idx], Sv[idx + 1]);
      ti = mixed_default.rmulIm(temp, Sv[idx], Sv[idx + 1]);
      salpha[0] = mixed_default.rmulRe(ascale, tr, ti);
      salpha[1] = mixed_default.rmulIm(ascale, tr, ti);
      sbeta = temp * Pv[idx2] * bscale;
      acoeff = sbeta * ascale;
      bcoeff[0] = mixed_default.rmulRe(bscale, salpha[0], salpha[1]);
      bcoeff[1] = mixed_default.rmulIm(bscale, salpha[0], salpha[1]);
      lsa = Math.abs(sbeta) >= safmin && Math.abs(acoeff) < small;
      lsb = abs1(salpha, 0) >= safmin && abs1(bcoeff, 0) < small;
      scale2 = ONE6;
      if (lsa) {
        scale2 = small / Math.abs(sbeta) * Math.min(anorm, big);
      }
      if (lsb) {
        scale2 = Math.max(scale2, small / abs1(salpha, 0) * Math.min(bnorm, big));
      }
      if (lsa || lsb) {
        scale2 = Math.min(scale2, ONE6 / (safmin * Math.max(ONE6, Math.abs(acoeff), abs1(bcoeff, 0))));
        if (lsa) {
          acoeff = ascale * (scale2 * sbeta);
        } else {
          acoeff *= scale2;
        }
        if (lsb) {
          tr = mixed_default.rmulRe(scale2, salpha[0], salpha[1]);
          ti = mixed_default.rmulIm(scale2, salpha[0], salpha[1]);
          bcoeff[0] = mixed_default.rmulRe(bscale, tr, ti);
          bcoeff[1] = mixed_default.rmulIm(bscale, tr, ti);
        } else {
          tr = bcoeff[0];
          ti = bcoeff[1];
          bcoeff[0] = mixed_default.rmulRe(scale2, tr, ti);
          bcoeff[1] = mixed_default.rmulIm(scale2, tr, ti);
        }
      }
      acoefa = Math.abs(acoeff);
      bcoefa = abs1(bcoeff, 0);
      xmax = ONE6;
      for (jr = 0; jr < N; jr++) {
        WORKv[oW + jr * sW] = 0;
        WORKv[oW + jr * sW + 1] = 0;
      }
      WORKv[oW + je * sW] = 1;
      WORKv[oW + je * sW + 1] = 0;
      dmin = Math.max(ulp * acoefa * anorm, ulp * bcoefa * bnorm, safmin);
      for (j = je + 1; j < N; j++) {
        temp = ONE6 / xmax;
        if (acoefa * RWORK[offsetRWork + j * strideRWork] + bcoefa * RWORK[offsetRWork + (N + j) * strideRWork] > bignum * temp) {
          for (jr = je; jr < j; jr++) {
            wr = WORKv[oW + jr * sW];
            wi = WORKv[oW + jr * sW + 1];
            WORKv[oW + jr * sW] = mixed_default.rmulRe(temp, wr, wi);
            WORKv[oW + jr * sW + 1] = mixed_default.rmulIm(temp, wr, wi);
          }
          xmax = ONE6;
        }
        sumaRe = 0;
        sumaIm = 0;
        sumbRe = 0;
        sumbIm = 0;
        for (jr = je; jr < j; jr++) {
          sr = Sv[oS + jr * sS1 + j * sS2];
          si = -Sv[oS + jr * sS1 + j * sS2 + 1];
          sumaRe += sr * WORKv[oW + jr * sW] - si * WORKv[oW + jr * sW + 1];
          sumaIm += sr * WORKv[oW + jr * sW + 1] + si * WORKv[oW + jr * sW];
          pr = Pv[oP + jr * sP1 + j * sP2];
          pi = -Pv[oP + jr * sP1 + j * sP2 + 1];
          sumbRe += pr * WORKv[oW + jr * sW] - pi * WORKv[oW + jr * sW + 1];
          sumbIm += pr * WORKv[oW + jr * sW + 1] + pi * WORKv[oW + jr * sW];
        }
        sum[0] = mixed_default.rmulRe(acoeff, sumaRe, sumaIm) - (bcoeff[0] * sumbRe + bcoeff[1] * sumbIm);
        sum[1] = mixed_default.rmulIm(acoeff, sumaRe, sumaIm) - (bcoeff[0] * sumbIm - bcoeff[1] * sumbRe);
        sjjr = Sv[oS + j * sS1 + j * sS2];
        sjji = Sv[oS + j * sS1 + j * sS2 + 1];
        pjjr = Pv[oP + j * sP1 + j * sP2];
        pjji = Pv[oP + j * sP1 + j * sP2 + 1];
        dr = mixed_default.rmulRe(acoeff, sjjr, sjji) - (bcoeff[0] * pjjr - bcoeff[1] * pjji);
        di = mixed_default.rmulIm(acoeff, sjjr, sjji) - (bcoeff[0] * pjji + bcoeff[1] * pjjr);
        d[0] = dr;
        d[1] = -di;
        if (abs1(d, 0) <= dmin) {
          d[0] = dmin;
          d[1] = 0;
        }
        if (abs1(d, 0) < ONE6) {
          if (abs1(sum, 0) >= bignum * abs1(d, 0)) {
            temp = ONE6 / abs1(sum, 0);
            for (jr = je; jr < j; jr++) {
              wr = WORKv[oW + jr * sW];
              wi = WORKv[oW + jr * sW + 1];
              WORKv[oW + jr * sW] = mixed_default.rmulRe(temp, wr, wi);
              WORKv[oW + jr * sW + 1] = mixed_default.rmulIm(temp, wr, wi);
            }
            xmax *= temp;
            tr = sum[0];
            ti = sum[1];
            sum[0] = mixed_default.rmulRe(temp, tr, ti);
            sum[1] = mixed_default.rmulIm(temp, tr, ti);
          }
        }
        ZLADIV_Xv2[0] = -sum[0];
        ZLADIV_Xv2[1] = -sum[1];
        ZLADIV_Yv2[0] = d[0];
        ZLADIV_Yv2[1] = d[1];
        base_default16(ZLADIV_X2, 0, ZLADIV_Y2, 0, ZLADIV_OUT2, 0);
        WORKv[oW + j * sW] = ZLADIV_OUTv2[0];
        WORKv[oW + j * sW + 1] = ZLADIV_OUTv2[1];
        xmax = Math.max(xmax, abs1(WORKv, oW + j * sW));
      }
      if (ilback) {
        base_default18(
          "no-transpose",
          N,
          N - je,
          CONE,
          VL,
          strideVL1,
          strideVL2,
          offsetVL + je * strideVL2,
          WORK,
          strideWork,
          offsetWork + je * strideWork,
          CZERO,
          WORK,
          strideWork,
          offsetWork + N * strideWork
        );
        isrc = 1;
        ibeg = 0;
      } else {
        isrc = 0;
        ibeg = je;
      }
      xmax = ZERO4;
      for (jr = ibeg; jr < N; jr++) {
        xmax = Math.max(xmax, abs1(WORKv, oW + (isrc * N + jr) * sW));
      }
      if (xmax > safmin) {
        temp = ONE6 / xmax;
        for (jr = ibeg; jr < N; jr++) {
          VLv[oVL + jr * sVL1 + (ieig - 1) * sVL2] = mixed_default.rmulRe(temp, WORKv[oW + (isrc * N + jr) * sW], WORKv[oW + (isrc * N + jr) * sW + 1]);
          VLv[oVL + jr * sVL1 + (ieig - 1) * sVL2 + 1] = mixed_default.rmulIm(temp, WORKv[oW + (isrc * N + jr) * sW], WORKv[oW + (isrc * N + jr) * sW + 1]);
        }
      } else {
        ibeg = N;
      }
      for (jr = 0; jr < ibeg; jr++) {
        VLv[oVL + jr * sVL1 + (ieig - 1) * sVL2] = 0;
        VLv[oVL + jr * sVL1 + (ieig - 1) * sVL2 + 1] = 0;
      }
    }
  }
  if (compr) {
    ieig = im;
    for (je = N - 1; je >= 0; je--) {
      if (ilall) {
        ilcomp = true;
      } else {
        ilcomp = SELECT2[offsetSELECT + je * strideSELECT];
      }
      if (!ilcomp) {
        continue;
      }
      idx = oS + je * sS1 + je * sS2;
      idx2 = oP + je * sP1 + je * sP2;
      if (abs1(Sv, idx) <= safmin && Math.abs(Pv[idx2]) <= safmin) {
        for (jr = 0; jr < N; jr++) {
          VRv[oVR + jr * sVR1 + (ieig - 1) * sVR2] = 0;
          VRv[oVR + jr * sVR1 + (ieig - 1) * sVR2 + 1] = 0;
        }
        VRv[oVR + (ieig - 1) * sVR1 + (ieig - 1) * sVR2] = 1;
        VRv[oVR + (ieig - 1) * sVR1 + (ieig - 1) * sVR2 + 1] = 0;
        ieig -= 1;
        continue;
      }
      temp = ONE6 / Math.max(
        abs1(Sv, idx) * ascale,
        Math.abs(Pv[idx2]) * bscale,
        safmin
      );
      tr = mixed_default.rmulRe(temp, Sv[idx], Sv[idx + 1]);
      ti = mixed_default.rmulIm(temp, Sv[idx], Sv[idx + 1]);
      salpha[0] = mixed_default.rmulRe(ascale, tr, ti);
      salpha[1] = mixed_default.rmulIm(ascale, tr, ti);
      sbeta = temp * Pv[idx2] * bscale;
      acoeff = sbeta * ascale;
      bcoeff[0] = mixed_default.rmulRe(bscale, salpha[0], salpha[1]);
      bcoeff[1] = mixed_default.rmulIm(bscale, salpha[0], salpha[1]);
      lsa = Math.abs(sbeta) >= safmin && Math.abs(acoeff) < small;
      lsb = abs1(salpha, 0) >= safmin && abs1(bcoeff, 0) < small;
      scale2 = ONE6;
      if (lsa) {
        scale2 = small / Math.abs(sbeta) * Math.min(anorm, big);
      }
      if (lsb) {
        scale2 = Math.max(scale2, small / abs1(salpha, 0) * Math.min(bnorm, big));
      }
      if (lsa || lsb) {
        scale2 = Math.min(scale2, ONE6 / (safmin * Math.max(ONE6, Math.abs(acoeff), abs1(bcoeff, 0))));
        if (lsa) {
          acoeff = ascale * (scale2 * sbeta);
        } else {
          acoeff *= scale2;
        }
        if (lsb) {
          tr = mixed_default.rmulRe(scale2, salpha[0], salpha[1]);
          ti = mixed_default.rmulIm(scale2, salpha[0], salpha[1]);
          bcoeff[0] = mixed_default.rmulRe(bscale, tr, ti);
          bcoeff[1] = mixed_default.rmulIm(bscale, tr, ti);
        } else {
          tr = bcoeff[0];
          ti = bcoeff[1];
          bcoeff[0] = mixed_default.rmulRe(scale2, tr, ti);
          bcoeff[1] = mixed_default.rmulIm(scale2, tr, ti);
        }
      }
      acoefa = Math.abs(acoeff);
      bcoefa = abs1(bcoeff, 0);
      xmax = ONE6;
      for (jr = 0; jr < N; jr++) {
        WORKv[oW + jr * sW] = 0;
        WORKv[oW + jr * sW + 1] = 0;
      }
      WORKv[oW + je * sW] = 1;
      WORKv[oW + je * sW + 1] = 0;
      dmin = Math.max(ulp * acoefa * anorm, ulp * bcoefa * bnorm, safmin);
      for (jr = 0; jr < je; jr++) {
        srr = Sv[oS + jr * sS1 + je * sS2];
        sri = Sv[oS + jr * sS1 + je * sS2 + 1];
        prr = Pv[oP + jr * sP1 + je * sP2];
        pri = Pv[oP + jr * sP1 + je * sP2 + 1];
        WORKv[oW + jr * sW] = mixed_default.rmulRe(acoeff, srr, sri) - (bcoeff[0] * prr - bcoeff[1] * pri);
        WORKv[oW + jr * sW + 1] = mixed_default.rmulIm(acoeff, srr, sri) - (bcoeff[0] * pri + bcoeff[1] * prr);
      }
      for (j = je - 1; j >= 0; j--) {
        sjjr = Sv[oS + j * sS1 + j * sS2];
        sjji = Sv[oS + j * sS1 + j * sS2 + 1];
        pjjr = Pv[oP + j * sP1 + j * sP2];
        pjji = Pv[oP + j * sP1 + j * sP2 + 1];
        d[0] = mixed_default.rmulRe(acoeff, sjjr, sjji) - (bcoeff[0] * pjjr - bcoeff[1] * pjji);
        d[1] = mixed_default.rmulIm(acoeff, sjjr, sjji) - (bcoeff[0] * pjji + bcoeff[1] * pjjr);
        if (abs1(d, 0) <= dmin) {
          d[0] = dmin;
          d[1] = 0;
        }
        if (abs1(d, 0) < ONE6) {
          if (abs1(WORKv, oW + j * sW) >= bignum * abs1(d, 0)) {
            temp = ONE6 / abs1(WORKv, oW + j * sW);
            for (jr = 0; jr <= je; jr++) {
              wr = WORKv[oW + jr * sW];
              wi = WORKv[oW + jr * sW + 1];
              WORKv[oW + jr * sW] = mixed_default.rmulRe(temp, wr, wi);
              WORKv[oW + jr * sW + 1] = mixed_default.rmulIm(temp, wr, wi);
            }
          }
        }
        ZLADIV_Xv2[0] = -WORKv[oW + j * sW];
        ZLADIV_Xv2[1] = -WORKv[oW + j * sW + 1];
        ZLADIV_Yv2[0] = d[0];
        ZLADIV_Yv2[1] = d[1];
        base_default16(ZLADIV_X2, 0, ZLADIV_Y2, 0, ZLADIV_OUT2, 0);
        WORKv[oW + j * sW] = ZLADIV_OUTv2[0];
        WORKv[oW + j * sW + 1] = ZLADIV_OUTv2[1];
        if (j > 0) {
          if (abs1(WORKv, oW + j * sW) > ONE6) {
            temp = ONE6 / abs1(WORKv, oW + j * sW);
            if (acoefa * RWORK[offsetRWork + j * strideRWork] + bcoefa * RWORK[offsetRWork + (N + j) * strideRWork] >= bignum * temp) {
              for (jr = 0; jr <= je; jr++) {
                wr = WORKv[oW + jr * sW];
                wi = WORKv[oW + jr * sW + 1];
                WORKv[oW + jr * sW] = mixed_default.rmulRe(temp, wr, wi);
                WORKv[oW + jr * sW + 1] = mixed_default.rmulIm(temp, wr, wi);
              }
            }
          }
          ca[0] = mixed_default.rmulRe(acoeff, WORKv[oW + j * sW], WORKv[oW + j * sW + 1]);
          ca[1] = mixed_default.rmulIm(acoeff, WORKv[oW + j * sW], WORKv[oW + j * sW + 1]);
          cb[0] = bcoeff[0] * WORKv[oW + j * sW] - bcoeff[1] * WORKv[oW + j * sW + 1];
          cb[1] = bcoeff[0] * WORKv[oW + j * sW + 1] + bcoeff[1] * WORKv[oW + j * sW];
          for (jr = 0; jr < j; jr++) {
            sr = Sv[oS + jr * sS1 + j * sS2];
            si = Sv[oS + jr * sS1 + j * sS2 + 1];
            pr = Pv[oP + jr * sP1 + j * sP2];
            pi = Pv[oP + jr * sP1 + j * sP2 + 1];
            WORKv[oW + jr * sW] = WORKv[oW + jr * sW] + (ca[0] * sr - ca[1] * si) - (cb[0] * pr - cb[1] * pi);
            WORKv[oW + jr * sW + 1] = WORKv[oW + jr * sW + 1] + (ca[0] * si + ca[1] * sr) - (cb[0] * pi + cb[1] * pr);
          }
        }
      }
      if (ilback) {
        base_default18(
          "no-transpose",
          N,
          je + 1,
          CONE,
          VR,
          strideVR1,
          strideVR2,
          offsetVR,
          WORK,
          strideWork,
          offsetWork,
          CZERO,
          WORK,
          strideWork,
          offsetWork + N * strideWork
        );
        isrc = 1;
        iend = N;
      } else {
        isrc = 0;
        iend = je + 1;
      }
      xmax = ZERO4;
      for (jr = 0; jr < iend; jr++) {
        xmax = Math.max(xmax, abs1(WORKv, oW + (isrc * N + jr) * sW));
      }
      if (xmax > safmin) {
        temp = ONE6 / xmax;
        for (jr = 0; jr < iend; jr++) {
          VRv[oVR + jr * sVR1 + (ieig - 1) * sVR2] = mixed_default.rmulRe(temp, WORKv[oW + (isrc * N + jr) * sW], WORKv[oW + (isrc * N + jr) * sW + 1]);
          VRv[oVR + jr * sVR1 + (ieig - 1) * sVR2 + 1] = mixed_default.rmulIm(temp, WORKv[oW + (isrc * N + jr) * sW], WORKv[oW + (isrc * N + jr) * sW + 1]);
        }
      } else {
        iend = 0;
      }
      for (jr = iend; jr < N; jr++) {
        VRv[oVR + jr * sVR1 + (ieig - 1) * sVR2] = 0;
        VRv[oVR + jr * sVR1 + (ieig - 1) * sVR2 + 1] = 0;
      }
      ieig -= 1;
    }
  }
  return 0;
}
var base_default45 = ztgevc;

// ../../../../../blahpack/lib/lapack/zung2r/lib/base.js
var import_lib14 = __toESM(require_lib38(), 1);
function zung2r(M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork) {
  let negTau, ia, it, i, j, l;
  if (N <= 0) {
    return 0;
  }
  const Av = reinterpret(A, 0);
  const tauv = reinterpret(TAU, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const oA = offsetA * 2;
  const st = strideTAU * 2;
  for (j = K; j < N; j++) {
    for (l = 0; l < M5; l++) {
      ia = oA + l * sa1 + j * sa2;
      Av[ia] = 0;
      Av[ia + 1] = 0;
    }
    ia = oA + j * sa1 + j * sa2;
    Av[ia] = 1;
    Av[ia + 1] = 0;
  }
  for (i = K - 1; i >= 0; i--) {
    it = offsetTAU * 2 + i * st;
    if (i < N - 1) {
      base_default23(
        "left",
        M5 - i,
        N - i - 1,
        A,
        strideA1,
        offsetA + i * strideA1 + i * strideA2,
        TAU,
        offsetTAU + i * strideTAU,
        A,
        strideA1,
        strideA2,
        offsetA + i * strideA1 + (i + 1) * strideA2,
        WORK,
        strideWork,
        offsetWork
      );
    }
    if (i < M5 - 1) {
      negTau = new import_lib14.default(-tauv[it], -tauv[it + 1]);
      base_default13(
        M5 - i - 1,
        negTau,
        A,
        strideA1,
        offsetA + (i + 1) * strideA1 + i * strideA2
      );
    }
    ia = oA + i * sa1 + i * sa2;
    Av[ia] = 1 - tauv[it];
    Av[ia + 1] = 0 - tauv[it + 1];
    for (l = 0; l < i; l++) {
      ia = oA + l * sa1 + i * sa2;
      Av[ia] = 0;
      Av[ia + 1] = 0;
    }
  }
  return 0;
}
var base_default46 = zung2r;

// ../../../../../blahpack/lib/lapack/zungqr/lib/base.js
function zungqr(M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork) {
  let nbmin, nb, nx, kk = NaN, ki = NaN, ib = NaN, ia = NaN, i = NaN, j = NaN, l = NaN;
  if (N <= 0) {
    return 0;
  }
  const Av = reinterpret(A, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const oA = offsetA * 2;
  const lwork = Math.floor((WORK.length - offsetWork) / Math.abs(strideWork));
  nb = base_default34(1, "ZUNGQR", " ", M5, N, K, -1);
  nbmin = 2;
  nx = 0;
  const ldwork = N;
  if (nb > 1 && nb < K) {
    nx = Math.max(0, base_default34(3, "ZUNGQR", " ", M5, N, K, -1));
    if (nx < K) {
      if (lwork < ldwork * nb) {
        nb = Math.floor(lwork / ldwork);
        nbmin = Math.max(2, base_default34(2, "ZUNGQR", " ", M5, N, K, -1));
      }
    }
  }
  if (nb >= nbmin && nb < K && nx < K) {
    ki = Math.floor((K - nx - 1) / nb) * nb;
    kk = Math.min(K, ki + nb);
    for (j = kk; j < N; j++) {
      for (i = 0; i < kk; i++) {
        ia = oA + i * sa1 + j * sa2;
        Av[ia] = 0;
        Av[ia + 1] = 0;
      }
    }
  } else {
    kk = 0;
  }
  if (kk < N) {
    base_default46(
      M5 - kk,
      N - kk,
      K - kk,
      A,
      strideA1,
      strideA2,
      offsetA + kk * strideA1 + kk * strideA2,
      TAU,
      strideTAU,
      offsetTAU + kk * strideTAU,
      WORK,
      strideWork,
      offsetWork
    );
  }
  if (kk > 0) {
    for (i = ki; i >= 0; i -= nb) {
      ib = Math.min(nb, K - i);
      if (i + ib < N) {
        base_default31(
          "forward",
          "columnwise",
          M5 - i,
          ib,
          A,
          strideA1,
          strideA2,
          offsetA + i * strideA1 + i * strideA2,
          TAU,
          strideTAU,
          offsetTAU + i * strideTAU,
          WORK,
          1,
          ldwork,
          offsetWork
        );
        base_default29(
          "left",
          "no-transpose",
          "forward",
          "columnwise",
          M5 - i,
          N - i - ib,
          ib,
          A,
          strideA1,
          strideA2,
          offsetA + i * strideA1 + i * strideA2,
          WORK,
          1,
          ldwork,
          offsetWork,
          A,
          strideA1,
          strideA2,
          offsetA + i * strideA1 + (i + ib) * strideA2,
          WORK,
          1,
          ldwork,
          offsetWork + ib
        );
      }
      base_default46(
        M5 - i,
        ib,
        ib,
        A,
        strideA1,
        strideA2,
        offsetA + i * strideA1 + i * strideA2,
        TAU,
        strideTAU,
        offsetTAU + i * strideTAU,
        WORK,
        strideWork,
        offsetWork
      );
      for (j = i; j < i + ib; j++) {
        for (l = 0; l < i; l++) {
          ia = oA + l * sa1 + j * sa2;
          Av[ia] = 0;
          Av[ia + 1] = 0;
        }
      }
    }
  }
  return 0;
}
var base_default47 = zungqr;

// ../../../../../blahpack/lib/lapack/zggev/lib/base.js
var UNUSED_SELECT = new Uint8Array(1);
var ZERO5 = 0;
var ONE7 = 1;
var CZERO2 = new import_lib15.default(0, 0);
var CONE2 = new import_lib15.default(1, 0);
function abs12(arr, idx) {
  return Math.abs(arr[idx]) + Math.abs(arr[idx + 1]);
}
function zggev(jobvl, jobvr, N, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB, ALPHA, strideALPHA, offsetALPHA, BETA, strideBETA, offsetBETA, VL, strideVL1, strideVL2, offsetVL, VR, strideVR1, strideVR2, offsetVR, WORK, strideWork, offsetWork, RWORK, strideRWork, offsetRWork) {
  const iloOut = new Int32Array(1);
  const ihiOut = new Int32Array(1);
  const mOut = new Int32Array(1);
  let smlnum, bignum, icols;
  let chtemp;
  let evside;
  let anrmto;
  let bnrmto;
  let ilascl;
  let ilbscl;
  let anrm;
  let ierr = NaN, temp, sVL1, sVL2, sVR1, sVR2, VLv, VRv, oVL, oVR, jc;
  let bnrm;
  let info;
  let jr, xr, xi, k;
  const ilvl = jobvl === "compute-vectors";
  const ilvr = jobvr === "compute-vectors";
  const ilv = ilvl || ilvr;
  info = 0;
  if (N === 0) {
    return info;
  }
  const oTAU = offsetWork;
  const ileft = offsetRWork;
  const iright = offsetRWork + N * strideRWork;
  const irwrk = offsetRWork + 2 * N * strideRWork;
  const eps = base_default("epsilon") * base_default("base");
  smlnum = base_default("safe-minimum");
  bignum = ONE7 / smlnum;
  smlnum = Math.sqrt(smlnum) / eps;
  bignum = ONE7 / smlnum;
  anrm = base_default3("max", N, N, A, strideA1, strideA2, offsetA, RWORK, strideRWork, irwrk);
  ilascl = false;
  anrmto = 0;
  if (anrm > ZERO5 && anrm < smlnum) {
    anrmto = smlnum;
    ilascl = true;
  } else if (anrm > bignum) {
    anrmto = bignum;
    ilascl = true;
  }
  if (ilascl) {
    base_default4("general", 0, 0, anrm, anrmto, N, N, A, strideA1, strideA2, offsetA);
  }
  bnrm = base_default3("max", N, N, B, strideB1, strideB2, offsetB, RWORK, strideRWork, irwrk);
  ilbscl = false;
  bnrmto = 0;
  if (bnrm > ZERO5 && bnrm < smlnum) {
    bnrmto = smlnum;
    ilbscl = true;
  } else if (bnrm > bignum) {
    bnrmto = bignum;
    ilbscl = true;
  }
  if (ilbscl) {
    base_default4("general", 0, 0, bnrm, bnrmto, N, N, B, strideB1, strideB2, offsetB);
  }
  base_default11("permute", N, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB, iloOut, ihiOut, RWORK, strideRWork, ileft, RWORK, strideRWork, iright, RWORK, strideRWork, irwrk);
  const ilo = iloOut[0];
  const ihi = ihiOut[0];
  const irows = ihi - ilo + 1;
  if (ilv) {
    icols = N - ilo + 1;
  } else {
    icols = irows;
  }
  const oWRK = oTAU + irows * strideWork;
  base_default35(irows, icols, B, strideB1, strideB2, offsetB + (ilo - 1) * strideB1 + (ilo - 1) * strideB2, WORK, strideWork, oTAU, WORK, strideWork, oWRK);
  base_default44("left", "conjugate-transpose", irows, icols, irows, B, strideB1, strideB2, offsetB + (ilo - 1) * strideB1 + (ilo - 1) * strideB2, WORK, strideWork, oTAU, A, strideA1, strideA2, offsetA + (ilo - 1) * strideA1 + (ilo - 1) * strideA2, WORK, strideWork, oWRK);
  if (ilvl) {
    base_default37("all", N, N, CZERO2, CONE2, VL, strideVL1, strideVL2, offsetVL);
    if (irows > 1) {
      base_default30("lower", irows - 1, irows - 1, B, strideB1, strideB2, offsetB + ilo * strideB1 + (ilo - 1) * strideB2, VL, strideVL1, strideVL2, offsetVL + ilo * strideVL1 + (ilo - 1) * strideVL2);
    }
    base_default47(irows, irows, irows, VL, strideVL1, strideVL2, offsetVL + (ilo - 1) * strideVL1 + (ilo - 1) * strideVL2, WORK, strideWork, oTAU, WORK, strideWork, oWRK);
  }
  if (ilvr) {
    base_default37("all", N, N, CZERO2, CONE2, VR, strideVR1, strideVR2, offsetVR);
  }
  if (ilv) {
    base_default39(ilvl ? "update" : "none", ilvr ? "update" : "none", N, ilo, ihi, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB, VL, strideVL1, strideVL2, offsetVL, VR, strideVR1, strideVR2, offsetVR);
  } else {
    base_default39("none", "none", irows, 1, irows, A, strideA1, strideA2, offsetA + (ilo - 1) * strideA1 + (ilo - 1) * strideA2, B, strideB1, strideB2, offsetB + (ilo - 1) * strideB1 + (ilo - 1) * strideB2, VL, strideVL1, strideVL2, offsetVL, VR, strideVR1, strideVR2, offsetVR);
  }
  if (ilv) {
    chtemp = "schur";
  } else {
    chtemp = "eigenvalues";
  }
  ierr = base_default41(chtemp, ilvl ? "update" : "none", ilvr ? "update" : "none", N, ilo, ihi, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB, ALPHA, strideALPHA, offsetALPHA, BETA, strideBETA, offsetBETA, VL, strideVL1, strideVL2, offsetVL, VR, strideVR1, strideVR2, offsetVR, WORK, strideWork, oTAU, RWORK, strideRWork, irwrk);
  if (ierr !== 0) {
    if (ierr > 0 && ierr <= N) {
      info = ierr;
    } else if (ierr > N && ierr <= 2 * N) {
      info = ierr - N;
    } else {
      info = N + 1;
    }
    return finalize();
  }
  if (ilv) {
    if (ilvl) {
      if (ilvr) {
        evside = "both";
      } else {
        evside = "left";
      }
    } else {
      evside = "right";
    }
    ierr = base_default45(evside, "backtransform", UNUSED_SELECT, 0, 0, N, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB, VL, strideVL1, strideVL2, offsetVL, VR, strideVR1, strideVR2, offsetVR, N, mOut, WORK, strideWork, oTAU, RWORK, strideRWork, irwrk);
    if (ierr !== 0) {
      info = N + 2;
      return finalize();
    }
    if (ilvl) {
      VLv = reinterpret(VL, 0);
      sVL1 = strideVL1 * 2;
      sVL2 = strideVL2 * 2;
      oVL = offsetVL * 2;
      base_default42("permute", "left", N, ilo, ihi, RWORK, strideRWork, ileft, RWORK, strideRWork, iright, N, VL, strideVL1, strideVL2, offsetVL);
      for (jc = 0; jc < N; jc++) {
        temp = ZERO5;
        for (jr = 0; jr < N; jr++) {
          temp = Math.max(temp, abs12(VLv, oVL + jr * sVL1 + jc * sVL2));
        }
        if (temp < smlnum) {
          continue;
        }
        temp = ONE7 / temp;
        for (jr = 0; jr < N; jr++) {
          k = oVL + jr * sVL1 + jc * sVL2;
          xr = VLv[k];
          xi = VLv[k + 1];
          VLv[k] = mixed_default.rmulRe(temp, xr, xi);
          VLv[k + 1] = mixed_default.rmulIm(temp, xr, xi);
        }
      }
    }
    if (ilvr) {
      VRv = reinterpret(VR, 0);
      sVR1 = strideVR1 * 2;
      sVR2 = strideVR2 * 2;
      oVR = offsetVR * 2;
      base_default42("permute", "right", N, ilo, ihi, RWORK, strideRWork, ileft, RWORK, strideRWork, iright, N, VR, strideVR1, strideVR2, offsetVR);
      for (jc = 0; jc < N; jc++) {
        temp = ZERO5;
        for (jr = 0; jr < N; jr++) {
          temp = Math.max(temp, abs12(VRv, oVR + jr * sVR1 + jc * sVR2));
        }
        if (temp < smlnum) {
          continue;
        }
        temp = ONE7 / temp;
        for (jr = 0; jr < N; jr++) {
          k = oVR + jr * sVR1 + jc * sVR2;
          xr = VRv[k];
          xi = VRv[k + 1];
          VRv[k] = mixed_default.rmulRe(temp, xr, xi);
          VRv[k + 1] = mixed_default.rmulIm(temp, xr, xi);
        }
      }
    }
  }
  return finalize();
  function finalize() {
    if (ilascl) {
      base_default4("general", 0, 0, anrmto, anrm, N, 1, ALPHA, strideALPHA, strideALPHA, offsetALPHA);
    }
    if (ilbscl) {
      base_default4("general", 0, 0, bnrmto, bnrm, N, 1, BETA, strideBETA, strideBETA, offsetBETA);
    }
    return info;
  }
}
var base_default48 = zggev;

// ../../../../../blahpack/lib/lapack/zggev/lib/strided.js
function zggev2(jobvl, jobvr, N, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB, ALPHA, strideALPHA, offsetALPHA, BETA, strideBETA, offsetBETA, VL, strideVL1, strideVL2, offsetVL, VR, strideVR1, strideVR2, offsetVR, WORK, strideWork, offsetWork, RWORK, strideRWork, offsetRWork) {
  if (jobvl !== "no-vectors" && jobvl !== "compute-vectors") {
    throw new TypeError(format('invalid argument. First argument must be one of the following: "no-vectors", "compute-vectors". Value: `%s`.', jobvl));
  }
  if (jobvr !== "no-vectors" && jobvr !== "compute-vectors") {
    throw new TypeError(format('invalid argument. Second argument must be one of the following: "no-vectors", "compute-vectors". Value: `%s`.', jobvr));
  }
  if (N < 0) {
    throw new RangeError(format("invalid argument. Third argument must be a nonnegative integer. Value: `%d`.", N));
  }
  if (strideWork !== 1) {
    throw new RangeError(format("invalid argument. `strideWork` must be 1 (only contiguous workspace is supported). Value: `%d`.", strideWork));
  }
  if (strideRWork !== 1) {
    throw new RangeError(format("invalid argument. `strideRWork` must be 1 (only contiguous workspace is supported). Value: `%d`.", strideRWork));
  }
  if (N === 0) {
    return 0;
  }
  const minWork = Math.max(1, 2 * N);
  if (WORK.length - offsetWork < minWork) {
    throw new RangeError(format("invalid argument. WORK array must have at least %d elements from offset %d. Provided length: %d.", minWork, offsetWork, WORK.length));
  }
  const minRWork = Math.max(1, 8 * N);
  if (RWORK.length - offsetRWork < minRWork) {
    throw new RangeError(format("invalid argument. RWORK array must have at least %d elements from offset %d. Provided length: %d.", minRWork, offsetRWork, RWORK.length));
  }
  return base_default48(jobvl, jobvr, N, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB, ALPHA, strideALPHA, offsetALPHA, BETA, strideBETA, offsetBETA, VL, strideVL1, strideVL2, offsetVL, VR, strideVR1, strideVR2, offsetVR, WORK, strideWork, offsetWork, RWORK, strideRWork, offsetRWork);
}
var strided_default = zggev2;

// ../../../../../blahpack/examples/prz.js
var SAFMIN2 = Number.MIN_VALUE * (1 / Number.EPSILON);
function barycentricRoots(z, weights) {
  const m = z.length;
  if (m <= 1) return [];
  const n = m + 1;
  const E = new import_lib16.default(n * n);
  const B = new import_lib16.default(n * n);
  const Ev = (0, import_lib17.default)(E, 0);
  const Bv = (0, import_lib17.default)(B, 0);
  for (let j = 0; j < m; j++) {
    const row0 = 2 * (j + 1) * n;
    const diag = 2 * (j + 1) * (n + 1);
    Ev[row0] = weights[j][0];
    Ev[row0 + 1] = weights[j][1];
    Ev[2 * (j + 1)] = 1;
    Ev[diag] = z[j][0];
    Ev[diag + 1] = z[j][1];
    Bv[diag] = 1;
  }
  const ALPHA = new import_lib16.default(n);
  const BETA = new import_lib16.default(n);
  const V = new import_lib16.default(1);
  const WORK = new import_lib16.default(n + 32 * n + 4160);
  const RWORK = new Float64Array(8 * n);
  const info = strided_default(
    "no-vectors",
    "no-vectors",
    n,
    E,
    1,
    n,
    0,
    B,
    1,
    n,
    0,
    ALPHA,
    1,
    0,
    BETA,
    1,
    0,
    V,
    1,
    1,
    0,
    V,
    1,
    1,
    0,
    WORK,
    1,
    0,
    RWORK,
    1,
    0
  );
  if (info !== 0) console.warn("zggev info =", info);
  const bv = (0, import_lib17.default)(BETA, 0);
  const q = new import_lib16.default(1);
  const qv = (0, import_lib17.default)(q, 0);
  const roots = [];
  for (let i = info > 0 && info <= n ? info : 0; i < n; i++) {
    if (Math.hypot(bv[2 * i], bv[2 * i + 1]) > SAFMIN2) {
      base_default16(ALPHA, i, BETA, i, q, 0);
      roots.push([qv[0], qv[1]]);
    }
  }
  return roots;
}
function feval(zz, z, f, w) {
  const result = new Array(zz.length);
  for (let idx = 0; idx < zz.length; idx++) {
    const zv = zz[idx];
    let exact = -1;
    for (let j = 0; j < z.length; j++) {
      if (zv[0] === z[j][0] && zv[1] === z[j][1]) {
        exact = j;
        break;
      }
    }
    if (exact >= 0) {
      result[idx] = [f[exact][0], f[exact][1]];
      continue;
    }
    let nr = 0, ni = 0, dr = 0, di = 0;
    for (let j = 0; j < z.length; j++) {
      const dx = zv[0] - z[j][0], dy = zv[1] - z[j][1];
      const d = dx * dx + dy * dy;
      const invr = dx / d, invi = -dy / d;
      const wfr = w[j][0] * f[j][0] - w[j][1] * f[j][1];
      const wfi = w[j][0] * f[j][1] + w[j][1] * f[j][0];
      nr += wfr * invr - wfi * invi;
      ni += wfr * invi + wfi * invr;
      dr += w[j][0] * invr - w[j][1] * invi;
      di += w[j][0] * invi + w[j][1] * invr;
    }
    const dd = dr * dr + di * di;
    result[idx] = [(nr * dr + ni * di) / dd, (ni * dr - nr * di) / dd];
  }
  return result;
}
function prz(z, f, w) {
  const pol = barycentricRoots(z, w);
  const wf = new Array(w.length);
  for (let i = 0; i < w.length; i++) {
    wf[i] = [
      w[i][0] * f[i][0] - w[i][1] * f[i][1],
      w[i][0] * f[i][1] + w[i][1] * f[i][0]
    ];
  }
  const zer = barycentricRoots(z, wf);
  const dz = new Array(4);
  for (let k = 0; k < 4; k++) {
    const theta = 2 * Math.PI * (k + 1) / 4;
    dz[k] = [1e-5 * Math.cos(theta), 1e-5 * Math.sin(theta)];
  }
  const res = new Array(pol.length);
  for (let j = 0; j < pol.length; j++) {
    const pts = new Array(4);
    for (let k = 0; k < 4; k++) {
      pts[k] = [pol[j][0] + dz[k][0], pol[j][1] + dz[k][1]];
    }
    const vals = feval(pts, z, f, w);
    let rr = 0, ri = 0;
    for (let k = 0; k < 4; k++) {
      rr += vals[k][0] * dz[k][0] - vals[k][1] * dz[k][1];
      ri += vals[k][0] * dz[k][1] + vals[k][1] * dz[k][0];
    }
    res[j] = [0.25 * rr, 0.25 * ri];
  }
  return { pol, res, zer };
}

// ../../../../../blahpack/examples/aaa-pure.js
var import_lib28 = __toESM(require_lib38(), 1);

// ../../../../../blahpack/lib/lapack/zgesvd/lib/base.js
var import_lib24 = __toESM(require_lib38(), 1);
var import_lib25 = __toESM(require_lib60(), 1);

// ../../../../../blahpack/lib/lapack/dlascl/lib/base.js
function dlascl(type, kl, ku, cfrom, cto, M5, N, A, strideA1, strideA2, offsetA) {
  let cfromc, cfrom1, itype, ctoc, cto1, done, iMax, iMin, mul, k1, k2, k3;
  let k4, ai, i, j;
  if (type === "general") {
    itype = 0;
  } else if (type === "lower") {
    itype = 1;
  } else if (type === "upper") {
    itype = 2;
  } else if (type === "upper-hessenberg") {
    itype = 3;
  } else if (type === "lower-band") {
    itype = 4;
  } else if (type === "upper-band") {
    itype = 5;
  } else if (type === "band") {
    itype = 6;
  } else {
    return -1;
  }
  if (N === 0 || M5 === 0) {
    return 0;
  }
  const smlnum = base_default("safe-minimum");
  const bignum = 1 / smlnum;
  cfromc = cfrom;
  ctoc = cto;
  done = false;
  while (!done) {
    cfrom1 = cfromc * smlnum;
    if (cfrom1 === cfromc) {
      mul = ctoc / cfromc;
      done = true;
    } else {
      cto1 = ctoc / bignum;
      if (cto1 === ctoc) {
        mul = ctoc;
        done = true;
        cfromc = 1;
      } else if (Math.abs(cfrom1) > Math.abs(ctoc) && ctoc !== 0) {
        mul = smlnum;
        done = false;
        cfromc = cfrom1;
      } else if (Math.abs(cto1) > Math.abs(cfromc)) {
        mul = bignum;
        done = false;
        ctoc = cto1;
      } else {
        mul = ctoc / cfromc;
        done = true;
        if (mul === 1) {
          return 0;
        }
      }
    }
    if (itype === 0) {
      for (j = 0; j < N; j++) {
        for (i = 0; i < M5; i++) {
          ai = offsetA + i * strideA1 + j * strideA2;
          A[ai] *= mul;
        }
      }
    } else if (itype === 1) {
      for (j = 0; j < N; j++) {
        for (i = j; i < M5; i++) {
          ai = offsetA + i * strideA1 + j * strideA2;
          A[ai] *= mul;
        }
      }
    } else if (itype === 2) {
      for (j = 0; j < N; j++) {
        iMax = Math.min(j + 1, M5);
        for (i = 0; i < iMax; i++) {
          ai = offsetA + i * strideA1 + j * strideA2;
          A[ai] *= mul;
        }
      }
    } else if (itype === 3) {
      for (j = 0; j < N; j++) {
        iMax = Math.min(j + 2, M5);
        for (i = 0; i < iMax; i++) {
          ai = offsetA + i * strideA1 + j * strideA2;
          A[ai] *= mul;
        }
      }
    } else if (itype === 4) {
      k3 = kl + 1;
      k4 = N + 1;
      for (j = 0; j < N; j++) {
        iMax = Math.min(k3, k4 - j - 1);
        for (i = 0; i < iMax; i++) {
          ai = offsetA + i * strideA1 + j * strideA2;
          A[ai] *= mul;
        }
      }
    } else if (itype === 5) {
      k1 = ku + 2;
      k3 = ku + 1;
      for (j = 0; j < N; j++) {
        iMin = Math.max(k1 - j - 2, 0);
        for (i = iMin; i < k3; i++) {
          ai = offsetA + i * strideA1 + j * strideA2;
          A[ai] *= mul;
        }
      }
    } else if (itype === 6) {
      k1 = kl + ku + 2;
      k2 = kl + 1;
      k3 = 2 * kl + ku + 1;
      k4 = kl + ku + 1 + M5;
      for (j = 0; j < N; j++) {
        iMin = Math.max(k1 - j - 2, k2 - 1);
        iMax = Math.min(k3, k4 - j - 1);
        for (i = iMin; i < iMax; i++) {
          ai = offsetA + i * strideA1 + j * strideA2;
          A[ai] *= mul;
        }
      }
    }
  }
  return 0;
}
var base_default49 = dlascl;

// ../../../../../blahpack/lib/lapack/dlartg/lib/base.js
var SAFMIN3 = 22250738585072014e-324;
var SAFMAX2 = 449423283715579e293;
var RTMIN2 = Math.sqrt(SAFMIN3);
var RTMAX = Math.sqrt(SAFMAX2 / 2);
function dlartg(f, g, c, s, r) {
  let fs, gs, d, u;
  const f1 = Math.abs(f);
  const g1 = Math.abs(g);
  if (g === 0) {
    c[0] = 1;
    s[0] = 0;
    r[0] = f;
  } else if (f === 0) {
    c[0] = 0;
    s[0] = copysign(1, g);
    r[0] = g1;
  } else if (f1 > RTMIN2 && f1 < RTMAX && g1 > RTMIN2 && g1 < RTMAX) {
    d = Math.sqrt(f * f + g * g);
    c[0] = f1 / d;
    r[0] = copysign(d, f);
    s[0] = g / r[0];
  } else {
    u = Math.min(SAFMAX2, Math.max(SAFMIN3, f1, g1));
    fs = f / u;
    gs = g / u;
    d = Math.sqrt(fs * fs + gs * gs);
    c[0] = Math.abs(fs) / d;
    r[0] = copysign(d, f);
    s[0] = gs / r[0];
    r[0] *= u;
  }
}
var base_default50 = dlartg;

// ../../../../../blahpack/lib/lapack/dlas2/lib/base.js
function dlas2(f, g, h, ssmin, ssmax) {
  let as, at, au, c;
  const fa = Math.abs(f);
  const ga = Math.abs(g);
  const ha = Math.abs(h);
  const fhmn = Math.min(fa, ha);
  const fhmx = Math.max(fa, ha);
  if (fhmn === 0) {
    ssmin[0] = 0;
    if (fhmx === 0) {
      ssmax[0] = ga;
    } else {
      ssmax[0] = Math.max(fhmx, ga) * Math.sqrt(1 + Math.min(fhmx, ga) / Math.max(fhmx, ga) * (Math.min(fhmx, ga) / Math.max(fhmx, ga)));
    }
  } else if (ga < fhmx) {
    as = 1 + fhmn / fhmx;
    at = (fhmx - fhmn) / fhmx;
    au = ga / fhmx * (ga / fhmx);
    c = 2 / (Math.sqrt(as * as + au) + Math.sqrt(at * at + au));
    ssmin[0] = fhmn * c;
    ssmax[0] = fhmx / c;
  } else {
    au = fhmx / ga;
    if (au === 0) {
      ssmin[0] = fhmn * fhmx / ga;
      ssmax[0] = ga;
    } else {
      as = 1 + fhmn / fhmx;
      at = (fhmx - fhmn) / fhmx;
      c = 1 / (Math.sqrt(1 + as * au * (as * au)) + Math.sqrt(1 + at * au * (at * au)));
      ssmin[0] = fhmn * c * au;
      ssmin[0] += ssmin[0];
      ssmax[0] = ga / (c + c);
    }
  }
}
var base_default51 = dlas2;

// ../../../../../blahpack/lib/blas/dcopy/lib/base.js
var M4 = 7;
function dcopy(N, x, strideX, offsetX, y, strideY, offsetY) {
  let ix, iy, m, i;
  if (N <= 0) {
    return y;
  }
  ix = offsetX;
  iy = offsetY;
  if (strideX === 1 && strideY === 1) {
    m = N % M4;
    if (m > 0) {
      for (i = 0; i < m; i++) {
        y[iy] = x[ix];
        ix += 1;
        iy += 1;
      }
    }
    if (N < M4) {
      return y;
    }
    for (i = m; i < N; i += M4) {
      y[iy] = x[ix];
      y[iy + 1] = x[ix + 1];
      y[iy + 2] = x[ix + 2];
      y[iy + 3] = x[ix + 3];
      y[iy + 4] = x[ix + 4];
      y[iy + 5] = x[ix + 5];
      y[iy + 6] = x[ix + 6];
      ix += M4;
      iy += M4;
    }
    return y;
  }
  for (i = 0; i < N; i++) {
    y[iy] = x[ix];
    ix += strideX;
    iy += strideY;
  }
  return y;
}
var base_default52 = dcopy;

// ../../../../../blahpack/lib/lapack/disnan/lib/base.js
function disnan(din) {
  return din !== din;
}
var base_default53 = disnan;

// ../../../../../blahpack/lib/lapack/dlasq4/lib/base.js
var CNST1 = 0.563;
var CNST2 = 1.01;
var CNST3 = 1.05;
var QURTR = 0.25;
var THIRD = 0.333;
var HALF4 = 0.5;
var HUNDRD = 100;
function dlasq4(i0, n0, z, strideZ, offsetZ, pp, n0in, dmin, dmin1, dmin2, dn, dn1, dn2, tau, ttype, g) {
  let gap1, gap2, gam, np, i4, a2, b1, b2, s = NaN;
  const tau0 = tau[0];
  function Z(idx) {
    return z[offsetZ + (idx - 1) * strideZ];
  }
  if (dmin <= 0) {
    tau[0] = -dmin;
    ttype[0] = -1;
    return;
  }
  const nn = 4 * n0 + pp;
  if (n0in === n0) {
    if (dmin === dn || dmin === dn1) {
      b1 = Math.sqrt(Z(nn - 3)) * Math.sqrt(Z(nn - 5));
      b2 = Math.sqrt(Z(nn - 7)) * Math.sqrt(Z(nn - 9));
      a2 = Z(nn - 7) + Z(nn - 5);
      if (dmin === dn && dmin1 === dn1) {
        gap2 = dmin2 - a2 - dmin2 * QURTR;
        if (gap2 > 0 && gap2 > b2) {
          gap1 = a2 - dn - b2 / gap2 * b2;
        } else {
          gap1 = a2 - dn - (b1 + b2);
        }
        if (gap1 > 0 && gap1 > b1) {
          s = Math.max(dn - b1 / gap1 * b1, HALF4 * dmin);
          ttype[0] = -2;
        } else {
          s = 0;
          if (dn > b1) {
            s = dn - b1;
          }
          if (a2 > b1 + b2) {
            s = Math.min(s, a2 - (b1 + b2));
          }
          s = Math.max(s, THIRD * dmin);
          ttype[0] = -3;
        }
      } else {
        ttype[0] = -4;
        s = QURTR * dmin;
        if (dmin === dn) {
          gam = dn;
          a2 = 0;
          if (Z(nn - 5) > Z(nn - 7)) {
            tau[0] = tau0;
            return;
          }
          b2 = Z(nn - 5) / Z(nn - 7);
          np = nn - 9;
        } else {
          np = nn - 2 * pp;
          gam = dn1;
          if (Z(np - 4) > Z(np - 2)) {
            tau[0] = tau0;
            return;
          }
          a2 = Z(np - 4) / Z(np - 2);
          if (Z(nn - 9) > Z(nn - 11)) {
            tau[0] = tau0;
            return;
          }
          b2 = Z(nn - 9) / Z(nn - 11);
          np = nn - 13;
        }
        a2 += b2;
        for (i4 = np; i4 >= 4 * i0 - 1 + pp; i4 -= 4) {
          if (b2 === 0) {
            break;
          }
          b1 = b2;
          if (Z(i4) > Z(i4 - 2)) {
            tau[0] = tau0;
            return;
          }
          b2 *= Z(i4) / Z(i4 - 2);
          a2 += b2;
          if (HUNDRD * Math.max(b2, b1) < a2 || CNST1 < a2) {
            break;
          }
        }
        a2 *= CNST3;
        if (a2 < CNST1) {
          s = gam * (1 - Math.sqrt(a2)) / (1 + a2);
        }
      }
    } else if (dmin === dn2) {
      ttype[0] = -5;
      s = QURTR * dmin;
      np = nn - 2 * pp;
      b1 = Z(np - 2);
      b2 = Z(np - 6);
      gam = dn2;
      if (Z(np - 8) > b2 || Z(np - 4) > b1) {
        tau[0] = tau0;
        return;
      }
      a2 = Z(np - 8) / b2 * (1 + Z(np - 4) / b1);
      if (n0 - i0 > 2) {
        b2 = Z(nn - 13) / Z(nn - 15);
        a2 += b2;
        for (i4 = nn - 17; i4 >= 4 * i0 - 1 + pp; i4 -= 4) {
          if (b2 === 0) {
            break;
          }
          b1 = b2;
          if (Z(i4) > Z(i4 - 2)) {
            tau[0] = tau0;
            return;
          }
          b2 *= Z(i4) / Z(i4 - 2);
          a2 += b2;
          if (HUNDRD * Math.max(b2, b1) < a2 || CNST1 < a2) {
            break;
          }
        }
        a2 *= CNST3;
      }
      if (a2 < CNST1) {
        s = gam * (1 - Math.sqrt(a2)) / (1 + a2);
      }
    } else {
      if (ttype[0] === -6) {
        g[0] += THIRD * (1 - g[0]);
      } else if (ttype[0] === -18) {
        g[0] = QURTR * THIRD;
      } else {
        g[0] = QURTR;
      }
      s = g[0] * dmin;
      ttype[0] = -6;
    }
  } else if (n0in === n0 + 1) {
    if (dmin1 === dn1 && dmin2 === dn2) {
      ttype[0] = -7;
      s = THIRD * dmin1;
      if (Z(nn - 5) > Z(nn - 7)) {
        tau[0] = tau0;
        return;
      }
      b1 = Z(nn - 5) / Z(nn - 7);
      b2 = b1;
      if (b2 !== 0) {
        for (i4 = 4 * n0 - 9 + pp; i4 >= 4 * i0 - 1 + pp; i4 -= 4) {
          a2 = b1;
          if (Z(i4) > Z(i4 - 2)) {
            tau[0] = tau0;
            return;
          }
          b1 *= Z(i4) / Z(i4 - 2);
          b2 += b1;
          if (HUNDRD * Math.max(b1, a2) < b2) {
            break;
          }
        }
      }
      b2 = Math.sqrt(CNST3 * b2);
      a2 = dmin1 / (1 + b2 * b2);
      gap2 = HALF4 * dmin2 - a2;
      if (gap2 > 0 && gap2 > b2 * a2) {
        s = Math.max(s, a2 * (1 - CNST2 * a2 * (b2 / gap2) * b2));
      } else {
        s = Math.max(s, a2 * (1 - CNST2 * b2));
        ttype[0] = -8;
      }
    } else {
      s = QURTR * dmin1;
      if (dmin1 === dn1) {
        s = HALF4 * dmin1;
      }
      ttype[0] = -9;
    }
  } else if (n0in === n0 + 2) {
    if (dmin2 === dn2 && 2 * Z(nn - 5) < Z(nn - 7)) {
      ttype[0] = -10;
      s = THIRD * dmin2;
      if (Z(nn - 5) > Z(nn - 7)) {
        tau[0] = tau0;
        return;
      }
      b1 = Z(nn - 5) / Z(nn - 7);
      b2 = b1;
      if (b2 !== 0) {
        for (i4 = 4 * n0 - 9 + pp; i4 >= 4 * i0 - 1 + pp; i4 -= 4) {
          if (Z(i4) > Z(i4 - 2)) {
            tau[0] = tau0;
            return;
          }
          b1 *= Z(i4) / Z(i4 - 2);
          b2 += b1;
          if (HUNDRD * b1 < b2) {
            break;
          }
        }
      }
      b2 = Math.sqrt(CNST3 * b2);
      a2 = dmin2 / (1 + b2 * b2);
      gap2 = Z(nn - 7) + Z(nn - 9) - Math.sqrt(Z(nn - 11)) * Math.sqrt(Z(nn - 9)) - a2;
      if (gap2 > 0 && gap2 > b2 * a2) {
        s = Math.max(s, a2 * (1 - CNST2 * a2 * (b2 / gap2) * b2));
      } else {
        s = Math.max(s, a2 * (1 - CNST2 * b2));
      }
    } else {
      s = QURTR * dmin2;
      ttype[0] = -11;
    }
  } else if (n0in > n0 + 2) {
    s = 0;
    ttype[0] = -12;
  }
  tau[0] = s;
}
var base_default54 = dlasq4;

// ../../../../../blahpack/lib/lapack/dlasq5/lib/base.js
function dlasq5(i0, n0, z, strideZ, offsetZ, pp, tau, sigma, dmin, dmin1, dmin2, dn, dnm1, dnm2, ieee, eps) {
  let emin, dminLocal, temp, j4p2, j4, d;
  if (n0 - i0 - 1 <= 0) {
    dmin[0] = 0;
    dmin1[0] = 0;
    dmin2[0] = 0;
    dn[0] = 0;
    dnm1[0] = 0;
    dnm2[0] = 0;
    return;
  }
  const dthresh = eps * (sigma + tau);
  if (tau < dthresh * 0.5) {
    tau = 0;
  }
  function Z(k) {
    return z[offsetZ + (k - 1) * strideZ];
  }
  function setZ(k, val) {
    z[offsetZ + (k - 1) * strideZ] = val;
  }
  if (tau === 0) {
    j4 = 4 * i0 + pp - 3;
    emin = Z(j4 + 4);
    d = Z(j4) - tau;
    dminLocal = d;
    dmin1[0] = -Z(j4);
    if (ieee) {
      if (pp === 0) {
        for (j4 = 4 * i0; j4 <= 4 * (n0 - 3); j4 += 4) {
          setZ(j4 - 2, d + Z(j4 - 1));
          temp = Z(j4 + 1) / Z(j4 - 2);
          d = d * temp - tau;
          if (d < dthresh) {
            d = 0;
          }
          dminLocal = Math.min(dminLocal, d);
          setZ(j4, Z(j4 - 1) * temp);
          emin = Math.min(Z(j4), emin);
        }
      } else {
        for (j4 = 4 * i0; j4 <= 4 * (n0 - 3); j4 += 4) {
          setZ(j4 - 3, d + Z(j4));
          temp = Z(j4 + 2) / Z(j4 - 3);
          d = d * temp - tau;
          if (d < dthresh) {
            d = 0;
          }
          dminLocal = Math.min(dminLocal, d);
          setZ(j4 - 1, Z(j4) * temp);
          emin = Math.min(Z(j4 - 1), emin);
        }
      }
      dnm2[0] = d;
      dmin2[0] = dminLocal;
      j4 = 4 * (n0 - 2) - pp;
      j4p2 = j4 + 2 * pp - 1;
      setZ(j4 - 2, dnm2[0] + Z(j4p2));
      setZ(j4, Z(j4p2 + 2) * (Z(j4p2) / Z(j4 - 2)));
      dnm1[0] = Z(j4p2 + 2) * (dnm2[0] / Z(j4 - 2)) - tau;
      dminLocal = Math.min(dminLocal, dnm1[0]);
      dmin1[0] = dminLocal;
      j4 += 4;
      j4p2 = j4 + 2 * pp - 1;
      setZ(j4 - 2, dnm1[0] + Z(j4p2));
      setZ(j4, Z(j4p2 + 2) * (Z(j4p2) / Z(j4 - 2)));
      dn[0] = Z(j4p2 + 2) * (dnm1[0] / Z(j4 - 2)) - tau;
      dminLocal = Math.min(dminLocal, dn[0]);
    } else {
      if (pp === 0) {
        for (j4 = 4 * i0; j4 <= 4 * (n0 - 3); j4 += 4) {
          setZ(j4 - 2, d + Z(j4 - 1));
          if (d < 0) {
            dmin[0] = dminLocal;
            dmin2[0] = 0;
            dn[0] = 0;
            dnm1[0] = 0;
            dnm2[0] = 0;
            return;
          }
          setZ(j4, Z(j4 + 1) * (Z(j4 - 1) / Z(j4 - 2)));
          d = Z(j4 + 1) * (d / Z(j4 - 2)) - tau;
          if (d < dthresh) {
            d = 0;
          }
          dminLocal = Math.min(dminLocal, d);
          emin = Math.min(emin, Z(j4));
        }
      } else {
        for (j4 = 4 * i0; j4 <= 4 * (n0 - 3); j4 += 4) {
          setZ(j4 - 3, d + Z(j4));
          if (d < 0) {
            dmin[0] = dminLocal;
            dmin2[0] = 0;
            dn[0] = 0;
            dnm1[0] = 0;
            dnm2[0] = 0;
            return;
          }
          setZ(j4 - 1, Z(j4 + 2) * (Z(j4) / Z(j4 - 3)));
          d = Z(j4 + 2) * (d / Z(j4 - 3)) - tau;
          if (d < dthresh) {
            d = 0;
          }
          dminLocal = Math.min(dminLocal, d);
          emin = Math.min(emin, Z(j4 - 1));
        }
      }
      dnm2[0] = d;
      dmin2[0] = dminLocal;
      j4 = 4 * (n0 - 2) - pp;
      j4p2 = j4 + 2 * pp - 1;
      setZ(j4 - 2, dnm2[0] + Z(j4p2));
      if (dnm2[0] < 0) {
        dmin[0] = dminLocal;
        dn[0] = 0;
        dnm1[0] = 0;
        return;
      }
      setZ(j4, Z(j4p2 + 2) * (Z(j4p2) / Z(j4 - 2)));
      dnm1[0] = Z(j4p2 + 2) * (dnm2[0] / Z(j4 - 2)) - tau;
      dminLocal = Math.min(dminLocal, dnm1[0]);
      dmin1[0] = dminLocal;
      j4 += 4;
      j4p2 = j4 + 2 * pp - 1;
      setZ(j4 - 2, dnm1[0] + Z(j4p2));
      if (dnm1[0] < 0) {
        dmin[0] = dminLocal;
        dn[0] = 0;
        return;
      }
      setZ(j4, Z(j4p2 + 2) * (Z(j4p2) / Z(j4 - 2)));
      dn[0] = Z(j4p2 + 2) * (dnm1[0] / Z(j4 - 2)) - tau;
      dminLocal = Math.min(dminLocal, dn[0]);
    }
  } else {
    j4 = 4 * i0 + pp - 3;
    emin = Z(j4 + 4);
    d = Z(j4) - tau;
    dminLocal = d;
    dmin1[0] = -Z(j4);
    if (ieee) {
      if (pp === 0) {
        for (j4 = 4 * i0; j4 <= 4 * (n0 - 3); j4 += 4) {
          setZ(j4 - 2, d + Z(j4 - 1));
          temp = Z(j4 + 1) / Z(j4 - 2);
          d = d * temp - tau;
          dminLocal = Math.min(dminLocal, d);
          setZ(j4, Z(j4 - 1) * temp);
          emin = Math.min(Z(j4), emin);
        }
      } else {
        for (j4 = 4 * i0; j4 <= 4 * (n0 - 3); j4 += 4) {
          setZ(j4 - 3, d + Z(j4));
          temp = Z(j4 + 2) / Z(j4 - 3);
          d = d * temp - tau;
          dminLocal = Math.min(dminLocal, d);
          setZ(j4 - 1, Z(j4) * temp);
          emin = Math.min(Z(j4 - 1), emin);
        }
      }
      dnm2[0] = d;
      dmin2[0] = dminLocal;
      j4 = 4 * (n0 - 2) - pp;
      j4p2 = j4 + 2 * pp - 1;
      setZ(j4 - 2, dnm2[0] + Z(j4p2));
      setZ(j4, Z(j4p2 + 2) * (Z(j4p2) / Z(j4 - 2)));
      dnm1[0] = Z(j4p2 + 2) * (dnm2[0] / Z(j4 - 2)) - tau;
      dminLocal = Math.min(dminLocal, dnm1[0]);
      dmin1[0] = dminLocal;
      j4 += 4;
      j4p2 = j4 + 2 * pp - 1;
      setZ(j4 - 2, dnm1[0] + Z(j4p2));
      setZ(j4, Z(j4p2 + 2) * (Z(j4p2) / Z(j4 - 2)));
      dn[0] = Z(j4p2 + 2) * (dnm1[0] / Z(j4 - 2)) - tau;
      dminLocal = Math.min(dminLocal, dn[0]);
    } else {
      if (pp === 0) {
        for (j4 = 4 * i0; j4 <= 4 * (n0 - 3); j4 += 4) {
          setZ(j4 - 2, d + Z(j4 - 1));
          if (d < 0) {
            dmin[0] = dminLocal;
            dmin2[0] = 0;
            dn[0] = 0;
            dnm1[0] = 0;
            dnm2[0] = 0;
            return;
          }
          setZ(j4, Z(j4 + 1) * (Z(j4 - 1) / Z(j4 - 2)));
          d = Z(j4 + 1) * (d / Z(j4 - 2)) - tau;
          dminLocal = Math.min(dminLocal, d);
          emin = Math.min(emin, Z(j4));
        }
      } else {
        for (j4 = 4 * i0; j4 <= 4 * (n0 - 3); j4 += 4) {
          setZ(j4 - 3, d + Z(j4));
          if (d < 0) {
            dmin[0] = dminLocal;
            dmin2[0] = 0;
            dn[0] = 0;
            dnm1[0] = 0;
            dnm2[0] = 0;
            return;
          }
          setZ(j4 - 1, Z(j4 + 2) * (Z(j4) / Z(j4 - 3)));
          d = Z(j4 + 2) * (d / Z(j4 - 3)) - tau;
          dminLocal = Math.min(dminLocal, d);
          emin = Math.min(emin, Z(j4 - 1));
        }
      }
      dnm2[0] = d;
      dmin2[0] = dminLocal;
      j4 = 4 * (n0 - 2) - pp;
      j4p2 = j4 + 2 * pp - 1;
      setZ(j4 - 2, dnm2[0] + Z(j4p2));
      if (dnm2[0] < 0) {
        dmin[0] = dminLocal;
        dn[0] = 0;
        dnm1[0] = 0;
        return;
      }
      setZ(j4, Z(j4p2 + 2) * (Z(j4p2) / Z(j4 - 2)));
      dnm1[0] = Z(j4p2 + 2) * (dnm2[0] / Z(j4 - 2)) - tau;
      dminLocal = Math.min(dminLocal, dnm1[0]);
      dmin1[0] = dminLocal;
      j4 += 4;
      j4p2 = j4 + 2 * pp - 1;
      setZ(j4 - 2, dnm1[0] + Z(j4p2));
      if (dnm1[0] < 0) {
        dmin[0] = dminLocal;
        dn[0] = 0;
        return;
      }
      setZ(j4, Z(j4p2 + 2) * (Z(j4p2) / Z(j4 - 2)));
      dn[0] = Z(j4p2 + 2) * (dnm1[0] / Z(j4 - 2)) - tau;
      dminLocal = Math.min(dminLocal, dn[0]);
    }
  }
  setZ(j4 + 2, dn[0]);
  setZ(4 * n0 - pp, emin);
  dmin[0] = dminLocal;
}
var base_default55 = dlasq5;

// ../../../../../blahpack/lib/lapack/dlasq6/lib/base.js
function dlasq6(i0, n0, z, strideZ, offsetZ, pp, dmin, dmin1, dmin2, dn, dnm1, dnm2) {
  let emin, dminLocal, temp, j4p2, j4, d;
  if (n0 - i0 - 1 <= 0) {
    dmin[0] = 0;
    dmin1[0] = 0;
    dmin2[0] = 0;
    dn[0] = 0;
    dnm1[0] = 0;
    dnm2[0] = 0;
    return;
  }
  const safmin = base_default("safe-minimum");
  function Z(k) {
    return z[offsetZ + (k - 1) * strideZ];
  }
  function setZ(k, val) {
    z[offsetZ + (k - 1) * strideZ] = val;
  }
  j4 = 4 * i0 + pp - 3;
  emin = Z(j4 + 4);
  d = Z(j4);
  dminLocal = d;
  if (pp === 0) {
    for (j4 = 4 * i0; j4 <= 4 * (n0 - 3); j4 += 4) {
      setZ(j4 - 2, d + Z(j4 - 1));
      if (Z(j4 - 2) === 0) {
        setZ(j4, 0);
        d = Z(j4 + 1);
        dminLocal = d;
        emin = 0;
      } else if (safmin * Z(j4 + 1) < Z(j4 - 2) && safmin * Z(j4 - 2) < Z(j4 + 1)) {
        temp = Z(j4 + 1) / Z(j4 - 2);
        setZ(j4, Z(j4 - 1) * temp);
        d *= temp;
      } else {
        setZ(j4, Z(j4 + 1) * (Z(j4 - 1) / Z(j4 - 2)));
        d = Z(j4 + 1) * (d / Z(j4 - 2));
      }
      dminLocal = Math.min(dminLocal, d);
      emin = Math.min(emin, Z(j4));
    }
  } else {
    for (j4 = 4 * i0; j4 <= 4 * (n0 - 3); j4 += 4) {
      setZ(j4 - 3, d + Z(j4));
      if (Z(j4 - 3) === 0) {
        setZ(j4 - 1, 0);
        d = Z(j4 + 2);
        dminLocal = d;
        emin = 0;
      } else if (safmin * Z(j4 + 2) < Z(j4 - 3) && safmin * Z(j4 - 3) < Z(j4 + 2)) {
        temp = Z(j4 + 2) / Z(j4 - 3);
        setZ(j4 - 1, Z(j4) * temp);
        d *= temp;
      } else {
        setZ(j4 - 1, Z(j4 + 2) * (Z(j4) / Z(j4 - 3)));
        d = Z(j4 + 2) * (d / Z(j4 - 3));
      }
      dminLocal = Math.min(dminLocal, d);
      emin = Math.min(emin, Z(j4 - 1));
    }
  }
  dnm2[0] = d;
  dmin2[0] = dminLocal;
  j4 = 4 * (n0 - 2) - pp;
  j4p2 = j4 + 2 * pp - 1;
  setZ(j4 - 2, dnm2[0] + Z(j4p2));
  if (Z(j4 - 2) === 0) {
    setZ(j4, 0);
    dnm1[0] = Z(j4p2 + 2);
    dminLocal = dnm1[0];
    emin = 0;
  } else if (safmin * Z(j4p2 + 2) < Z(j4 - 2) && safmin * Z(j4 - 2) < Z(j4p2 + 2)) {
    temp = Z(j4p2 + 2) / Z(j4 - 2);
    setZ(j4, Z(j4p2) * temp);
    dnm1[0] = dnm2[0] * temp;
  } else {
    setZ(j4, Z(j4p2 + 2) * (Z(j4p2) / Z(j4 - 2)));
    dnm1[0] = Z(j4p2 + 2) * (dnm2[0] / Z(j4 - 2));
  }
  dminLocal = Math.min(dminLocal, dnm1[0]);
  dmin1[0] = dminLocal;
  j4 += 4;
  j4p2 = j4 + 2 * pp - 1;
  setZ(j4 - 2, dnm1[0] + Z(j4p2));
  if (Z(j4 - 2) === 0) {
    setZ(j4, 0);
    dn[0] = Z(j4p2 + 2);
    dminLocal = dn[0];
    emin = 0;
  } else if (safmin * Z(j4p2 + 2) < Z(j4 - 2) && safmin * Z(j4 - 2) < Z(j4p2 + 2)) {
    temp = Z(j4p2 + 2) / Z(j4 - 2);
    setZ(j4, Z(j4p2) * temp);
    dn[0] = dnm1[0] * temp;
  } else {
    setZ(j4, Z(j4p2 + 2) * (Z(j4p2) / Z(j4 - 2)));
    dn[0] = Z(j4p2 + 2) * (dnm1[0] / Z(j4 - 2));
  }
  dminLocal = Math.min(dminLocal, dn[0]);
  setZ(j4 + 2, dn[0]);
  setZ(4 * n0 - pp, emin);
  dmin[0] = dminLocal;
}
var base_default56 = dlasq6;

// ../../../../../blahpack/lib/lapack/dlasq3/lib/base.js
var CBIAS = 1.5;
var QURTR2 = 0.25;
var HALF5 = 0.5;
var ONE8 = 1;
var TWO2 = 2;
var HUNDRD2 = 100;
var ZERO6 = 0;
function dlasq3(i0, n0, z, strideZ, offsetZ, pp, dmin, sigma, desig, qmax, nfail, iter, ndiv, ieee, ttype, dmin1, dmin2, dn, dn1, dn2, g, tau) {
  const tauOut = new Float64Array(1);
  const ttypeOut = new Int32Array(1);
  const gOut = new Float64Array(1);
  const dminOut = new Float64Array(1);
  const dmin1Out = new Float64Array(1);
  const dmin2Out = new Float64Array(1);
  const dnOut = new Float64Array(1);
  const dnm1 = new Float64Array(1);
  const dnm2 = new Float64Array(1);
  let ipn4, temp, nn, j4, s, t;
  function Z(idx) {
    return z[offsetZ + (idx - 1) * strideZ];
  }
  function setZ(idx, val) {
    z[offsetZ + (idx - 1) * strideZ] = val;
  }
  const n0in = n0[0];
  const eps = base_default("precision");
  const tol = eps * HUNDRD2;
  const tol2 = tol * tol;
  while (true) {
    if (n0[0] < i0) {
      return z;
    }
    if (n0[0] === i0) {
      setZ(4 * n0[0] - 3, Z(4 * n0[0] + pp[0] - 3) + sigma[0]);
      n0[0] -= 1;
      continue;
    }
    nn = 4 * n0[0] + pp[0];
    if (n0[0] === i0 + 1) {
    } else if (Z(nn - 5) > tol2 * (sigma[0] + Z(nn - 3)) && Z(nn - 2 * pp[0] - 4) > tol2 * Z(nn - 7)) {
      if (Z(nn - 9) > tol2 * sigma[0] && Z(nn - 2 * pp[0] - 8) > tol2 * Z(nn - 11)) {
        break;
      }
    } else {
      setZ(4 * n0[0] - 3, Z(4 * n0[0] + pp[0] - 3) + sigma[0]);
      n0[0] -= 1;
      continue;
    }
    if (Z(nn - 3) > Z(nn - 7)) {
      s = Z(nn - 3);
      setZ(nn - 3, Z(nn - 7));
      setZ(nn - 7, s);
    }
    t = HALF5 * (Z(nn - 7) - Z(nn - 3) + Z(nn - 5));
    if (Z(nn - 5) > Z(nn - 3) * tol2 && t !== ZERO6) {
      s = Z(nn - 3) * (Z(nn - 5) / t);
      if (s <= t) {
        s = Z(nn - 3) * (Z(nn - 5) / (t * (ONE8 + Math.sqrt(ONE8 + s / t))));
      } else {
        s = Z(nn - 3) * (Z(nn - 5) / (t + Math.sqrt(t) * Math.sqrt(t + s)));
      }
      t = Z(nn - 7) + (s + Z(nn - 5));
      setZ(nn - 3, Z(nn - 3) * (Z(nn - 7) / t));
      setZ(nn - 7, t);
    }
    setZ(4 * n0[0] - 7, Z(nn - 7) + sigma[0]);
    setZ(4 * n0[0] - 3, Z(nn - 3) + sigma[0]);
    n0[0] -= 2;
    continue;
  }
  if (pp[0] === 2) {
    pp[0] = 0;
  }
  if (dmin[0] <= ZERO6 || n0[0] < n0in) {
    if (CBIAS * Z(4 * i0 + pp[0] - 3) < Z(4 * n0[0] + pp[0] - 3)) {
      ipn4 = 4 * (i0 + n0[0]);
      for (j4 = 4 * i0; j4 <= 2 * (i0 + n0[0] - 1); j4 += 4) {
        temp = Z(j4 - 3);
        setZ(j4 - 3, Z(ipn4 - j4 - 3));
        setZ(ipn4 - j4 - 3, temp);
        temp = Z(j4 - 2);
        setZ(j4 - 2, Z(ipn4 - j4 - 2));
        setZ(ipn4 - j4 - 2, temp);
        temp = Z(j4 - 1);
        setZ(j4 - 1, Z(ipn4 - j4 - 5));
        setZ(ipn4 - j4 - 5, temp);
        temp = Z(j4);
        setZ(j4, Z(ipn4 - j4 - 4));
        setZ(ipn4 - j4 - 4, temp);
      }
      if (n0[0] - i0 <= 4) {
        setZ(4 * n0[0] + pp[0] - 1, Z(4 * i0 + pp[0] - 1));
        setZ(4 * n0[0] - pp[0], Z(4 * i0 - pp[0]));
      }
      dmin2[0] = Math.min(dmin2[0], Z(4 * n0[0] + pp[0] - 1));
      setZ(4 * n0[0] + pp[0] - 1, Math.min(Z(4 * n0[0] + pp[0] - 1), Z(4 * i0 + pp[0] - 1), Z(4 * i0 + pp[0] + 3)));
      setZ(4 * n0[0] - pp[0], Math.min(Z(4 * n0[0] - pp[0]), Z(4 * i0 - pp[0]), Z(4 * i0 - pp[0] + 4)));
      qmax[0] = Math.max(qmax[0], Z(4 * i0 + pp[0] - 3), Z(4 * i0 + pp[0] + 1));
      dmin[0] = -ZERO6;
    }
  }
  tauOut[0] = tau[0];
  ttypeOut[0] = ttype[0];
  gOut[0] = g[0];
  base_default54(i0, n0[0], z, strideZ, offsetZ, pp[0], n0in, dmin[0], dmin1[0], dmin2[0], dn[0], dn1[0], dn2[0], tauOut, ttypeOut, gOut);
  tau[0] = tauOut[0];
  ttype[0] = ttypeOut[0];
  g[0] = gOut[0];
  while (true) {
    base_default55(i0, n0[0], z, strideZ, offsetZ, pp[0], tau[0], sigma[0], dminOut, dmin1Out, dmin2Out, dnOut, dnm1, dnm2, ieee, eps);
    dmin[0] = dminOut[0];
    dmin1[0] = dmin1Out[0];
    dmin2[0] = dmin2Out[0];
    dn[0] = dnOut[0];
    dn1[0] = dnm1[0];
    dn2[0] = dnm2[0];
    ndiv[0] += n0[0] - i0 + 2;
    iter[0] += 1;
    if (dmin[0] >= ZERO6 && dmin1[0] >= ZERO6) {
      break;
    } else if (dmin[0] < ZERO6 && dmin1[0] > ZERO6 && Z(4 * (n0[0] - 1) - pp[0]) < tol * (sigma[0] + dn1[0]) && Math.abs(dn[0]) < tol * sigma[0]) {
      setZ(4 * (n0[0] - 1) - pp[0] + 2, ZERO6);
      dmin[0] = ZERO6;
      break;
    } else if (dmin[0] < ZERO6) {
      nfail[0] += 1;
      if (ttype[0] < -22) {
        tau[0] = ZERO6;
      } else if (dmin1[0] > ZERO6) {
        tau[0] = (tau[0] + dmin[0]) * (ONE8 - TWO2 * eps);
        ttype[0] -= 11;
      } else {
        tau[0] *= QURTR2;
        ttype[0] -= 12;
      }
      continue;
    } else if (base_default53(dmin[0])) {
      if (tau[0] === ZERO6) {
        base_default56(i0, n0[0], z, strideZ, offsetZ, pp[0], dminOut, dmin1Out, dmin2Out, dnOut, dnm1, dnm2);
        dmin[0] = dminOut[0];
        dmin1[0] = dmin1Out[0];
        dmin2[0] = dmin2Out[0];
        dn[0] = dnOut[0];
        dn1[0] = dnm1[0];
        dn2[0] = dnm2[0];
        ndiv[0] += n0[0] - i0 + 2;
        iter[0] += 1;
        tau[0] = ZERO6;
        break;
      }
      tau[0] = ZERO6;
      continue;
    } else {
      base_default56(i0, n0[0], z, strideZ, offsetZ, pp[0], dminOut, dmin1Out, dmin2Out, dnOut, dnm1, dnm2);
      dmin[0] = dminOut[0];
      dmin1[0] = dmin1Out[0];
      dmin2[0] = dmin2Out[0];
      dn[0] = dnOut[0];
      dn1[0] = dnm1[0];
      dn2[0] = dnm2[0];
      ndiv[0] += n0[0] - i0 + 2;
      iter[0] += 1;
      tau[0] = ZERO6;
      break;
    }
  }
  if (tau[0] < sigma[0]) {
    desig[0] += tau[0];
    t = sigma[0] + desig[0];
    desig[0] -= t - sigma[0];
  } else {
    t = sigma[0] + tau[0];
    desig[0] = sigma[0] - (t - tau[0]) + desig[0];
  }
  sigma[0] = t;
  return z;
}
var base_default57 = dlasq3;

// ../../../../../blahpack/lib/lapack/dlasrt/lib/base.js
var SELECT = 20;
function dlasrt(id, N, d, strideD, offsetD) {
  let stkpnt, start, dmnmx, endd, dir, tmp, d1, d2, d3, i, j;
  dir = -1;
  if (id === "decreasing") {
    dir = 0;
  } else if (id === "increasing") {
    dir = 1;
  }
  if (dir === -1) {
    return -1;
  }
  if (N < 0) {
    return -2;
  }
  if (N <= 1) {
    return 0;
  }
  stkpnt = 1;
  const stack = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  stack[0] = 0;
  stack[1] = N - 1;
  while (stkpnt > 0) {
    stkpnt -= 1;
    start = stack[2 * stkpnt];
    endd = stack[2 * stkpnt + 1];
    if (endd - start <= SELECT && endd - start > 0) {
      if (dir === 0) {
        for (i = start + 1; i <= endd; i++) {
          for (j = i; j >= start + 1; j--) {
            if (d[offsetD + j * strideD] > d[offsetD + (j - 1) * strideD]) {
              dmnmx = d[offsetD + j * strideD];
              d[offsetD + j * strideD] = d[offsetD + (j - 1) * strideD];
              d[offsetD + (j - 1) * strideD] = dmnmx;
            } else {
              break;
            }
          }
        }
      } else {
        for (i = start + 1; i <= endd; i++) {
          for (j = i; j >= start + 1; j--) {
            if (d[offsetD + j * strideD] < d[offsetD + (j - 1) * strideD]) {
              dmnmx = d[offsetD + j * strideD];
              d[offsetD + j * strideD] = d[offsetD + (j - 1) * strideD];
              d[offsetD + (j - 1) * strideD] = dmnmx;
            } else {
              break;
            }
          }
        }
      }
    } else if (endd - start > SELECT) {
      d1 = d[offsetD + start * strideD];
      d2 = d[offsetD + endd * strideD];
      i = (start + endd) / 2 | 0;
      d3 = d[offsetD + i * strideD];
      if (d1 < d2) {
        if (d3 < d1) {
          dmnmx = d1;
        } else if (d3 < d2) {
          dmnmx = d3;
        } else {
          dmnmx = d2;
        }
      } else if (d3 < d2) {
        dmnmx = d2;
      } else if (d3 < d1) {
        dmnmx = d3;
      } else {
        dmnmx = d1;
      }
      if (dir === 0) {
        i = start - 1;
        j = endd + 1;
        while (true) {
          do {
            j -= 1;
          } while (d[offsetD + j * strideD] < dmnmx);
          do {
            i += 1;
          } while (d[offsetD + i * strideD] > dmnmx);
          if (i < j) {
            tmp = d[offsetD + i * strideD];
            d[offsetD + i * strideD] = d[offsetD + j * strideD];
            d[offsetD + j * strideD] = tmp;
          } else {
            break;
          }
        }
      } else {
        i = start - 1;
        j = endd + 1;
        while (true) {
          do {
            j -= 1;
          } while (d[offsetD + j * strideD] > dmnmx);
          do {
            i += 1;
          } while (d[offsetD + i * strideD] < dmnmx);
          if (i < j) {
            tmp = d[offsetD + i * strideD];
            d[offsetD + i * strideD] = d[offsetD + j * strideD];
            d[offsetD + j * strideD] = tmp;
          } else {
            break;
          }
        }
      }
      if (j - start > endd - j - 1) {
        stack[2 * stkpnt] = start;
        stack[2 * stkpnt + 1] = j;
        stkpnt += 1;
        stack[2 * stkpnt] = j + 1;
        stack[2 * stkpnt + 1] = endd;
        stkpnt += 1;
      } else {
        stack[2 * stkpnt] = j + 1;
        stack[2 * stkpnt + 1] = endd;
        stkpnt += 1;
        stack[2 * stkpnt] = start;
        stack[2 * stkpnt + 1] = j;
        stkpnt += 1;
      }
    }
  }
  return 0;
}
var base_default58 = dlasrt;

// ../../../../../blahpack/lib/lapack/dlasq2/lib/base.js
var CBIAS2 = 1.5;
var ZERO7 = 0;
var HALF6 = 0.5;
var ONE9 = 1;
var TWO3 = 2;
var FOUR = 4;
var HUNDRD3 = 100;
var NBIG_FACTOR = 100;
function dlasq2(N, z, strideZ, offsetZ) {
  const n0Out = new Int32Array(1);
  const ppOut = new Int32Array(1);
  const dminOut = new Float64Array(1);
  const sigmaOut = new Float64Array(1);
  const desigOut = new Float64Array(1);
  const qmaxOut = new Float64Array(1);
  const nfailOut = new Int32Array(1);
  const iterOut = new Int32Array(1);
  const ndivOut = new Int32Array(1);
  const ttypeOut = new Int32Array(1);
  const dmin1Out = new Float64Array(1);
  const dmin2Out = new Float64Array(1);
  const dnOut = new Float64Array(1);
  const dn1Out = new Float64Array(1);
  const dn2Out = new Float64Array(1);
  const gOut = new Float64Array(1);
  const tauOut = new Float64Array(1);
  let deemin, oldemn, iwhila, iwhilb, desig, dmin1, dmin2, sigma, tempq;
  let tempe, ttype, nfail, emax, emin, info, iter, nbig, ndiv, ipn4, kmin;
  let dmin, qmax, qmin, temp, zmax, splt, dee, tau, dn1, dn2, pp, i0, i1, i4;
  let ieee, n0, n1, dn, d, e, g, k, s, t;
  function Z(idx) {
    return z[offsetZ + (idx - 1) * strideZ];
  }
  function setZ(idx, val) {
    z[offsetZ + (idx - 1) * strideZ] = val;
  }
  info = 0;
  const eps = base_default("precision");
  const safmin = base_default("safe-minimum");
  const tol = eps * HUNDRD3;
  const tol2 = tol * tol;
  if (N < 0) {
    return -1;
  }
  if (N === 0) {
    return 0;
  }
  if (N === 1) {
    if (Z(1) < ZERO7) {
      return -201;
    }
    return 0;
  }
  if (N === 2) {
    if (Z(1) < ZERO7) {
      return -201;
    }
    if (Z(2) < ZERO7) {
      return -202;
    }
    if (Z(3) < ZERO7) {
      return -203;
    }
    if (Z(3) > Z(1)) {
      d = Z(3);
      setZ(3, Z(1));
      setZ(1, d);
    }
    setZ(5, Z(1) + Z(2) + Z(3));
    if (Z(2) > Z(3) * tol2) {
      t = HALF6 * (Z(1) - Z(3) + Z(2));
      s = Z(3) * (Z(2) / t);
      if (s <= t) {
        s = Z(3) * (Z(2) / (t * (ONE9 + Math.sqrt(ONE9 + s / t))));
      } else {
        s = Z(3) * (Z(2) / (t + Math.sqrt(t) * Math.sqrt(t + s)));
      }
      t = Z(1) + (s + Z(2));
      setZ(3, Z(3) * (Z(1) / t));
      setZ(1, t);
    }
    setZ(2, Z(3));
    setZ(6, Z(2) + Z(1));
    return 0;
  }
  setZ(2 * N, ZERO7);
  emin = Z(2);
  qmax = ZERO7;
  zmax = ZERO7;
  d = ZERO7;
  e = ZERO7;
  for (k = 1; k <= 2 * (N - 1); k += 2) {
    if (Z(k) < ZERO7) {
      return -(200 + k);
    }
    if (Z(k + 1) < ZERO7) {
      return -(200 + k + 1);
    }
    d += Z(k);
    e += Z(k + 1);
    qmax = Math.max(qmax, Z(k));
    emin = Math.min(emin, Z(k + 1));
    zmax = Math.max(qmax, zmax, Z(k + 1));
  }
  if (Z(2 * N - 1) < ZERO7) {
    return -(200 + 2 * N - 1);
  }
  d += Z(2 * N - 1);
  qmax = Math.max(qmax, Z(2 * N - 1));
  zmax = Math.max(qmax, zmax);
  if (e === ZERO7) {
    for (k = 2; k <= N; k++) {
      setZ(k, Z(2 * k - 1));
    }
    base_default58("decreasing", N, z, strideZ, offsetZ);
    setZ(2 * N - 1, d);
    return 0;
  }
  const trace = d + e;
  if (trace === ZERO7) {
    setZ(2 * N - 1, ZERO7);
    return 0;
  }
  ieee = base_default34(10, "DLASQ2", "N", 1, 2, 3, 4) === 1;
  for (k = 2 * N; k >= 2; k -= 2) {
    setZ(2 * k, ZERO7);
    setZ(2 * k - 1, Z(k));
    setZ(2 * k - 2, ZERO7);
    setZ(2 * k - 3, Z(k - 1));
  }
  i0 = 1;
  n0 = N;
  if (CBIAS2 * Z(4 * i0 - 3) < Z(4 * n0 - 3)) {
    ipn4 = 4 * (i0 + n0);
    for (i4 = 4 * i0; i4 <= 2 * (i0 + n0 - 1); i4 += 4) {
      temp = Z(i4 - 3);
      setZ(i4 - 3, Z(ipn4 - i4 - 3));
      setZ(ipn4 - i4 - 3, temp);
      temp = Z(i4 - 1);
      setZ(i4 - 1, Z(ipn4 - i4 - 5));
      setZ(ipn4 - i4 - 5, temp);
    }
  }
  pp = 0;
  for (k = 1; k <= 2; k++) {
    d = Z(4 * n0 + pp - 3);
    for (i4 = 4 * (n0 - 1) + pp; i4 >= 4 * i0 + pp; i4 -= 4) {
      if (Z(i4 - 1) <= tol2 * d) {
        setZ(i4 - 1, -ZERO7);
        d = Z(i4 - 3);
      } else {
        d = Z(i4 - 3) * (d / (d + Z(i4 - 1)));
      }
    }
    emin = Z(4 * i0 + pp + 1);
    d = Z(4 * i0 + pp - 3);
    for (i4 = 4 * i0 + pp; i4 <= 4 * (n0 - 1) + pp; i4 += 4) {
      setZ(i4 - 2 * pp - 2, d + Z(i4 - 1));
      if (Z(i4 - 1) <= tol2 * d) {
        setZ(i4 - 1, -ZERO7);
        setZ(i4 - 2 * pp - 2, d);
        setZ(i4 - 2 * pp, ZERO7);
        d = Z(i4 + 1);
      } else if (safmin * Z(i4 + 1) < Z(i4 - 2 * pp - 2) && safmin * Z(i4 - 2 * pp - 2) < Z(i4 + 1)) {
        temp = Z(i4 + 1) / Z(i4 - 2 * pp - 2);
        setZ(i4 - 2 * pp, Z(i4 - 1) * temp);
        d *= temp;
      } else {
        setZ(i4 - 2 * pp, Z(i4 + 1) * (Z(i4 - 1) / Z(i4 - 2 * pp - 2)));
        d = Z(i4 + 1) * (d / Z(i4 - 2 * pp - 2));
      }
      emin = Math.min(emin, Z(i4 - 2 * pp));
    }
    setZ(4 * n0 - pp - 2, d);
    qmax = Z(4 * i0 - pp - 2);
    for (i4 = 4 * i0 - pp + 2; i4 <= 4 * n0 - pp - 2; i4 += 4) {
      qmax = Math.max(qmax, Z(i4));
    }
    pp = 1 - pp;
  }
  ttype = 0;
  dmin1 = ZERO7;
  dmin2 = ZERO7;
  dn = ZERO7;
  dn1 = ZERO7;
  dn2 = ZERO7;
  g = ZERO7;
  tau = ZERO7;
  iter = 2;
  nfail = 0;
  ndiv = 2 * (n0 - i0);
  for (iwhila = 1; iwhila <= N + 1; iwhila++) {
    if (n0 < 1) {
      for (k = 2; k <= N; k++) {
        setZ(k, Z(4 * k - 3));
      }
      base_default58("decreasing", N, z, strideZ, offsetZ);
      e = ZERO7;
      for (k = N; k >= 1; k--) {
        e += Z(k);
      }
      setZ(2 * N + 1, trace);
      setZ(2 * N + 2, e);
      setZ(2 * N + 3, iter);
      setZ(2 * N + 4, ndiv / (N * N));
      setZ(2 * N + 5, HUNDRD3 * nfail / iter);
      return 0;
    }
    desig = ZERO7;
    if (n0 === N) {
      sigma = ZERO7;
    } else {
      sigma = -Z(4 * n0 - 1);
    }
    if (sigma < ZERO7) {
      info = 1;
      return info;
    }
    emax = ZERO7;
    if (n0 > i0) {
      emin = Math.abs(Z(4 * n0 - 5));
    } else {
      emin = ZERO7;
    }
    qmin = Z(4 * n0 - 3);
    qmax = qmin;
    for (i4 = 4 * n0; i4 >= 8; i4 -= 4) {
      if (Z(i4 - 5) <= ZERO7) {
        break;
      }
      if (qmin >= FOUR * emax) {
        qmin = Math.min(qmin, Z(i4 - 3));
        emax = Math.max(emax, Z(i4 - 5));
      }
      qmax = Math.max(qmax, Z(i4 - 7) + Z(i4 - 5));
      emin = Math.min(emin, Z(i4 - 5));
    }
    if (i4 < 8) {
      i4 = 4;
    }
    i0 = i4 / 4;
    pp = 0;
    if (n0 - i0 > 1) {
      dee = Z(4 * i0 - 3);
      deemin = dee;
      kmin = i0;
      for (i4 = 4 * i0 + 1; i4 <= 4 * n0 - 3; i4 += 4) {
        dee = Z(i4) * (dee / (dee + Z(i4 - 2)));
        if (dee <= deemin) {
          deemin = dee;
          kmin = (i4 + 3) / 4 | 0;
        }
      }
      if ((kmin - i0) * 2 < n0 - kmin && deemin <= HALF6 * Z(4 * n0 - 3)) {
        ipn4 = 4 * (i0 + n0);
        pp = 2;
        for (i4 = 4 * i0; i4 <= 2 * (i0 + n0 - 1); i4 += 4) {
          temp = Z(i4 - 3);
          setZ(i4 - 3, Z(ipn4 - i4 - 3));
          setZ(ipn4 - i4 - 3, temp);
          temp = Z(i4 - 2);
          setZ(i4 - 2, Z(ipn4 - i4 - 2));
          setZ(ipn4 - i4 - 2, temp);
          temp = Z(i4 - 1);
          setZ(i4 - 1, Z(ipn4 - i4 - 5));
          setZ(ipn4 - i4 - 5, temp);
          temp = Z(i4);
          setZ(i4, Z(ipn4 - i4 - 4));
          setZ(ipn4 - i4 - 4, temp);
        }
      }
    }
    dmin = -Math.max(ZERO7, qmin - TWO3 * Math.sqrt(qmin) * Math.sqrt(emax));
    nbig = NBIG_FACTOR * (n0 - i0 + 1);
    for (iwhilb = 1; iwhilb <= nbig; iwhilb++) {
      if (i0 > n0) {
        break;
      }
      n0Out[0] = n0;
      ppOut[0] = pp;
      dminOut[0] = dmin;
      sigmaOut[0] = sigma;
      desigOut[0] = desig;
      qmaxOut[0] = qmax;
      nfailOut[0] = nfail;
      iterOut[0] = iter;
      ndivOut[0] = ndiv;
      ttypeOut[0] = ttype;
      dmin1Out[0] = dmin1;
      dmin2Out[0] = dmin2;
      dnOut[0] = dn;
      dn1Out[0] = dn1;
      dn2Out[0] = dn2;
      gOut[0] = g;
      tauOut[0] = tau;
      base_default57(i0, n0Out, z, strideZ, offsetZ, ppOut, dminOut, sigmaOut, desigOut, qmaxOut, nfailOut, iterOut, ndivOut, ieee, ttypeOut, dmin1Out, dmin2Out, dnOut, dn1Out, dn2Out, gOut, tauOut);
      n0 = n0Out[0];
      pp = ppOut[0];
      dmin = dminOut[0];
      sigma = sigmaOut[0];
      desig = desigOut[0];
      qmax = qmaxOut[0];
      nfail = nfailOut[0];
      iter = iterOut[0];
      ndiv = ndivOut[0];
      ttype = ttypeOut[0];
      dmin1 = dmin1Out[0];
      dmin2 = dmin2Out[0];
      dn = dnOut[0];
      dn1 = dn1Out[0];
      dn2 = dn2Out[0];
      g = gOut[0];
      tau = tauOut[0];
      pp = 1 - pp;
      if (pp === 0 && n0 - i0 >= 3) {
        if (Z(4 * n0) <= tol2 * qmax || Z(4 * n0 - 1) <= tol2 * sigma) {
          splt = i0 - 1;
          qmax = Z(4 * i0 - 3);
          emin = Z(4 * i0 - 1);
          oldemn = Z(4 * i0);
          for (i4 = 4 * i0; i4 <= 4 * (n0 - 3); i4 += 4) {
            if (Z(i4) <= tol2 * Z(i4 - 3) || Z(i4 - 1) <= tol2 * sigma) {
              setZ(i4 - 1, -sigma);
              splt = i4 / 4 | 0;
              qmax = ZERO7;
              emin = Z(i4 + 3);
              oldemn = Z(i4 + 4);
            } else {
              qmax = Math.max(qmax, Z(i4 + 1));
              emin = Math.min(emin, Z(i4 - 1));
              oldemn = Math.min(oldemn, Z(i4));
            }
          }
          setZ(4 * n0 - 1, emin);
          setZ(4 * n0, oldemn);
          i0 = splt + 1;
        }
      }
    }
    if (iwhilb > nbig) {
      info = 2;
      i1 = i0;
      n1 = n0;
      while (true) {
        tempq = Z(4 * i0 - 3);
        setZ(4 * i0 - 3, Z(4 * i0 - 3) + sigma);
        for (k = i0 + 1; k <= n0; k++) {
          tempe = Z(4 * k - 5);
          setZ(4 * k - 5, Z(4 * k - 5) * (tempq / Z(4 * k - 7)));
          tempq = Z(4 * k - 3);
          setZ(4 * k - 3, Z(4 * k - 3) + sigma + tempe - Z(4 * k - 5));
        }
        if (i1 > 1) {
          n1 = i1 - 1;
          while (i1 >= 2 && Z(4 * i1 - 5) >= ZERO7) {
            i1 -= 1;
          }
          sigma = -Z(4 * n1 - 1);
          i0 = i1;
        } else {
          break;
        }
      }
      for (k = 1; k <= N; k++) {
        setZ(2 * k - 1, Z(4 * k - 3));
        if (k < n0) {
          setZ(2 * k, Z(4 * k - 1));
        } else {
          setZ(2 * k, 0);
        }
      }
      return info;
    }
  }
  return 3;
}
var base_default59 = dlasq2;

// ../../../../../blahpack/lib/lapack/dlasq1/lib/base.js
var ZERO8 = 0;
function dlasq1(N, d, strideD, offsetD, e, strideE, offsetE, WORK, strideWork, offsetWork) {
  const ssmin = new Float64Array(1);
  const ssmax = new Float64Array(1);
  let sigmx, sigmn, info, id, ie, iw, i;
  info = 0;
  if (N < 0) {
    return -1;
  }
  if (N === 0) {
    return 0;
  }
  if (N === 1) {
    d[offsetD] = Math.abs(d[offsetD]);
    return 0;
  }
  if (N === 2) {
    base_default51(d[offsetD], e[offsetE], d[offsetD + strideD], ssmin, ssmax);
    sigmn = ssmin[0];
    sigmx = ssmax[0];
    d[offsetD] = sigmx;
    d[offsetD + strideD] = sigmn;
    return 0;
  }
  sigmx = ZERO8;
  id = offsetD;
  ie = offsetE;
  for (i = 0; i < N - 1; i++) {
    d[id] = Math.abs(d[id]);
    sigmx = Math.max(sigmx, Math.abs(e[ie]));
    id += strideD;
    ie += strideE;
  }
  d[id] = Math.abs(d[id]);
  if (sigmx === ZERO8) {
    base_default58("decreasing", N, d, strideD, offsetD);
    return 0;
  }
  id = offsetD;
  for (i = 0; i < N; i++) {
    sigmx = Math.max(sigmx, d[id]);
    id += strideD;
  }
  const eps = base_default("precision");
  const safmin = base_default("safe-minimum");
  const scale2 = Math.sqrt(eps / safmin);
  base_default52(N, d, strideD, offsetD, WORK, 2 * strideWork, offsetWork);
  base_default52(N - 1, e, strideE, offsetE, WORK, 2 * strideWork, offsetWork + strideWork);
  base_default49("general", 0, 0, sigmx, scale2, 2 * N - 1, 1, WORK, strideWork, (2 * N - 1) * strideWork, offsetWork);
  iw = offsetWork;
  for (i = 0; i < 2 * N - 1; i++) {
    WORK[iw] *= WORK[iw];
    iw += strideWork;
  }
  WORK[offsetWork + (2 * N - 1) * strideWork] = ZERO8;
  info = base_default59(N, WORK, strideWork, offsetWork);
  if (info === 0) {
    iw = offsetWork;
    id = offsetD;
    for (i = 0; i < N; i++) {
      d[id] = Math.sqrt(WORK[iw]);
      id += strideD;
      iw += strideWork;
    }
    base_default49("general", 0, 0, scale2, sigmx, N, 1, d, strideD, N * strideD, offsetD);
  } else if (info === 2) {
    id = offsetD;
    ie = offsetE;
    iw = offsetWork;
    for (i = 0; i < N; i++) {
      d[id] = Math.sqrt(WORK[iw]);
      e[ie] = Math.sqrt(WORK[iw + strideWork]);
      ie += strideE;
      id += strideD;
      iw += 2 * strideWork;
    }
    base_default49("general", 0, 0, scale2, sigmx, N, 1, d, strideD, N * strideD, offsetD);
    base_default49("general", 0, 0, scale2, sigmx, N, 1, e, strideE, N * strideE, offsetE);
  }
  return info;
}
var base_default60 = dlasq1;

// ../../../../../blahpack/lib/lapack/dlasv2/lib/base.js
var EPS3 = 11102230246251565e-32;
function dlasv2(f, g, h, ssmin, ssmax, snr, csr, snl, csl) {
  let gasmal, tsign = NaN, pmax, temp, clt = NaN, crt = NaN;
  let slt = NaN, srt = NaN, ft, fa, ht, ha, mm, tt, d, l, m, r, s, t, a;
  ft = f;
  fa = Math.abs(ft);
  ht = h;
  ha = Math.abs(h);
  pmax = 1;
  const swap = ha > fa;
  if (swap) {
    pmax = 3;
    temp = ft;
    ft = ht;
    ht = temp;
    temp = fa;
    fa = ha;
    ha = temp;
  }
  const gt = g;
  const ga = Math.abs(gt);
  if (ga === 0) {
    ssmin[0] = ha;
    ssmax[0] = fa;
    clt = 1;
    crt = 1;
    slt = 0;
    srt = 0;
  } else {
    gasmal = true;
    if (ga > fa) {
      pmax = 2;
      if (fa / ga < EPS3) {
        gasmal = false;
        ssmax[0] = ga;
        if (ha > 1) {
          ssmin[0] = fa / (ga / ha);
        } else {
          ssmin[0] = fa / ga * ha;
        }
        clt = 1;
        slt = ht / gt;
        srt = 1;
        crt = ft / gt;
      }
    }
    if (gasmal) {
      d = fa - ha;
      if (d === fa) {
        l = 1;
      } else {
        l = d / fa;
      }
      m = gt / ft;
      t = 2 - l;
      mm = m * m;
      tt = t * t;
      s = Math.sqrt(tt + mm);
      if (l === 0) {
        r = Math.abs(m);
      } else {
        r = Math.sqrt(l * l + mm);
      }
      a = 0.5 * (s + r);
      ssmin[0] = ha / a;
      ssmax[0] = fa * a;
      if (mm === 0) {
        if (l === 0) {
          t = copysign(2, ft) * copysign(1, gt);
        } else {
          t = gt / copysign(d, ft) + m / t;
        }
      } else {
        t = (m / (s + t) + m / (r + l)) * (1 + a);
      }
      l = Math.sqrt(t * t + 4);
      crt = 2 / l;
      srt = t / l;
      clt = (crt + srt * m) / a;
      slt = ht / ft * srt / a;
    }
  }
  if (swap) {
    csl[0] = srt;
    snl[0] = crt;
    csr[0] = slt;
    snr[0] = clt;
  } else {
    csl[0] = clt;
    snl[0] = slt;
    csr[0] = crt;
    snr[0] = srt;
  }
  if (pmax === 1) {
    tsign = copysign(1, csr[0]) * copysign(1, csl[0]) * copysign(1, f);
  }
  if (pmax === 2) {
    tsign = copysign(1, snr[0]) * copysign(1, csl[0]) * copysign(1, g);
  }
  if (pmax === 3) {
    tsign = copysign(1, snr[0]) * copysign(1, snl[0]) * copysign(1, h);
  }
  ssmax[0] = copysign(ssmax[0], tsign);
  ssmin[0] = copysign(ssmin[0], tsign * copysign(1, f) * copysign(1, h));
}
var base_default61 = dlasv2;

// ../../../../../blahpack/lib/blas/zdrot/lib/base.js
function zdrot(N, x, strideX, offsetX, y, strideY, offsetY, c, s) {
  let xr, xi, yr, yi, ix, iy, i;
  if (N <= 0) {
    return y;
  }
  const xv = reinterpret(x, 0);
  const yv = reinterpret(y, 0);
  ix = offsetX * 2;
  iy = offsetY * 2;
  const sx = strideX * 2;
  const sy = strideY * 2;
  for (i = 0; i < N; i++) {
    xr = xv[ix];
    xi = xv[ix + 1];
    yr = yv[iy];
    yi = yv[iy + 1];
    xv[ix] = mixed_default.rmulRe(c, xr, xi) + mixed_default.rmulRe(s, yr, yi);
    xv[ix + 1] = mixed_default.rmulIm(c, xr, xi) + mixed_default.rmulIm(s, yr, yi);
    yv[iy] = mixed_default.rmulRe(c, yr, yi) - mixed_default.rmulRe(s, xr, xi);
    yv[iy + 1] = mixed_default.rmulIm(c, yr, yi) - mixed_default.rmulIm(s, xr, xi);
    ix += sx;
    iy += sy;
  }
  return y;
}
var base_default62 = zdrot;

// ../../../../../blahpack/lib/lapack/zlasr/lib/base.js
function zlasr(side, pivot, direct, M5, N, c, strideC, offsetC, s, strideS, offsetS, A, strideA1, strideA2, offsetA) {
  let tempRe, tempIm, ctemp, stemp, idx1, idx2, aRe, aIm, i, j;
  if (M5 === 0 || N === 0) {
    return A;
  }
  const Av = reinterpret(A, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const oA = offsetA * 2;
  if (side === "left") {
    if (pivot === "variable") {
      if (direct === "forward") {
        for (j = 0; j < M5 - 1; j++) {
          ctemp = c[offsetC + j * strideC];
          stemp = s[offsetS + j * strideS];
          if (ctemp !== 1 || stemp !== 0) {
            for (i = 0; i < N; i++) {
              idx1 = oA + (j + 1) * sa1 + i * sa2;
              idx2 = oA + j * sa1 + i * sa2;
              tempRe = Av[idx1];
              tempIm = Av[idx1 + 1];
              aRe = Av[idx2];
              aIm = Av[idx2 + 1];
              Av[idx1] = mixed_default.rmulRe(ctemp, tempRe, tempIm) - mixed_default.rmulRe(stemp, aRe, aIm);
              Av[idx1 + 1] = mixed_default.rmulIm(ctemp, tempRe, tempIm) - mixed_default.rmulIm(stemp, aRe, aIm);
              Av[idx2] = mixed_default.rmulRe(stemp, tempRe, tempIm) + mixed_default.rmulRe(ctemp, aRe, aIm);
              Av[idx2 + 1] = mixed_default.rmulIm(stemp, tempRe, tempIm) + mixed_default.rmulIm(ctemp, aRe, aIm);
            }
          }
        }
      } else {
        for (j = M5 - 2; j >= 0; j--) {
          ctemp = c[offsetC + j * strideC];
          stemp = s[offsetS + j * strideS];
          if (ctemp !== 1 || stemp !== 0) {
            for (i = 0; i < N; i++) {
              idx1 = oA + (j + 1) * sa1 + i * sa2;
              idx2 = oA + j * sa1 + i * sa2;
              tempRe = Av[idx1];
              tempIm = Av[idx1 + 1];
              aRe = Av[idx2];
              aIm = Av[idx2 + 1];
              Av[idx1] = mixed_default.rmulRe(ctemp, tempRe, tempIm) - mixed_default.rmulRe(stemp, aRe, aIm);
              Av[idx1 + 1] = mixed_default.rmulIm(ctemp, tempRe, tempIm) - mixed_default.rmulIm(stemp, aRe, aIm);
              Av[idx2] = mixed_default.rmulRe(stemp, tempRe, tempIm) + mixed_default.rmulRe(ctemp, aRe, aIm);
              Av[idx2 + 1] = mixed_default.rmulIm(stemp, tempRe, tempIm) + mixed_default.rmulIm(ctemp, aRe, aIm);
            }
          }
        }
      }
    } else if (pivot === "top") {
      if (direct === "forward") {
        for (j = 1; j < M5; j++) {
          ctemp = c[offsetC + (j - 1) * strideC];
          stemp = s[offsetS + (j - 1) * strideS];
          if (ctemp !== 1 || stemp !== 0) {
            for (i = 0; i < N; i++) {
              idx1 = oA + j * sa1 + i * sa2;
              idx2 = oA + i * sa2;
              tempRe = Av[idx1];
              tempIm = Av[idx1 + 1];
              aRe = Av[idx2];
              aIm = Av[idx2 + 1];
              Av[idx1] = mixed_default.rmulRe(ctemp, tempRe, tempIm) - mixed_default.rmulRe(stemp, aRe, aIm);
              Av[idx1 + 1] = mixed_default.rmulIm(ctemp, tempRe, tempIm) - mixed_default.rmulIm(stemp, aRe, aIm);
              Av[idx2] = mixed_default.rmulRe(stemp, tempRe, tempIm) + mixed_default.rmulRe(ctemp, aRe, aIm);
              Av[idx2 + 1] = mixed_default.rmulIm(stemp, tempRe, tempIm) + mixed_default.rmulIm(ctemp, aRe, aIm);
            }
          }
        }
      } else {
        for (j = M5 - 1; j >= 1; j--) {
          ctemp = c[offsetC + (j - 1) * strideC];
          stemp = s[offsetS + (j - 1) * strideS];
          if (ctemp !== 1 || stemp !== 0) {
            for (i = 0; i < N; i++) {
              idx1 = oA + j * sa1 + i * sa2;
              idx2 = oA + i * sa2;
              tempRe = Av[idx1];
              tempIm = Av[idx1 + 1];
              aRe = Av[idx2];
              aIm = Av[idx2 + 1];
              Av[idx1] = mixed_default.rmulRe(ctemp, tempRe, tempIm) - mixed_default.rmulRe(stemp, aRe, aIm);
              Av[idx1 + 1] = mixed_default.rmulIm(ctemp, tempRe, tempIm) - mixed_default.rmulIm(stemp, aRe, aIm);
              Av[idx2] = mixed_default.rmulRe(stemp, tempRe, tempIm) + mixed_default.rmulRe(ctemp, aRe, aIm);
              Av[idx2 + 1] = mixed_default.rmulIm(stemp, tempRe, tempIm) + mixed_default.rmulIm(ctemp, aRe, aIm);
            }
          }
        }
      }
    } else if (pivot === "bottom") {
      if (direct === "forward") {
        for (j = 0; j < M5 - 1; j++) {
          ctemp = c[offsetC + j * strideC];
          stemp = s[offsetS + j * strideS];
          if (ctemp !== 1 || stemp !== 0) {
            for (i = 0; i < N; i++) {
              idx1 = oA + j * sa1 + i * sa2;
              idx2 = oA + (M5 - 1) * sa1 + i * sa2;
              tempRe = Av[idx1];
              tempIm = Av[idx1 + 1];
              aRe = Av[idx2];
              aIm = Av[idx2 + 1];
              Av[idx1] = mixed_default.rmulRe(stemp, aRe, aIm) + mixed_default.rmulRe(ctemp, tempRe, tempIm);
              Av[idx1 + 1] = mixed_default.rmulIm(stemp, aRe, aIm) + mixed_default.rmulIm(ctemp, tempRe, tempIm);
              Av[idx2] = mixed_default.rmulRe(ctemp, aRe, aIm) - mixed_default.rmulRe(stemp, tempRe, tempIm);
              Av[idx2 + 1] = mixed_default.rmulIm(ctemp, aRe, aIm) - mixed_default.rmulIm(stemp, tempRe, tempIm);
            }
          }
        }
      } else {
        for (j = M5 - 2; j >= 0; j--) {
          ctemp = c[offsetC + j * strideC];
          stemp = s[offsetS + j * strideS];
          if (ctemp !== 1 || stemp !== 0) {
            for (i = 0; i < N; i++) {
              idx1 = oA + j * sa1 + i * sa2;
              idx2 = oA + (M5 - 1) * sa1 + i * sa2;
              tempRe = Av[idx1];
              tempIm = Av[idx1 + 1];
              aRe = Av[idx2];
              aIm = Av[idx2 + 1];
              Av[idx1] = mixed_default.rmulRe(stemp, aRe, aIm) + mixed_default.rmulRe(ctemp, tempRe, tempIm);
              Av[idx1 + 1] = mixed_default.rmulIm(stemp, aRe, aIm) + mixed_default.rmulIm(ctemp, tempRe, tempIm);
              Av[idx2] = mixed_default.rmulRe(ctemp, aRe, aIm) - mixed_default.rmulRe(stemp, tempRe, tempIm);
              Av[idx2 + 1] = mixed_default.rmulIm(ctemp, aRe, aIm) - mixed_default.rmulIm(stemp, tempRe, tempIm);
            }
          }
        }
      }
    }
  } else if (side === "right") {
    if (pivot === "variable") {
      if (direct === "forward") {
        for (j = 0; j < N - 1; j++) {
          ctemp = c[offsetC + j * strideC];
          stemp = s[offsetS + j * strideS];
          if (ctemp !== 1 || stemp !== 0) {
            for (i = 0; i < M5; i++) {
              idx1 = oA + i * sa1 + (j + 1) * sa2;
              idx2 = oA + i * sa1 + j * sa2;
              tempRe = Av[idx1];
              tempIm = Av[idx1 + 1];
              aRe = Av[idx2];
              aIm = Av[idx2 + 1];
              Av[idx1] = mixed_default.rmulRe(ctemp, tempRe, tempIm) - mixed_default.rmulRe(stemp, aRe, aIm);
              Av[idx1 + 1] = mixed_default.rmulIm(ctemp, tempRe, tempIm) - mixed_default.rmulIm(stemp, aRe, aIm);
              Av[idx2] = mixed_default.rmulRe(stemp, tempRe, tempIm) + mixed_default.rmulRe(ctemp, aRe, aIm);
              Av[idx2 + 1] = mixed_default.rmulIm(stemp, tempRe, tempIm) + mixed_default.rmulIm(ctemp, aRe, aIm);
            }
          }
        }
      } else {
        for (j = N - 2; j >= 0; j--) {
          ctemp = c[offsetC + j * strideC];
          stemp = s[offsetS + j * strideS];
          if (ctemp !== 1 || stemp !== 0) {
            for (i = 0; i < M5; i++) {
              idx1 = oA + i * sa1 + (j + 1) * sa2;
              idx2 = oA + i * sa1 + j * sa2;
              tempRe = Av[idx1];
              tempIm = Av[idx1 + 1];
              aRe = Av[idx2];
              aIm = Av[idx2 + 1];
              Av[idx1] = mixed_default.rmulRe(ctemp, tempRe, tempIm) - mixed_default.rmulRe(stemp, aRe, aIm);
              Av[idx1 + 1] = mixed_default.rmulIm(ctemp, tempRe, tempIm) - mixed_default.rmulIm(stemp, aRe, aIm);
              Av[idx2] = mixed_default.rmulRe(stemp, tempRe, tempIm) + mixed_default.rmulRe(ctemp, aRe, aIm);
              Av[idx2 + 1] = mixed_default.rmulIm(stemp, tempRe, tempIm) + mixed_default.rmulIm(ctemp, aRe, aIm);
            }
          }
        }
      }
    } else if (pivot === "top") {
      if (direct === "forward") {
        for (j = 1; j < N; j++) {
          ctemp = c[offsetC + (j - 1) * strideC];
          stemp = s[offsetS + (j - 1) * strideS];
          if (ctemp !== 1 || stemp !== 0) {
            for (i = 0; i < M5; i++) {
              idx1 = oA + i * sa1 + j * sa2;
              idx2 = oA + i * sa1;
              tempRe = Av[idx1];
              tempIm = Av[idx1 + 1];
              aRe = Av[idx2];
              aIm = Av[idx2 + 1];
              Av[idx1] = mixed_default.rmulRe(ctemp, tempRe, tempIm) - mixed_default.rmulRe(stemp, aRe, aIm);
              Av[idx1 + 1] = mixed_default.rmulIm(ctemp, tempRe, tempIm) - mixed_default.rmulIm(stemp, aRe, aIm);
              Av[idx2] = mixed_default.rmulRe(stemp, tempRe, tempIm) + mixed_default.rmulRe(ctemp, aRe, aIm);
              Av[idx2 + 1] = mixed_default.rmulIm(stemp, tempRe, tempIm) + mixed_default.rmulIm(ctemp, aRe, aIm);
            }
          }
        }
      } else {
        for (j = N - 1; j >= 1; j--) {
          ctemp = c[offsetC + (j - 1) * strideC];
          stemp = s[offsetS + (j - 1) * strideS];
          if (ctemp !== 1 || stemp !== 0) {
            for (i = 0; i < M5; i++) {
              idx1 = oA + i * sa1 + j * sa2;
              idx2 = oA + i * sa1;
              tempRe = Av[idx1];
              tempIm = Av[idx1 + 1];
              aRe = Av[idx2];
              aIm = Av[idx2 + 1];
              Av[idx1] = mixed_default.rmulRe(ctemp, tempRe, tempIm) - mixed_default.rmulRe(stemp, aRe, aIm);
              Av[idx1 + 1] = mixed_default.rmulIm(ctemp, tempRe, tempIm) - mixed_default.rmulIm(stemp, aRe, aIm);
              Av[idx2] = mixed_default.rmulRe(stemp, tempRe, tempIm) + mixed_default.rmulRe(ctemp, aRe, aIm);
              Av[idx2 + 1] = mixed_default.rmulIm(stemp, tempRe, tempIm) + mixed_default.rmulIm(ctemp, aRe, aIm);
            }
          }
        }
      }
    } else if (pivot === "bottom") {
      if (direct === "forward") {
        for (j = 0; j < N - 1; j++) {
          ctemp = c[offsetC + j * strideC];
          stemp = s[offsetS + j * strideS];
          if (ctemp !== 1 || stemp !== 0) {
            for (i = 0; i < M5; i++) {
              idx1 = oA + i * sa1 + j * sa2;
              idx2 = oA + i * sa1 + (N - 1) * sa2;
              tempRe = Av[idx1];
              tempIm = Av[idx1 + 1];
              aRe = Av[idx2];
              aIm = Av[idx2 + 1];
              Av[idx1] = mixed_default.rmulRe(stemp, aRe, aIm) + mixed_default.rmulRe(ctemp, tempRe, tempIm);
              Av[idx1 + 1] = mixed_default.rmulIm(stemp, aRe, aIm) + mixed_default.rmulIm(ctemp, tempRe, tempIm);
              Av[idx2] = mixed_default.rmulRe(ctemp, aRe, aIm) - mixed_default.rmulRe(stemp, tempRe, tempIm);
              Av[idx2 + 1] = mixed_default.rmulIm(ctemp, aRe, aIm) - mixed_default.rmulIm(stemp, tempRe, tempIm);
            }
          }
        }
      } else {
        for (j = N - 2; j >= 0; j--) {
          ctemp = c[offsetC + j * strideC];
          stemp = s[offsetS + j * strideS];
          if (ctemp !== 1 || stemp !== 0) {
            for (i = 0; i < M5; i++) {
              idx1 = oA + i * sa1 + j * sa2;
              idx2 = oA + i * sa1 + (N - 1) * sa2;
              tempRe = Av[idx1];
              tempIm = Av[idx1 + 1];
              aRe = Av[idx2];
              aIm = Av[idx2 + 1];
              Av[idx1] = mixed_default.rmulRe(stemp, aRe, aIm) + mixed_default.rmulRe(ctemp, tempRe, tempIm);
              Av[idx1 + 1] = mixed_default.rmulIm(stemp, aRe, aIm) + mixed_default.rmulIm(ctemp, tempRe, tempIm);
              Av[idx2] = mixed_default.rmulRe(ctemp, aRe, aIm) - mixed_default.rmulRe(stemp, tempRe, tempIm);
              Av[idx2 + 1] = mixed_default.rmulIm(ctemp, aRe, aIm) - mixed_default.rmulIm(stemp, tempRe, tempIm);
            }
          }
        }
      }
    }
  }
  return A;
}
var base_default63 = zlasr;

// ../../../../../blahpack/lib/lapack/zbdsqr/lib/base.js
var ZERO9 = 0;
var ONE10 = 1;
var NEGONE2 = -1;
var HNDRTH = 0.01;
var TEN = 10;
var HNDRD = 100;
var MEIGTH = -0.125;
var MAXITR = 6;
function zbdsqr(uplo, N, ncvt, nru, ncc, d, strideD, offsetD, e, strideE, offsetE, VT, strideVT1, strideVT2, offsetVT, U, strideU1, strideU2, offsetU, C, strideC1, strideC2, offsetC, RWORK, strideRWork, offsetRWork) {
  const ssmin = new Float64Array(1);
  const ssmax = new Float64Array(1);
  const snr = new Float64Array(1);
  const csr = new Float64Array(1);
  const snl = new Float64Array(1);
  const csl = new Float64Array(1);
  const ssminOut = new Float64Array(1);
  const ssmaxOut = new Float64Array(1);
  const c = new Float64Array(1);
  const s = new Float64Array(1);
  const rOut = new Float64Array(1);
  let splitFound, converged, iterdivn, thresh, sminoa, oldcs, oldsn = NaN, shift;
  let sigmn, sigmx, oldll, oldm, smax, smin, abse, abss, cosl, cosr, sinl;
  let sinr, info, idir, iter, sll, lll, cs, sn, mu, ll, m, f, g, h, r;
  let i;
  info = 0;
  if (N === 0) {
    return 0;
  }
  const lower = uplo === "lower";
  if (N === 1) {
    if (d[offsetD] === ZERO9) {
      d[offsetD] = ZERO9;
    }
    if (d[offsetD] < ZERO9) {
      d[offsetD] = -d[offsetD];
      if (ncvt > 0) {
        base_default9(ncvt, NEGONE2, VT, strideVT2, offsetVT);
      }
    }
    return 0;
  }
  const rotate = ncvt > 0 || nru > 0 || ncc > 0;
  if (!rotate) {
    info = base_default60(N, d, strideD, offsetD, e, strideE, offsetE, RWORK, strideRWork, offsetRWork);
    if (info !== 2) {
      return info;
    }
    info = 0;
  }
  const nm1 = N - 1;
  const nm12 = nm1 + nm1;
  const nm13 = nm12 + nm1;
  idir = 0;
  const eps = base_default("epsilon");
  const unfl = base_default("safe-minimum");
  if (lower) {
    for (i = 0; i < N - 1; i++) {
      base_default50(d[offsetD + i * strideD], e[offsetE + i * strideE], c, s, rOut);
      cs = c[0];
      sn = s[0];
      r = rOut[0];
      d[offsetD + i * strideD] = r;
      e[offsetE + i * strideE] = sn * d[offsetD + (i + 1) * strideD];
      d[offsetD + (i + 1) * strideD] = cs * d[offsetD + (i + 1) * strideD];
      RWORK[offsetRWork + i * strideRWork] = cs;
      RWORK[offsetRWork + (nm1 + i) * strideRWork] = sn;
    }
    if (nru > 0) {
      base_default63("right", "variable", "forward", nru, N, RWORK, strideRWork, offsetRWork, RWORK, strideRWork, offsetRWork + nm1 * strideRWork, U, strideU1, strideU2, offsetU);
    }
    if (ncc > 0) {
      base_default63("left", "variable", "forward", N, ncc, RWORK, strideRWork, offsetRWork, RWORK, strideRWork, offsetRWork + nm1 * strideRWork, C, strideC1, strideC2, offsetC);
    }
  }
  const tolmul = Math.max(TEN, Math.min(HNDRD, Math.pow(eps, MEIGTH)));
  const tol = tolmul * eps;
  smax = ZERO9;
  for (i = 0; i < N; i++) {
    smax = Math.max(smax, Math.abs(d[offsetD + i * strideD]));
  }
  for (i = 0; i < N - 1; i++) {
    smax = Math.max(smax, Math.abs(e[offsetE + i * strideE]));
  }
  smin = ZERO9;
  if (tol >= ZERO9) {
    sminoa = Math.abs(d[offsetD]);
    if (sminoa !== ZERO9) {
      mu = sminoa;
      for (i = 1; i < N; i++) {
        mu = Math.abs(d[offsetD + i * strideD]) * (mu / (mu + Math.abs(e[offsetE + (i - 1) * strideE])));
        sminoa = Math.min(sminoa, mu);
        if (sminoa === ZERO9) {
          break;
        }
      }
    }
    sminoa /= Math.sqrt(N);
    thresh = Math.max(tol * sminoa, MAXITR * (N * (N * unfl)));
  } else {
    thresh = Math.max(Math.abs(tol) * smax, MAXITR * (N * (N * unfl)));
  }
  const maxitdivn = MAXITR * N;
  iterdivn = 0;
  iter = -1;
  oldll = -1;
  oldm = -1;
  m = N - 1;
  while (true) {
    if (m <= 0) {
      break;
    }
    if (iter >= N) {
      iter -= N;
      iterdivn += 1;
      if (iterdivn >= maxitdivn) {
        info = 0;
        for (i = 0; i < N - 1; i++) {
          if (e[offsetE + i * strideE] !== ZERO9) {
            info += 1;
          }
        }
        sortSingularValues(N, d, strideD, offsetD, ncvt, VT, strideVT1, strideVT2, offsetVT, nru, U, strideU1, strideU2, offsetU, ncc, C, strideC1, strideC2, offsetC);
        return info;
      }
    }
    if (tol < ZERO9 && Math.abs(d[offsetD + m * strideD]) <= thresh) {
      d[offsetD + m * strideD] = ZERO9;
    }
    smax = Math.abs(d[offsetD + m * strideD]);
    ll = -1;
    splitFound = false;
    for (lll = 0; lll < m; lll++) {
      ll = m - 1 - lll;
      abss = Math.abs(d[offsetD + ll * strideD]);
      abse = Math.abs(e[offsetE + ll * strideE]);
      if (tol < ZERO9 && abss <= thresh) {
        d[offsetD + ll * strideD] = ZERO9;
      }
      if (abse <= thresh) {
        e[offsetE + ll * strideE] = ZERO9;
        if (ll === m - 1) {
          m -= 1;
          splitFound = true;
          break;
        }
        ll += 1;
        break;
      }
      smax = Math.max(smax, abss, abse);
      if (lll === m - 1) {
        ll = 0;
        break;
      }
    }
    if (splitFound) {
      continue;
    }
    if (m === 0) {
      break;
    }
    if (ll === -1) {
      ll = 0;
    }
    if (ll === m - 1) {
      base_default61(d[offsetD + (m - 1) * strideD], e[offsetE + (m - 1) * strideE], d[offsetD + m * strideD], ssmin, ssmax, snr, csr, snl, csl);
      sigmn = ssmin[0];
      sigmx = ssmax[0];
      sinr = snr[0];
      cosr = csr[0];
      sinl = snl[0];
      cosl = csl[0];
      d[offsetD + (m - 1) * strideD] = sigmx;
      e[offsetE + (m - 1) * strideE] = ZERO9;
      d[offsetD + m * strideD] = sigmn;
      if (ncvt > 0) {
        base_default62(ncvt, VT, strideVT2, offsetVT + (m - 1) * strideVT1, VT, strideVT2, offsetVT + m * strideVT1, cosr, sinr);
      }
      if (nru > 0) {
        base_default62(nru, U, strideU1, offsetU + (m - 1) * strideU2, U, strideU1, offsetU + m * strideU2, cosl, sinl);
      }
      if (ncc > 0) {
        base_default62(ncc, C, strideC2, offsetC + (m - 1) * strideC1, C, strideC2, offsetC + m * strideC1, cosl, sinl);
      }
      m -= 2;
      continue;
    }
    if (ll > oldm || m < oldll) {
      if (Math.abs(d[offsetD + ll * strideD]) >= Math.abs(d[offsetD + m * strideD])) {
        idir = 1;
      } else {
        idir = 2;
      }
    }
    converged = false;
    if (idir === 1) {
      if (Math.abs(e[offsetE + (m - 1) * strideE]) <= Math.abs(tol) * Math.abs(d[offsetD + m * strideD]) || tol < ZERO9 && Math.abs(e[offsetE + (m - 1) * strideE]) <= thresh) {
        e[offsetE + (m - 1) * strideE] = ZERO9;
        converged = true;
      }
      if (!converged && tol >= ZERO9) {
        mu = Math.abs(d[offsetD + ll * strideD]);
        smin = mu;
        for (lll = ll; lll < m; lll++) {
          if (Math.abs(e[offsetE + lll * strideE]) <= tol * mu) {
            e[offsetE + lll * strideE] = ZERO9;
            converged = true;
            break;
          }
          mu = Math.abs(d[offsetD + (lll + 1) * strideD]) * (mu / (mu + Math.abs(e[offsetE + lll * strideE])));
          smin = Math.min(smin, mu);
        }
      }
    } else {
      if (Math.abs(e[offsetE + ll * strideE]) <= Math.abs(tol) * Math.abs(d[offsetD + ll * strideD]) || tol < ZERO9 && Math.abs(e[offsetE + ll * strideE]) <= thresh) {
        e[offsetE + ll * strideE] = ZERO9;
        converged = true;
      }
      if (!converged && tol >= ZERO9) {
        mu = Math.abs(d[offsetD + m * strideD]);
        smin = mu;
        for (lll = m - 1; lll >= ll; lll--) {
          if (Math.abs(e[offsetE + lll * strideE]) <= tol * mu) {
            e[offsetE + lll * strideE] = ZERO9;
            converged = true;
            break;
          }
          mu = Math.abs(d[offsetD + lll * strideD]) * (mu / (mu + Math.abs(e[offsetE + lll * strideE])));
          smin = Math.min(smin, mu);
        }
      }
    }
    if (converged) {
      continue;
    }
    oldll = ll;
    oldm = m;
    if (tol >= ZERO9 && N * tol * (smin / smax) <= Math.max(eps, HNDRTH * tol)) {
      shift = ZERO9;
    } else {
      if (idir === 1) {
        sll = Math.abs(d[offsetD + ll * strideD]);
        base_default51(d[offsetD + (m - 1) * strideD], e[offsetE + (m - 1) * strideE], d[offsetD + m * strideD], ssminOut, ssmaxOut);
        shift = ssminOut[0];
        r = ssmaxOut[0];
      } else {
        sll = Math.abs(d[offsetD + m * strideD]);
        base_default51(d[offsetD + ll * strideD], e[offsetE + ll * strideE], d[offsetD + (ll + 1) * strideD], ssminOut, ssmaxOut);
        shift = ssminOut[0];
        r = ssmaxOut[0];
      }
      if (sll > ZERO9) {
        if (shift / sll * (shift / sll) < eps) {
          shift = ZERO9;
        }
      }
    }
    iter = iter + m - ll;
    if (shift === ZERO9) {
      if (idir === 1) {
        cs = ONE10;
        oldcs = ONE10;
        for (i = ll; i < m; i++) {
          base_default50(d[offsetD + i * strideD] * cs, e[offsetE + i * strideE], c, s, rOut);
          cs = c[0];
          sn = s[0];
          r = rOut[0];
          if (i > ll) {
            e[offsetE + (i - 1) * strideE] = oldsn * r;
          }
          base_default50(oldcs * r, d[offsetD + (i + 1) * strideD] * sn, c, s, rOut);
          oldcs = c[0];
          oldsn = s[0];
          d[offsetD + i * strideD] = rOut[0];
          RWORK[offsetRWork + (i - ll) * strideRWork] = cs;
          RWORK[offsetRWork + (i - ll + nm1) * strideRWork] = sn;
          RWORK[offsetRWork + (i - ll + nm12) * strideRWork] = oldcs;
          RWORK[offsetRWork + (i - ll + nm13) * strideRWork] = oldsn;
        }
        h = d[offsetD + m * strideD] * cs;
        d[offsetD + m * strideD] = h * oldcs;
        e[offsetE + (m - 1) * strideE] = h * oldsn;
        if (ncvt > 0) {
          base_default63("left", "variable", "forward", m - ll + 1, ncvt, RWORK, strideRWork, offsetRWork, RWORK, strideRWork, offsetRWork + nm1 * strideRWork, VT, strideVT1, strideVT2, offsetVT + ll * strideVT1);
        }
        if (nru > 0) {
          base_default63("right", "variable", "forward", nru, m - ll + 1, RWORK, strideRWork, offsetRWork + nm12 * strideRWork, RWORK, strideRWork, offsetRWork + nm13 * strideRWork, U, strideU1, strideU2, offsetU + ll * strideU2);
        }
        if (ncc > 0) {
          base_default63("left", "variable", "forward", m - ll + 1, ncc, RWORK, strideRWork, offsetRWork + nm12 * strideRWork, RWORK, strideRWork, offsetRWork + nm13 * strideRWork, C, strideC1, strideC2, offsetC + ll * strideC1);
        }
        if (Math.abs(e[offsetE + (m - 1) * strideE]) <= thresh) {
          e[offsetE + (m - 1) * strideE] = ZERO9;
        }
      } else {
        cs = ONE10;
        oldcs = ONE10;
        for (i = m; i >= ll + 1; i--) {
          base_default50(d[offsetD + i * strideD] * cs, e[offsetE + (i - 1) * strideE], c, s, rOut);
          cs = c[0];
          sn = s[0];
          r = rOut[0];
          if (i < m) {
            e[offsetE + i * strideE] = oldsn * r;
          }
          base_default50(oldcs * r, d[offsetD + (i - 1) * strideD] * sn, c, s, rOut);
          oldcs = c[0];
          oldsn = s[0];
          d[offsetD + i * strideD] = rOut[0];
          RWORK[offsetRWork + (i - ll - 1) * strideRWork] = cs;
          RWORK[offsetRWork + (i - ll - 1 + nm1) * strideRWork] = -sn;
          RWORK[offsetRWork + (i - ll - 1 + nm12) * strideRWork] = oldcs;
          RWORK[offsetRWork + (i - ll - 1 + nm13) * strideRWork] = -oldsn;
        }
        h = d[offsetD + ll * strideD] * cs;
        d[offsetD + ll * strideD] = h * oldcs;
        e[offsetE + ll * strideE] = h * oldsn;
        if (ncvt > 0) {
          base_default63("left", "variable", "backward", m - ll + 1, ncvt, RWORK, strideRWork, offsetRWork + nm12 * strideRWork, RWORK, strideRWork, offsetRWork + nm13 * strideRWork, VT, strideVT1, strideVT2, offsetVT + ll * strideVT1);
        }
        if (nru > 0) {
          base_default63("right", "variable", "backward", nru, m - ll + 1, RWORK, strideRWork, offsetRWork, RWORK, strideRWork, offsetRWork + nm1 * strideRWork, U, strideU1, strideU2, offsetU + ll * strideU2);
        }
        if (ncc > 0) {
          base_default63("left", "variable", "backward", m - ll + 1, ncc, RWORK, strideRWork, offsetRWork, RWORK, strideRWork, offsetRWork + nm1 * strideRWork, C, strideC1, strideC2, offsetC + ll * strideC1);
        }
        if (Math.abs(e[offsetE + ll * strideE]) <= thresh) {
          e[offsetE + ll * strideE] = ZERO9;
        }
      }
    } else if (idir === 1) {
      f = (Math.abs(d[offsetD + ll * strideD]) - shift) * (copysign(ONE10, d[offsetD + ll * strideD]) + shift / d[offsetD + ll * strideD]);
      g = e[offsetE + ll * strideE];
      for (i = ll; i < m; i++) {
        base_default50(f, g, c, s, rOut);
        cosr = c[0];
        sinr = s[0];
        r = rOut[0];
        if (i > ll) {
          e[offsetE + (i - 1) * strideE] = r;
        }
        f = cosr * d[offsetD + i * strideD] + sinr * e[offsetE + i * strideE];
        e[offsetE + i * strideE] = cosr * e[offsetE + i * strideE] - sinr * d[offsetD + i * strideD];
        g = sinr * d[offsetD + (i + 1) * strideD];
        d[offsetD + (i + 1) * strideD] = cosr * d[offsetD + (i + 1) * strideD];
        base_default50(f, g, c, s, rOut);
        cosl = c[0];
        sinl = s[0];
        d[offsetD + i * strideD] = rOut[0];
        f = cosl * e[offsetE + i * strideE] + sinl * d[offsetD + (i + 1) * strideD];
        d[offsetD + (i + 1) * strideD] = cosl * d[offsetD + (i + 1) * strideD] - sinl * e[offsetE + i * strideE];
        if (i < m - 1) {
          g = sinl * e[offsetE + (i + 1) * strideE];
          e[offsetE + (i + 1) * strideE] = cosl * e[offsetE + (i + 1) * strideE];
        }
        RWORK[offsetRWork + (i - ll) * strideRWork] = cosr;
        RWORK[offsetRWork + (i - ll + nm1) * strideRWork] = sinr;
        RWORK[offsetRWork + (i - ll + nm12) * strideRWork] = cosl;
        RWORK[offsetRWork + (i - ll + nm13) * strideRWork] = sinl;
      }
      e[offsetE + (m - 1) * strideE] = f;
      if (ncvt > 0) {
        base_default63("left", "variable", "forward", m - ll + 1, ncvt, RWORK, strideRWork, offsetRWork, RWORK, strideRWork, offsetRWork + nm1 * strideRWork, VT, strideVT1, strideVT2, offsetVT + ll * strideVT1);
      }
      if (nru > 0) {
        base_default63("right", "variable", "forward", nru, m - ll + 1, RWORK, strideRWork, offsetRWork + nm12 * strideRWork, RWORK, strideRWork, offsetRWork + nm13 * strideRWork, U, strideU1, strideU2, offsetU + ll * strideU2);
      }
      if (ncc > 0) {
        base_default63("left", "variable", "forward", m - ll + 1, ncc, RWORK, strideRWork, offsetRWork + nm12 * strideRWork, RWORK, strideRWork, offsetRWork + nm13 * strideRWork, C, strideC1, strideC2, offsetC + ll * strideC1);
      }
      if (Math.abs(e[offsetE + (m - 1) * strideE]) <= thresh) {
        e[offsetE + (m - 1) * strideE] = ZERO9;
      }
    } else {
      f = (Math.abs(d[offsetD + m * strideD]) - shift) * (copysign(ONE10, d[offsetD + m * strideD]) + shift / d[offsetD + m * strideD]);
      g = e[offsetE + (m - 1) * strideE];
      for (i = m; i >= ll + 1; i--) {
        base_default50(f, g, c, s, rOut);
        cosr = c[0];
        sinr = s[0];
        r = rOut[0];
        if (i < m) {
          e[offsetE + i * strideE] = r;
        }
        f = cosr * d[offsetD + i * strideD] + sinr * e[offsetE + (i - 1) * strideE];
        e[offsetE + (i - 1) * strideE] = cosr * e[offsetE + (i - 1) * strideE] - sinr * d[offsetD + i * strideD];
        g = sinr * d[offsetD + (i - 1) * strideD];
        d[offsetD + (i - 1) * strideD] = cosr * d[offsetD + (i - 1) * strideD];
        base_default50(f, g, c, s, rOut);
        cosl = c[0];
        sinl = s[0];
        d[offsetD + i * strideD] = rOut[0];
        f = cosl * e[offsetE + (i - 1) * strideE] + sinl * d[offsetD + (i - 1) * strideD];
        d[offsetD + (i - 1) * strideD] = cosl * d[offsetD + (i - 1) * strideD] - sinl * e[offsetE + (i - 1) * strideE];
        if (i > ll + 1) {
          g = sinl * e[offsetE + (i - 2) * strideE];
          e[offsetE + (i - 2) * strideE] = cosl * e[offsetE + (i - 2) * strideE];
        }
        RWORK[offsetRWork + (i - ll - 1) * strideRWork] = cosr;
        RWORK[offsetRWork + (i - ll - 1 + nm1) * strideRWork] = -sinr;
        RWORK[offsetRWork + (i - ll - 1 + nm12) * strideRWork] = cosl;
        RWORK[offsetRWork + (i - ll - 1 + nm13) * strideRWork] = -sinl;
      }
      e[offsetE + ll * strideE] = f;
      if (Math.abs(e[offsetE + ll * strideE]) <= thresh) {
        e[offsetE + ll * strideE] = ZERO9;
      }
      if (ncvt > 0) {
        base_default63("left", "variable", "backward", m - ll + 1, ncvt, RWORK, strideRWork, offsetRWork + nm12 * strideRWork, RWORK, strideRWork, offsetRWork + nm13 * strideRWork, VT, strideVT1, strideVT2, offsetVT + ll * strideVT1);
      }
      if (nru > 0) {
        base_default63("right", "variable", "backward", nru, m - ll + 1, RWORK, strideRWork, offsetRWork, RWORK, strideRWork, offsetRWork + nm1 * strideRWork, U, strideU1, strideU2, offsetU + ll * strideU2);
      }
      if (ncc > 0) {
        base_default63("left", "variable", "backward", m - ll + 1, ncc, RWORK, strideRWork, offsetRWork, RWORK, strideRWork, offsetRWork + nm1 * strideRWork, C, strideC1, strideC2, offsetC + ll * strideC1);
      }
    }
  }
  sortSingularValues(N, d, strideD, offsetD, ncvt, VT, strideVT1, strideVT2, offsetVT, nru, U, strideU1, strideU2, offsetU, ncc, C, strideC1, strideC2, offsetC);
  return info;
}
function sortSingularValues(N, d, strideD, offsetD, ncvt, VT, strideVT1, strideVT2, offsetVT, nru, U, strideU1, strideU2, offsetU, ncc, C, strideC1, strideC2, offsetC) {
  let smin, isub, i, j;
  for (i = 0; i < N; i++) {
    if (d[offsetD + i * strideD] === ZERO9) {
      d[offsetD + i * strideD] = ZERO9;
    }
    if (d[offsetD + i * strideD] < ZERO9) {
      d[offsetD + i * strideD] = -d[offsetD + i * strideD];
      if (ncvt > 0) {
        base_default9(ncvt, NEGONE2, VT, strideVT2, offsetVT + i * strideVT1);
      }
    }
  }
  for (i = 0; i < N - 1; i++) {
    isub = 0;
    smin = d[offsetD];
    for (j = 1; j < N - i; j++) {
      if (d[offsetD + j * strideD] <= smin) {
        isub = j;
        smin = d[offsetD + j * strideD];
      }
    }
    if (isub !== N - 1 - i) {
      d[offsetD + isub * strideD] = d[offsetD + (N - 1 - i) * strideD];
      d[offsetD + (N - 1 - i) * strideD] = smin;
      if (ncvt > 0) {
        base_default10(ncvt, VT, strideVT2, offsetVT + isub * strideVT1, VT, strideVT2, offsetVT + (N - 1 - i) * strideVT1);
      }
      if (nru > 0) {
        base_default10(nru, U, strideU1, offsetU + isub * strideU2, U, strideU1, offsetU + (N - 1 - i) * strideU2);
      }
      if (ncc > 0) {
        base_default10(ncc, C, strideC2, offsetC + isub * strideC1, C, strideC2, offsetC + (N - 1 - i) * strideC1);
      }
    }
  }
}
var base_default64 = zbdsqr;

// ../../../../../blahpack/lib/lapack/zgebrd/lib/base.js
var import_lib21 = __toESM(require_lib38(), 1);

// ../../../../../blahpack/lib/lapack/zgebd2/lib/base.js
var import_lib18 = __toESM(require_lib60(), 1);
function zgebd2(M5, N, A, strideA1, strideA2, offsetA, d, strideD, offsetD, e, strideE, offsetE, TAUQ, strideTAUQ, offsetTAUQ, TAUP, strideTAUP, offsetTAUP, WORK, strideWork, offsetWork) {
  let tauq_off, taup_off, aii, aij, i;
  const Av = reinterpret(A, 0);
  const tauq_f64 = reinterpret(TAUQ, 0);
  const taup_f64 = reinterpret(TAUP, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const oA = offsetA * 2;
  const conj_tauq = new import_lib18.default(1);
  const conj_f64 = reinterpret(conj_tauq, 0);
  if (M5 >= N) {
    for (i = 0; i < N; i++) {
      aii = oA + i * sa1 + i * sa2;
      tauq_off = offsetTAUQ + i * strideTAUQ;
      base_default17(M5 - i, A, offsetA + i * strideA1 + i * strideA2, A, strideA1, offsetA + Math.min(i + 1, M5 - 1) * strideA1 + i * strideA2, TAUQ, tauq_off);
      d[offsetD + i * strideD] = Av[aii];
      if (i < N - 1) {
        conj_f64[0] = tauq_f64[(offsetTAUQ + i * strideTAUQ) * 2];
        conj_f64[1] = -tauq_f64[(offsetTAUQ + i * strideTAUQ) * 2 + 1];
        base_default23("left", M5 - i, N - i - 1, A, strideA1, offsetA + i * strideA1 + i * strideA2, conj_tauq, 0, A, strideA1, strideA2, offsetA + i * strideA1 + (i + 1) * strideA2, WORK, strideWork, offsetWork);
      }
      Av[aii] = d[offsetD + i * strideD];
      Av[aii + 1] = 0;
      if (i < N - 1) {
        taup_off = offsetTAUP + i * strideTAUP;
        aij = oA + i * sa1 + (i + 1) * sa2;
        base_default28(N - i - 1, A, strideA2, offsetA + i * strideA1 + (i + 1) * strideA2);
        base_default17(N - i - 1, A, offsetA + i * strideA1 + (i + 1) * strideA2, A, strideA2, offsetA + i * strideA1 + Math.min(i + 2, N - 1) * strideA2, TAUP, taup_off);
        e[offsetE + i * strideE] = Av[aij];
        base_default23("right", M5 - i - 1, N - i - 1, A, strideA2, offsetA + i * strideA1 + (i + 1) * strideA2, TAUP, taup_off, A, strideA1, strideA2, offsetA + (i + 1) * strideA1 + (i + 1) * strideA2, WORK, strideWork, offsetWork);
        base_default28(N - i - 1, A, strideA2, offsetA + i * strideA1 + (i + 1) * strideA2);
        Av[aij] = e[offsetE + i * strideE];
        Av[aij + 1] = 0;
      } else {
        taup_off = (offsetTAUP + i * strideTAUP) * 2;
        taup_f64[taup_off] = 0;
        taup_f64[taup_off + 1] = 0;
      }
    }
  } else {
    for (i = 0; i < M5; i++) {
      aii = oA + i * sa1 + i * sa2;
      taup_off = offsetTAUP + i * strideTAUP;
      base_default28(N - i, A, strideA2, offsetA + i * strideA1 + i * strideA2);
      base_default17(N - i, A, offsetA + i * strideA1 + i * strideA2, A, strideA2, offsetA + i * strideA1 + Math.min(i + 1, N - 1) * strideA2, TAUP, taup_off);
      d[offsetD + i * strideD] = Av[aii];
      if (i < M5 - 1) {
        base_default23("right", M5 - i - 1, N - i, A, strideA2, offsetA + i * strideA1 + i * strideA2, TAUP, taup_off, A, strideA1, strideA2, offsetA + (i + 1) * strideA1 + i * strideA2, WORK, strideWork, offsetWork);
      }
      base_default28(N - i, A, strideA2, offsetA + i * strideA1 + i * strideA2);
      Av[aii] = d[offsetD + i * strideD];
      Av[aii + 1] = 0;
      if (i < M5 - 1) {
        tauq_off = offsetTAUQ + i * strideTAUQ;
        aij = oA + (i + 1) * sa1 + i * sa2;
        base_default17(M5 - i - 1, A, offsetA + (i + 1) * strideA1 + i * strideA2, A, strideA1, offsetA + Math.min(i + 2, M5 - 1) * strideA1 + i * strideA2, TAUQ, tauq_off);
        e[offsetE + i * strideE] = Av[aij];
        conj_f64[0] = tauq_f64[(offsetTAUQ + i * strideTAUQ) * 2];
        conj_f64[1] = -tauq_f64[(offsetTAUQ + i * strideTAUQ) * 2 + 1];
        base_default23("left", M5 - i - 1, N - i - 1, A, strideA1, offsetA + (i + 1) * strideA1 + i * strideA2, conj_tauq, 0, A, strideA1, strideA2, offsetA + (i + 1) * strideA1 + (i + 1) * strideA2, WORK, strideWork, offsetWork);
        Av[aij] = e[offsetE + i * strideE];
        Av[aij + 1] = 0;
      } else {
        tauq_off = (offsetTAUQ + i * strideTAUQ) * 2;
        tauq_f64[tauq_off] = 0;
        tauq_f64[tauq_off + 1] = 0;
      }
    }
  }
  return 0;
}
var base_default65 = zgebd2;

// ../../../../../blahpack/lib/lapack/zlabrd/lib/base.js
var import_lib19 = __toESM(require_lib60(), 1);
var import_lib20 = __toESM(require_lib38(), 1);
var ONE11 = new import_lib20.default(1, 0);
var ZERO10 = new import_lib20.default(0, 0);
var NEGONE3 = new import_lib20.default(-1, -0);
function zlabrd(M5, N, nb, A, strideA1, strideA2, offsetA, d, strideD, offsetD, e, strideE, offsetE, TAUQ, strideTAUQ, offsetTAUQ, TAUP, strideTAUP, offsetTAUP, X, strideX1, strideX2, offsetX, Y, strideY1, strideY2, offsetY) {
  let alphaRe, alphaIm, ia, i;
  const alpha = new import_lib19.default(1);
  if (M5 <= 0 || N <= 0) {
    return Y;
  }
  const Av = reinterpret(A, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  if (M5 >= N) {
    for (i = 0; i < nb; i++) {
      base_default28(i, Y, strideY2, offsetY + i * strideY1);
      base_default18(
        "no-transpose",
        M5 - i,
        i,
        NEGONE3,
        A,
        strideA1,
        strideA2,
        offsetA + i * strideA1,
        Y,
        strideY2,
        offsetY + i * strideY1,
        ONE11,
        A,
        strideA1,
        offsetA + i * strideA1 + i * strideA2
      );
      base_default28(i, Y, strideY2, offsetY + i * strideY1);
      base_default18(
        "no-transpose",
        M5 - i,
        i,
        NEGONE3,
        X,
        strideX1,
        strideX2,
        offsetX + i * strideX1,
        A,
        strideA1,
        offsetA + i * strideA2,
        ONE11,
        A,
        strideA1,
        offsetA + i * strideA1 + i * strideA2
      );
      ia = offsetA * 2 + i * sa1 + i * sa2;
      alphaRe = Av[ia];
      alphaIm = Av[ia + 1];
      reinterpret(alpha, 0)[0] = alphaRe;
      reinterpret(alpha, 0)[1] = alphaIm;
      base_default17(
        M5 - i,
        alpha,
        0,
        A,
        strideA1,
        offsetA + Math.min(i + 1, M5 - 1) * strideA1 + i * strideA2,
        TAUQ,
        offsetTAUQ + i * strideTAUQ
      );
      d[offsetD + i * strideD] = reinterpret(alpha, 0)[0];
      if (i < N - 1) {
        Av[ia] = 1;
        Av[ia + 1] = 0;
        base_default18(
          "conjugate-transpose",
          M5 - i,
          N - i - 1,
          ONE11,
          A,
          strideA1,
          strideA2,
          offsetA + i * strideA1 + (i + 1) * strideA2,
          A,
          strideA1,
          offsetA + i * strideA1 + i * strideA2,
          ZERO10,
          Y,
          strideY1,
          offsetY + (i + 1) * strideY1 + i * strideY2
        );
        base_default18(
          "conjugate-transpose",
          M5 - i,
          i,
          ONE11,
          A,
          strideA1,
          strideA2,
          offsetA + i * strideA1,
          A,
          strideA1,
          offsetA + i * strideA1 + i * strideA2,
          ZERO10,
          Y,
          strideY1,
          offsetY + i * strideY2
        );
        base_default18(
          "no-transpose",
          N - i - 1,
          i,
          NEGONE3,
          Y,
          strideY1,
          strideY2,
          offsetY + (i + 1) * strideY1,
          Y,
          strideY1,
          offsetY + i * strideY2,
          ONE11,
          Y,
          strideY1,
          offsetY + (i + 1) * strideY1 + i * strideY2
        );
        base_default18(
          "conjugate-transpose",
          M5 - i,
          i,
          ONE11,
          X,
          strideX1,
          strideX2,
          offsetX + i * strideX1,
          A,
          strideA1,
          offsetA + i * strideA1 + i * strideA2,
          ZERO10,
          Y,
          strideY1,
          offsetY + i * strideY2
        );
        base_default18(
          "conjugate-transpose",
          i,
          N - i - 1,
          NEGONE3,
          A,
          strideA1,
          strideA2,
          offsetA + (i + 1) * strideA2,
          Y,
          strideY1,
          offsetY + i * strideY2,
          ONE11,
          Y,
          strideY1,
          offsetY + (i + 1) * strideY1 + i * strideY2
        );
        base_default13(
          N - i - 1,
          TAUQ.get(offsetTAUQ + i * strideTAUQ),
          Y,
          strideY1,
          offsetY + (i + 1) * strideY1 + i * strideY2
        );
        base_default28(N - i - 1, A, strideA2, offsetA + i * strideA1 + (i + 1) * strideA2);
        base_default28(i + 1, A, strideA2, offsetA + i * strideA1);
        base_default18(
          "no-transpose",
          N - i - 1,
          i + 1,
          NEGONE3,
          Y,
          strideY1,
          strideY2,
          offsetY + (i + 1) * strideY1,
          A,
          strideA2,
          offsetA + i * strideA1,
          ONE11,
          A,
          strideA2,
          offsetA + i * strideA1 + (i + 1) * strideA2
        );
        base_default28(i + 1, A, strideA2, offsetA + i * strideA1);
        base_default28(i, X, strideX2, offsetX + i * strideX1);
        base_default18(
          "conjugate-transpose",
          i,
          N - i - 1,
          NEGONE3,
          A,
          strideA1,
          strideA2,
          offsetA + (i + 1) * strideA2,
          X,
          strideX2,
          offsetX + i * strideX1,
          ONE11,
          A,
          strideA2,
          offsetA + i * strideA1 + (i + 1) * strideA2
        );
        base_default28(i, X, strideX2, offsetX + i * strideX1);
        base_default17(
          N - i - 1,
          A,
          offsetA + i * strideA1 + (i + 1) * strideA2,
          A,
          strideA2,
          offsetA + i * strideA1 + Math.min(i + 2, N - 1) * strideA2,
          TAUP,
          offsetTAUP + i * strideTAUP
        );
        e[offsetE + i * strideE] = Av[offsetA * 2 + i * sa1 + (i + 1) * sa2];
        Av[offsetA * 2 + i * sa1 + (i + 1) * sa2] = 1;
        Av[offsetA * 2 + i * sa1 + (i + 1) * sa2 + 1] = 0;
        base_default18(
          "no-transpose",
          M5 - i - 1,
          N - i - 1,
          ONE11,
          A,
          strideA1,
          strideA2,
          offsetA + (i + 1) * strideA1 + (i + 1) * strideA2,
          A,
          strideA2,
          offsetA + i * strideA1 + (i + 1) * strideA2,
          ZERO10,
          X,
          strideX1,
          offsetX + (i + 1) * strideX1 + i * strideX2
        );
        base_default18(
          "conjugate-transpose",
          N - i - 1,
          i + 1,
          ONE11,
          Y,
          strideY1,
          strideY2,
          offsetY + (i + 1) * strideY1,
          A,
          strideA2,
          offsetA + i * strideA1 + (i + 1) * strideA2,
          ZERO10,
          X,
          strideX1,
          offsetX + i * strideX2
        );
        base_default18(
          "no-transpose",
          M5 - i - 1,
          i + 1,
          NEGONE3,
          A,
          strideA1,
          strideA2,
          offsetA + (i + 1) * strideA1,
          X,
          strideX1,
          offsetX + i * strideX2,
          ONE11,
          X,
          strideX1,
          offsetX + (i + 1) * strideX1 + i * strideX2
        );
        base_default18(
          "no-transpose",
          i,
          N - i - 1,
          ONE11,
          A,
          strideA1,
          strideA2,
          offsetA + (i + 1) * strideA2,
          A,
          strideA2,
          offsetA + i * strideA1 + (i + 1) * strideA2,
          ZERO10,
          X,
          strideX1,
          offsetX + i * strideX2
        );
        base_default18(
          "no-transpose",
          M5 - i - 1,
          i,
          NEGONE3,
          X,
          strideX1,
          strideX2,
          offsetX + (i + 1) * strideX1,
          X,
          strideX1,
          offsetX + i * strideX2,
          ONE11,
          X,
          strideX1,
          offsetX + (i + 1) * strideX1 + i * strideX2
        );
        base_default13(
          M5 - i - 1,
          TAUP.get(offsetTAUP + i * strideTAUP),
          X,
          strideX1,
          offsetX + (i + 1) * strideX1 + i * strideX2
        );
        base_default28(N - i - 1, A, strideA2, offsetA + i * strideA1 + (i + 1) * strideA2);
      }
    }
  } else {
    for (i = 0; i < nb; i++) {
      base_default28(N - i, A, strideA2, offsetA + i * strideA1 + i * strideA2);
      base_default28(i, A, strideA2, offsetA + i * strideA1);
      base_default18(
        "no-transpose",
        N - i,
        i,
        NEGONE3,
        Y,
        strideY1,
        strideY2,
        offsetY + i * strideY1,
        A,
        strideA2,
        offsetA + i * strideA1,
        ONE11,
        A,
        strideA2,
        offsetA + i * strideA1 + i * strideA2
      );
      base_default28(i, A, strideA2, offsetA + i * strideA1);
      base_default28(i, X, strideX2, offsetX + i * strideX1);
      base_default18(
        "conjugate-transpose",
        i,
        N - i,
        NEGONE3,
        A,
        strideA1,
        strideA2,
        offsetA + i * strideA2,
        X,
        strideX2,
        offsetX + i * strideX1,
        ONE11,
        A,
        strideA2,
        offsetA + i * strideA1 + i * strideA2
      );
      base_default28(i, X, strideX2, offsetX + i * strideX1);
      ia = offsetA * 2 + i * sa1 + i * sa2;
      alphaRe = Av[ia];
      alphaIm = Av[ia + 1];
      reinterpret(alpha, 0)[0] = alphaRe;
      reinterpret(alpha, 0)[1] = alphaIm;
      base_default17(
        N - i,
        alpha,
        0,
        A,
        strideA2,
        offsetA + i * strideA1 + Math.min(i + 1, N - 1) * strideA2,
        TAUP,
        offsetTAUP + i * strideTAUP
      );
      d[offsetD + i * strideD] = reinterpret(alpha, 0)[0];
      if (i < M5 - 1) {
        Av[ia] = 1;
        Av[ia + 1] = 0;
        base_default18(
          "no-transpose",
          M5 - i - 1,
          N - i,
          ONE11,
          A,
          strideA1,
          strideA2,
          offsetA + (i + 1) * strideA1 + i * strideA2,
          A,
          strideA2,
          offsetA + i * strideA1 + i * strideA2,
          ZERO10,
          X,
          strideX1,
          offsetX + (i + 1) * strideX1 + i * strideX2
        );
        base_default18(
          "conjugate-transpose",
          N - i,
          i,
          ONE11,
          Y,
          strideY1,
          strideY2,
          offsetY + i * strideY1,
          A,
          strideA2,
          offsetA + i * strideA1 + i * strideA2,
          ZERO10,
          X,
          strideX1,
          offsetX + i * strideX2
        );
        base_default18(
          "no-transpose",
          M5 - i - 1,
          i,
          NEGONE3,
          A,
          strideA1,
          strideA2,
          offsetA + (i + 1) * strideA1,
          X,
          strideX1,
          offsetX + i * strideX2,
          ONE11,
          X,
          strideX1,
          offsetX + (i + 1) * strideX1 + i * strideX2
        );
        base_default18(
          "no-transpose",
          i,
          N - i,
          ONE11,
          A,
          strideA1,
          strideA2,
          offsetA + i * strideA2,
          A,
          strideA2,
          offsetA + i * strideA1 + i * strideA2,
          ZERO10,
          X,
          strideX1,
          offsetX + i * strideX2
        );
        base_default18(
          "no-transpose",
          M5 - i - 1,
          i,
          NEGONE3,
          X,
          strideX1,
          strideX2,
          offsetX + (i + 1) * strideX1,
          X,
          strideX1,
          offsetX + i * strideX2,
          ONE11,
          X,
          strideX1,
          offsetX + (i + 1) * strideX1 + i * strideX2
        );
        base_default13(
          M5 - i - 1,
          TAUP.get(offsetTAUP + i * strideTAUP),
          X,
          strideX1,
          offsetX + (i + 1) * strideX1 + i * strideX2
        );
        base_default28(N - i, A, strideA2, offsetA + i * strideA1 + i * strideA2);
        base_default28(i, Y, strideY2, offsetY + i * strideY1);
        base_default18(
          "no-transpose",
          M5 - i - 1,
          i,
          NEGONE3,
          A,
          strideA1,
          strideA2,
          offsetA + (i + 1) * strideA1,
          Y,
          strideY2,
          offsetY + i * strideY1,
          ONE11,
          A,
          strideA1,
          offsetA + (i + 1) * strideA1 + i * strideA2
        );
        base_default28(i, Y, strideY2, offsetY + i * strideY1);
        base_default18(
          "no-transpose",
          M5 - i - 1,
          i + 1,
          NEGONE3,
          X,
          strideX1,
          strideX2,
          offsetX + (i + 1) * strideX1,
          A,
          strideA1,
          offsetA + i * strideA2,
          ONE11,
          A,
          strideA1,
          offsetA + (i + 1) * strideA1 + i * strideA2
        );
        base_default17(
          M5 - i - 1,
          A,
          offsetA + (i + 1) * strideA1 + i * strideA2,
          A,
          strideA1,
          offsetA + Math.min(i + 2, M5 - 1) * strideA1 + i * strideA2,
          TAUQ,
          offsetTAUQ + i * strideTAUQ
        );
        e[offsetE + i * strideE] = Av[offsetA * 2 + (i + 1) * sa1 + i * sa2];
        Av[offsetA * 2 + (i + 1) * sa1 + i * sa2] = 1;
        Av[offsetA * 2 + (i + 1) * sa1 + i * sa2 + 1] = 0;
        base_default18(
          "conjugate-transpose",
          M5 - i - 1,
          N - i - 1,
          ONE11,
          A,
          strideA1,
          strideA2,
          offsetA + (i + 1) * strideA1 + (i + 1) * strideA2,
          A,
          strideA1,
          offsetA + (i + 1) * strideA1 + i * strideA2,
          ZERO10,
          Y,
          strideY1,
          offsetY + (i + 1) * strideY1 + i * strideY2
        );
        base_default18(
          "conjugate-transpose",
          M5 - i - 1,
          i,
          ONE11,
          A,
          strideA1,
          strideA2,
          offsetA + (i + 1) * strideA1,
          A,
          strideA1,
          offsetA + (i + 1) * strideA1 + i * strideA2,
          ZERO10,
          Y,
          strideY1,
          offsetY + i * strideY2
        );
        base_default18(
          "no-transpose",
          N - i - 1,
          i,
          NEGONE3,
          Y,
          strideY1,
          strideY2,
          offsetY + (i + 1) * strideY1,
          Y,
          strideY1,
          offsetY + i * strideY2,
          ONE11,
          Y,
          strideY1,
          offsetY + (i + 1) * strideY1 + i * strideY2
        );
        base_default18(
          "conjugate-transpose",
          M5 - i - 1,
          i + 1,
          ONE11,
          X,
          strideX1,
          strideX2,
          offsetX + (i + 1) * strideX1,
          A,
          strideA1,
          offsetA + (i + 1) * strideA1 + i * strideA2,
          ZERO10,
          Y,
          strideY1,
          offsetY + i * strideY2
        );
        base_default18(
          "conjugate-transpose",
          i + 1,
          N - i - 1,
          NEGONE3,
          A,
          strideA1,
          strideA2,
          offsetA + (i + 1) * strideA2,
          Y,
          strideY1,
          offsetY + i * strideY2,
          ONE11,
          Y,
          strideY1,
          offsetY + (i + 1) * strideY1 + i * strideY2
        );
        base_default13(
          N - i - 1,
          TAUQ.get(offsetTAUQ + i * strideTAUQ),
          Y,
          strideY1,
          offsetY + (i + 1) * strideY1 + i * strideY2
        );
      } else {
        base_default28(N - i, A, strideA2, offsetA + i * strideA1 + i * strideA2);
      }
    }
  }
  return Y;
}
var base_default66 = zlabrd;

// ../../../../../blahpack/lib/lapack/zgebrd/lib/base.js
var ONE12 = new import_lib21.default(1, 0);
var NEGONE4 = new import_lib21.default(-1, -0);
function zgebrd(M5, N, A, strideA1, strideA2, offsetA, d, strideD, offsetD, e, strideE, offsetE, TAUQ, strideTAUQ, offsetTAUQ, TAUP, strideTAUP, offsetTAUP, WORK, strideWork, offsetWork) {
  let nbmin, aii, aij, nb, nx, ws, i, j;
  const Av = reinterpret(A, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const oA = offsetA * 2;
  const minmn = Math.min(M5, N);
  if (minmn === 0) {
    return 0;
  }
  const lwork = Math.floor((WORK.length - offsetWork) / Math.abs(strideWork));
  nb = Math.max(1, base_default34(1, "ZGEBRD", " ", M5, N, -1, -1));
  const ldwrkx = M5;
  const ldwrky = N;
  ws = Math.max(M5, N);
  nx = minmn;
  if (nb > 1 && nb < minmn) {
    nx = Math.max(nb, base_default34(3, "ZGEBRD", " ", M5, N, -1, -1));
    if (nx < minmn) {
      ws = (M5 + N) * nb;
      if (lwork < ws) {
        nbmin = base_default34(2, "ZGEBRD", " ", M5, N, -1, -1);
        if (lwork >= (M5 + N) * nbmin) {
          nb = Math.floor(lwork / (M5 + N));
        } else {
          nb = 1;
          nx = minmn;
        }
      }
    }
  }
  i = 0;
  if (nb >= 2 && nb < minmn && nx < minmn) {
    while (i < minmn - nx) {
      base_default66(M5 - i, N - i, nb, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, d, strideD, offsetD + i * strideD, e, strideE, offsetE + i * strideE, TAUQ, strideTAUQ, offsetTAUQ + i * strideTAUQ, TAUP, strideTAUP, offsetTAUP + i * strideTAUP, WORK, 1, ldwrkx, offsetWork, WORK, 1, ldwrky, offsetWork + ldwrkx * nb);
      if (M5 - i - nb > 0 && N - i - nb > 0) {
        base_default26("no-transpose", "conjugate-transpose", M5 - i - nb, N - i - nb, nb, NEGONE4, A, strideA1, strideA2, offsetA + (i + nb) * strideA1 + i * strideA2, WORK, 1, ldwrky, offsetWork + ldwrkx * nb + nb, ONE12, A, strideA1, strideA2, offsetA + (i + nb) * strideA1 + (i + nb) * strideA2);
        base_default26("no-transpose", "no-transpose", M5 - i - nb, N - i - nb, nb, NEGONE4, WORK, 1, ldwrkx, offsetWork + nb, A, strideA1, strideA2, offsetA + i * strideA1 + (i + nb) * strideA2, ONE12, A, strideA1, strideA2, offsetA + (i + nb) * strideA1 + (i + nb) * strideA2);
      }
      if (M5 >= N) {
        for (j = i; j < i + nb; j++) {
          aii = oA + j * sa1 + j * sa2;
          Av[aii] = d[offsetD + j * strideD];
          Av[aii + 1] = 0;
          aij = oA + j * sa1 + (j + 1) * sa2;
          Av[aij] = e[offsetE + j * strideE];
          Av[aij + 1] = 0;
        }
      } else {
        for (j = i; j < i + nb; j++) {
          aii = oA + j * sa1 + j * sa2;
          Av[aii] = d[offsetD + j * strideD];
          Av[aii + 1] = 0;
          aij = oA + (j + 1) * sa1 + j * sa2;
          Av[aij] = e[offsetE + j * strideE];
          Av[aij + 1] = 0;
        }
      }
      i += nb;
    }
  }
  base_default65(M5 - i, N - i, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, d, strideD, offsetD + i * strideD, e, strideE, offsetE + i * strideE, TAUQ, strideTAUQ, offsetTAUQ + i * strideTAUQ, TAUP, strideTAUP, offsetTAUP + i * strideTAUP, WORK, strideWork, offsetWork);
  return 0;
}
var base_default67 = zgebrd;

// ../../../../../blahpack/lib/lapack/zgelq2/lib/base.js
function zgelq2(M5, N, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork) {
  let tau_off, i;
  const K = Math.min(M5, N);
  for (i = 0; i < K; i++) {
    base_default28(N - i, A, strideA2, offsetA + i * strideA1 + i * strideA2);
    tau_off = offsetTAU + i * strideTAU;
    base_default17(N - i, A, offsetA + i * strideA1 + i * strideA2, A, strideA2, offsetA + i * strideA1 + Math.min(i + 1, N - 1) * strideA2, TAU, tau_off);
    if (i < M5 - 1) {
      base_default23("right", M5 - i - 1, N - i, A, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, tau_off, A, strideA1, strideA2, offsetA + (i + 1) * strideA1 + i * strideA2, WORK, strideWork, offsetWork);
    }
    base_default28(N - i, A, strideA2, offsetA + i * strideA1 + i * strideA2);
  }
  return 0;
}
var base_default68 = zgelq2;

// ../../../../../blahpack/lib/lapack/zgelqf/lib/base.js
function zgelqf(M5, N, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork) {
  let nx, ldwork, nbmin, iws, nb, ib, i;
  const K = Math.min(M5, N);
  if (K === 0) {
    return 0;
  }
  const lwork = Math.floor((WORK.length - offsetWork) / Math.abs(strideWork));
  nb = base_default34(1, "ZGELQF", " ", M5, N, -1, -1);
  nbmin = 2;
  nx = 0;
  iws = M5;
  ldwork = M5;
  if (nb > 1 && nb < K) {
    nx = Math.max(0, base_default34(3, "ZGELQF", " ", M5, N, -1, -1));
    if (nx < K) {
      iws = ldwork * nb;
      if (lwork < iws) {
        nb = Math.floor(lwork / ldwork);
        nbmin = Math.max(2, base_default34(2, "ZGELQF", " ", M5, N, -1, -1));
      }
    }
  }
  if (nb >= nbmin && nb < K && nx < K) {
    i = 0;
    while (i <= K - 1 - nx) {
      ib = Math.min(K - i, nb);
      base_default68(ib, N - i, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, WORK, strideWork, offsetWork);
      if (i + ib < M5) {
        base_default31("forward", "rowwise", N - i, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, WORK, strideWork, strideWork * ldwork, offsetWork);
        base_default29("right", "no-transpose", "forward", "rowwise", M5 - i - ib, N - i, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, WORK, strideWork, strideWork * ldwork, offsetWork, A, strideA1, strideA2, offsetA + (i + ib) * strideA1 + i * strideA2, WORK, strideWork, strideWork * ldwork, offsetWork + ib * strideWork);
      }
      i += nb;
    }
  } else {
    i = 0;
  }
  if (i <= K - 1) {
    base_default68(M5 - i, N - i, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, WORK, strideWork, offsetWork);
  }
  return 0;
}
var base_default69 = zgelqf;

// ../../../../../blahpack/lib/lapack/zungl2/lib/base.js
var import_lib22 = __toESM(require_lib38(), 1);
var import_lib23 = __toESM(require_lib60(), 1);
function zungl2(M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork) {
  let negTau, ia, it, i, j, l;
  if (M5 <= 0) {
    return 0;
  }
  const Av = reinterpret(A, 0);
  const tauv = reinterpret(TAU, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const oA = offsetA * 2;
  const st = strideTAU * 2;
  if (K < M5) {
    for (j = 0; j < N; j++) {
      for (l = K; l < M5; l++) {
        ia = oA + l * sa1 + j * sa2;
        Av[ia] = 0;
        Av[ia + 1] = 0;
      }
      if (j >= K && j < M5) {
        ia = oA + j * sa1 + j * sa2;
        Av[ia] = 1;
        Av[ia + 1] = 0;
      }
    }
  }
  for (i = K - 1; i >= 0; i--) {
    it = offsetTAU * 2 + i * st;
    if (i < N - 1) {
      base_default28(N - i - 1, A, strideA2, offsetA + i * strideA1 + (i + 1) * strideA2);
      if (i < M5 - 1) {
        base_default23(
          "right",
          M5 - i - 1,
          N - i,
          A,
          strideA2,
          offsetA + i * strideA1 + i * strideA2,
          new import_lib23.default([tauv[it], -tauv[it + 1]]),
          0,
          A,
          strideA1,
          strideA2,
          offsetA + (i + 1) * strideA1 + i * strideA2,
          WORK,
          strideWork,
          offsetWork
        );
      }
      negTau = new import_lib22.default(-tauv[it], -tauv[it + 1]);
      base_default13(
        N - i - 1,
        negTau,
        A,
        strideA2,
        offsetA + i * strideA1 + (i + 1) * strideA2
      );
      base_default28(N - i - 1, A, strideA2, offsetA + i * strideA1 + (i + 1) * strideA2);
    }
    ia = oA + i * sa1 + i * sa2;
    Av[ia] = 1 - tauv[it];
    Av[ia + 1] = 0 + tauv[it + 1];
    for (l = 0; l < i; l++) {
      ia = oA + i * sa1 + l * sa2;
      Av[ia] = 0;
      Av[ia + 1] = 0;
    }
  }
  return 0;
}
var base_default70 = zungl2;

// ../../../../../blahpack/lib/lapack/zunglq/lib/base.js
function zunglq(M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork) {
  let nbmin, nb, nx, kk = NaN, ki = NaN, ib = NaN, ia = NaN, i = NaN, j = NaN, l = NaN;
  if (M5 <= 0) {
    return 0;
  }
  const Av = reinterpret(A, 0);
  const sa1 = strideA1 * 2;
  const sa2 = strideA2 * 2;
  const oA = offsetA * 2;
  const lwork = Math.floor((WORK.length - offsetWork) / Math.abs(strideWork));
  nb = base_default34(1, "ZUNGLQ", " ", M5, N, K, -1);
  nbmin = 2;
  nx = 0;
  const ldwork = M5;
  if (nb > 1 && nb < K) {
    nx = Math.max(0, base_default34(3, "ZUNGLQ", " ", M5, N, K, -1));
    if (nx < K) {
      if (lwork < ldwork * nb) {
        nb = Math.floor(lwork / ldwork);
        nbmin = Math.max(2, base_default34(2, "ZUNGLQ", " ", M5, N, K, -1));
      }
    }
  }
  if (nb >= nbmin && nb < K && nx < K) {
    ki = Math.floor((K - nx - 1) / nb) * nb;
    kk = Math.min(K, ki + nb);
    for (j = 0; j < kk; j++) {
      for (i = kk; i < M5; i++) {
        ia = oA + i * sa1 + j * sa2;
        Av[ia] = 0;
        Av[ia + 1] = 0;
      }
    }
  } else {
    kk = 0;
  }
  if (kk < M5) {
    base_default70(
      M5 - kk,
      N - kk,
      K - kk,
      A,
      strideA1,
      strideA2,
      offsetA + kk * strideA1 + kk * strideA2,
      TAU,
      strideTAU,
      offsetTAU + kk * strideTAU,
      WORK,
      strideWork,
      offsetWork
    );
  }
  if (kk > 0) {
    for (i = ki; i >= 0; i -= nb) {
      ib = Math.min(nb, K - i);
      if (i + ib < M5) {
        base_default31(
          "forward",
          "rowwise",
          N - i,
          ib,
          A,
          strideA1,
          strideA2,
          offsetA + i * strideA1 + i * strideA2,
          TAU,
          strideTAU,
          offsetTAU + i * strideTAU,
          WORK,
          1,
          ldwork,
          offsetWork
        );
        base_default29(
          "right",
          "conjugate-transpose",
          "forward",
          "rowwise",
          M5 - i - ib,
          N - i,
          ib,
          A,
          strideA1,
          strideA2,
          offsetA + i * strideA1 + i * strideA2,
          WORK,
          1,
          ldwork,
          offsetWork,
          A,
          strideA1,
          strideA2,
          offsetA + (i + ib) * strideA1 + i * strideA2,
          WORK,
          1,
          ldwork,
          offsetWork + ib
        );
      }
      base_default70(
        ib,
        N - i,
        ib,
        A,
        strideA1,
        strideA2,
        offsetA + i * strideA1 + i * strideA2,
        TAU,
        strideTAU,
        offsetTAU + i * strideTAU,
        WORK,
        strideWork,
        offsetWork
      );
      for (j = 0; j < i; j++) {
        for (l = i; l < i + ib; l++) {
          ia = oA + l * sa1 + j * sa2;
          Av[ia] = 0;
          Av[ia + 1] = 0;
        }
      }
    }
  }
  return 0;
}
var base_default71 = zunglq;

// ../../../../../blahpack/lib/lapack/zungbr/lib/base.js
function zungbr(vect, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork) {
  let idx, i, j;
  if (M5 === 0 || N === 0) {
    return 0;
  }
  const wantq = vect === "apply-Q";
  const Av = reinterpret(A, 0);
  const sA1 = strideA1 * 2;
  const sA2 = strideA2 * 2;
  const oA = offsetA * 2;
  if (wantq) {
    if (M5 >= K) {
      base_default47(M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork);
    } else {
      for (j = M5 - 1; j >= 1; j--) {
        idx = oA + j * sA2;
        Av[idx] = 0;
        Av[idx + 1] = 0;
        for (i = j; i < M5; i++) {
          idx = oA + i * sA1 + j * sA2;
          Av[idx] = Av[oA + i * sA1 + (j - 1) * sA2];
          Av[idx + 1] = Av[oA + i * sA1 + (j - 1) * sA2 + 1];
        }
      }
      Av[oA] = 1;
      Av[oA + 1] = 0;
      for (i = 1; i < M5; i++) {
        idx = oA + i * sA1;
        Av[idx] = 0;
        Av[idx + 1] = 0;
      }
      if (M5 > 1) {
        base_default47(M5 - 1, M5 - 1, M5 - 1, A, strideA1, strideA2, offsetA + strideA1 + strideA2, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork);
      }
    }
  } else if (K < N) {
    base_default71(M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork);
  } else {
    Av[oA] = 1;
    Av[oA + 1] = 0;
    for (i = 1; i < N; i++) {
      idx = oA + i * sA1;
      Av[idx] = 0;
      Av[idx + 1] = 0;
    }
    for (j = 1; j < N; j++) {
      for (i = j - 1; i >= 1; i--) {
        idx = oA + i * sA1 + j * sA2;
        Av[idx] = Av[oA + (i - 1) * sA1 + j * sA2];
        Av[idx + 1] = Av[oA + (i - 1) * sA1 + j * sA2 + 1];
      }
      idx = oA + j * sA2;
      Av[idx] = 0;
      Av[idx + 1] = 0;
    }
    if (N > 1) {
      base_default71(N - 1, N - 1, N - 1, A, strideA1, strideA2, offsetA + strideA1 + strideA2, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork);
    }
  }
  return 0;
}
var base_default72 = zungbr;

// ../../../../../blahpack/lib/lapack/zunml2/lib/base.js
function zunml2(side, trans, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork) {
  let tauIdx, tauR, tauI, nq, mi = NaN, ni = NaN, ic = NaN, jc = NaN, i1, i2, i3, i;
  if (M5 === 0 || N === 0 || K === 0) {
    return 0;
  }
  const left = side === "left";
  const notran = trans === "no-transpose";
  if (left) {
    nq = M5;
  } else {
    nq = N;
  }
  if (left && notran || !left && !notran) {
    i1 = 0;
    i2 = K;
    i3 = 1;
  } else {
    i1 = K - 1;
    i2 = -1;
    i3 = -1;
  }
  if (left) {
    ni = N;
    jc = 0;
  } else {
    mi = M5;
    ic = 0;
  }
  const TAUv = reinterpret(TAU, 0);
  const sTAU = strideTAU * 2;
  const oTAU = offsetTAU * 2;
  for (i = i1; i3 > 0 ? i < i2 : i > i2; i += i3) {
    if (left) {
      mi = M5 - i;
      ic = i;
    } else {
      ni = N - i;
      jc = i;
    }
    tauIdx = oTAU + i * sTAU;
    if (notran) {
      tauR = TAUv[tauIdx];
      tauI = -TAUv[tauIdx + 1];
    } else {
      tauR = TAUv[tauIdx];
      tauI = TAUv[tauIdx + 1];
    }
    if (i < nq - 1) {
      base_default28(nq - i - 1, A, strideA2, offsetA + i * strideA1 + (i + 1) * strideA2);
    }
    TAUv[tauIdx] = tauR;
    TAUv[tauIdx + 1] = tauI;
    base_default23(
      side,
      mi,
      ni,
      A,
      strideA2,
      offsetA + i * strideA1 + i * strideA2,
      TAU,
      offsetTAU + i * strideTAU,
      C,
      strideC1,
      strideC2,
      offsetC + ic * strideC1 + jc * strideC2,
      WORK,
      strideWork,
      offsetWork
    );
    tauIdx = oTAU + i * sTAU;
    if (notran) {
      TAUv[tauIdx + 1] = -TAUv[tauIdx + 1];
    }
    if (i < nq - 1) {
      base_default28(nq - i - 1, A, strideA2, offsetA + i * strideA1 + (i + 1) * strideA2);
    }
  }
  return 0;
}
var base_default73 = zunml2;

// ../../../../../blahpack/lib/lapack/zunmlq/lib/base.js
var NBMAX2 = 64;
var LDT2 = NBMAX2 + 1;
var TSIZE2 = LDT2 * NBMAX2;
function zunmlq(side, trans, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork) {
  let nw, nb, nq, mi = NaN, ni = NaN, ic = NaN, jc = NaN, ib, i1, i2, i3, i;
  let transt;
  if (M5 === 0 || N === 0 || K === 0) {
    return 0;
  }
  const left = side === "left";
  const notran = trans === "no-transpose";
  if (left) {
    nq = M5;
    nw = Math.max(1, N);
  } else {
    nq = N;
    nw = Math.max(1, M5);
  }
  const lwork = Math.floor((WORK.length - offsetWork) / Math.abs(strideWork));
  const opts = side.charAt(0).toUpperCase() + trans.charAt(0).toUpperCase();
  nb = Math.min(NBMAX2, base_default34(1, "ZUNMLQ", opts, M5, N, K, -1));
  const lwkopt = nw * nb + TSIZE2;
  let nbmin = 2;
  const ldwork = nw;
  if (nb > 1 && nb < K && lwork < lwkopt) {
    nb = Math.trunc((lwork - TSIZE2) / ldwork);
    nbmin = Math.max(2, base_default34(2, "ZUNMLQ", opts, M5, N, K, -1));
  }
  if (nb < nbmin || nb >= K) {
    return base_default73(side, trans, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork);
  }
  const T = WORK;
  const offsetT = offsetWork + nw * nb;
  const ldt = LDT2;
  if (left && notran || !left && !notran) {
    i1 = 0;
    i2 = K;
    i3 = nb;
  } else {
    i1 = Math.floor((K - 1) / nb) * nb;
    i2 = -1;
    i3 = -nb;
  }
  if (left) {
    ni = N;
    jc = 0;
  } else {
    mi = M5;
    ic = 0;
  }
  if (notran) {
    transt = "conjugate-transpose";
  } else {
    transt = "no-transpose";
  }
  for (i = i1; i3 > 0 ? i < i2 : i > i2; i += i3) {
    ib = Math.min(nb, K - i);
    base_default31("forward", "rowwise", nq - i, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, T, 1, ldt, offsetT);
    if (left) {
      mi = M5 - i;
      ic = i;
    } else {
      ni = N - i;
      jc = i;
    }
    base_default29(side, transt, "forward", "rowwise", mi, ni, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, T, 1, ldt, offsetT, C, strideC1, strideC2, offsetC + ic * strideC1 + jc * strideC2, WORK, 1, ldwork, offsetWork);
  }
  return 0;
}
var base_default74 = zunmlq;

// ../../../../../blahpack/lib/lapack/zunmbr/lib/base.js
function zunmbr(vect, side, trans, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork) {
  let nq, mi, ni, i1, i2;
  let transt;
  if (M5 === 0 || N === 0) {
    return 0;
  }
  const applyq = vect === "apply-Q";
  const left = side === "left";
  const notran = trans === "no-transpose";
  if (left) {
    nq = M5;
  } else {
    nq = N;
  }
  if (applyq) {
    if (nq >= K) {
      base_default44(side, trans, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork);
    } else if (nq > 1) {
      if (left) {
        mi = M5 - 1;
        ni = N;
        i1 = 1;
        i2 = 0;
      } else {
        mi = M5;
        ni = N - 1;
        i1 = 0;
        i2 = 1;
      }
      base_default44(side, trans, mi, ni, nq - 1, A, strideA1, strideA2, offsetA + strideA1, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC + i1 * strideC1 + i2 * strideC2, WORK, strideWork, offsetWork);
    }
  } else {
    if (notran) {
      transt = "conjugate-transpose";
    } else {
      transt = "no-transpose";
    }
    if (nq > K) {
      base_default74(side, transt, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork);
    } else if (nq > 1) {
      if (left) {
        mi = M5 - 1;
        ni = N;
        i1 = 1;
        i2 = 0;
      } else {
        mi = M5;
        ni = N - 1;
        i1 = 0;
        i2 = 1;
      }
      base_default74(side, transt, mi, ni, nq - 1, A, strideA1, strideA2, offsetA + strideA2, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC + i1 * strideC1 + i2 * strideC2, WORK, strideWork, offsetWork);
    }
  }
  return 0;
}
var base_default75 = zunmbr;

// ../../../../../blahpack/lib/lapack/zgesvd/lib/base.js
var JOBUVT = {
  "all-columns": {
    "all-rows": "AA",
    "economy": "AS",
    "overwrite": "AO",
    "none": "AN"
  },
  "economy": {
    "all-rows": "SA",
    "economy": "SS",
    "overwrite": "SO",
    "none": "SN"
  },
  "overwrite": {
    "all-rows": "OA",
    "economy": "OS",
    "overwrite": "OO",
    "none": "ON"
  },
  "none": {
    "all-rows": "NA",
    "economy": "NS",
    "overwrite": "NO",
    "none": "NN"
  }
};
var CZERO3 = new import_lib24.default(0, 0);
var CONE3 = new import_lib24.default(1, 0);
function lworkGeqrf(M5, N) {
  if (Math.min(M5, N) === 0) {
    return 1;
  }
  return N * base_default34(1, "ZGEQRF", " ", M5, N, -1, -1);
}
function lworkGelqf(M5, N) {
  return M5 * base_default34(1, "ZGELQF", " ", M5, N, -1, -1);
}
function lworkUngqr(M5, N, K) {
  return Math.max(1, N) * base_default34(1, "ZUNGQR", " ", M5, N, K, -1);
}
function lworkUnglq(M5, N, K) {
  return Math.max(1, M5) * base_default34(1, "ZUNGLQ", " ", M5, N, K, -1);
}
function lworkGebrd(M5, N) {
  return (M5 + N) * Math.max(1, base_default34(1, "ZGEBRD", " ", M5, N, -1, -1));
}
function lworkUngbr(vect, M5, N, K) {
  let lwkopt = 1;
  if (vect === "apply-Q") {
    if (M5 >= K) {
      lwkopt = lworkUngqr(M5, N, K);
    } else if (M5 > 1) {
      lwkopt = lworkUngqr(M5 - 1, M5 - 1, M5 - 1);
    }
  } else if (K < N) {
    lwkopt = lworkUnglq(M5, N, K);
  } else if (N > 1) {
    lwkopt = lworkUnglq(N - 1, N - 1, N - 1);
  }
  return Math.max(lwkopt, Math.min(M5, N));
}
function workspace(jobu, jobvt, M5, N) {
  let lwkGebrd, lwkGelqf, lwkGeqrf, lwkUngbrP, lwkUngbrQ, lwkUnglqM, lwkUnglqN, lwkUngqrM, lwkUngqrN;
  let wrkbl = 0;
  let minwrk;
  let maxwrk;
  let mnthr;
  const minmn = Math.min(M5, N);
  const wntua = jobu === "all-columns";
  const wntus = jobu === "economy";
  const wntuas = wntua || wntus;
  const wntuo = jobu === "overwrite";
  const wntun = jobu === "none";
  const wntva = jobvt === "all-rows";
  const wntvs = jobvt === "economy";
  const wntvas = wntva || wntvs;
  const wntvo = jobvt === "overwrite";
  const wntvn = jobvt === "none";
  minwrk = 1;
  maxwrk = 1;
  mnthr = 0;
  if (M5 >= N && minmn > 0) {
    mnthr = base_default34(6, "ZGESVD", JOBUVT[jobu][jobvt], M5, N, 0, 0);
    lwkGeqrf = lworkGeqrf(M5, N);
    lwkUngqrN = lworkUngqr(M5, N, N);
    lwkUngqrM = lworkUngqr(M5, M5, N);
    lwkGebrd = lworkGebrd(N, N);
    lwkUngbrP = lworkUngbr("apply-P", N, N, N);
    lwkUngbrQ = lworkUngbr("apply-Q", N, N, N);
    if (M5 >= mnthr) {
      if (wntun) {
        maxwrk = N + lwkGeqrf;
        maxwrk = Math.max(maxwrk, 2 * N + lwkGebrd);
        if (wntvo || wntvas) {
          maxwrk = Math.max(maxwrk, 2 * N + lwkUngbrP);
        }
        minwrk = 3 * N;
      } else if (wntuo && wntvn) {
        wrkbl = N + lwkGeqrf;
        wrkbl = Math.max(wrkbl, N + lwkUngqrN);
        wrkbl = Math.max(wrkbl, 2 * N + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * N + lwkUngbrQ);
        maxwrk = Math.max(N * N + wrkbl, N * N + M5 * N);
        minwrk = 2 * N + M5;
      } else if (wntuo && wntvas) {
        wrkbl = N + lwkGeqrf;
        wrkbl = Math.max(wrkbl, N + lwkUngqrN);
        wrkbl = Math.max(wrkbl, 2 * N + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * N + lwkUngbrQ);
        wrkbl = Math.max(wrkbl, 2 * N + lwkUngbrP);
        maxwrk = Math.max(N * N + wrkbl, N * N + M5 * N);
        minwrk = 2 * N + M5;
      } else if (wntus && wntvn) {
        wrkbl = N + lwkGeqrf;
        wrkbl = Math.max(wrkbl, N + lwkUngqrN);
        wrkbl = Math.max(wrkbl, 2 * N + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * N + lwkUngbrQ);
        maxwrk = N * N + wrkbl;
        minwrk = 2 * N + M5;
      } else if (wntus && wntvo) {
        wrkbl = N + lwkGeqrf;
        wrkbl = Math.max(wrkbl, N + lwkUngqrN);
        wrkbl = Math.max(wrkbl, 2 * N + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * N + lwkUngbrQ);
        wrkbl = Math.max(wrkbl, 2 * N + lwkUngbrP);
        maxwrk = 2 * N * N + wrkbl;
        minwrk = 2 * N + M5;
      } else if (wntus && wntvas) {
        wrkbl = N + lwkGeqrf;
        wrkbl = Math.max(wrkbl, N + lwkUngqrN);
        wrkbl = Math.max(wrkbl, 2 * N + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * N + lwkUngbrQ);
        wrkbl = Math.max(wrkbl, 2 * N + lwkUngbrP);
        maxwrk = N * N + wrkbl;
        minwrk = 2 * N + M5;
      } else if (wntua && wntvn) {
        wrkbl = N + lwkGeqrf;
        wrkbl = Math.max(wrkbl, N + lwkUngqrM);
        wrkbl = Math.max(wrkbl, 2 * N + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * N + lwkUngbrQ);
        maxwrk = N * N + wrkbl;
        minwrk = 2 * N + M5;
      } else if (wntua && wntvo) {
        wrkbl = N + lwkGeqrf;
        wrkbl = Math.max(wrkbl, N + lwkUngqrM);
        wrkbl = Math.max(wrkbl, 2 * N + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * N + lwkUngbrQ);
        wrkbl = Math.max(wrkbl, 2 * N + lwkUngbrP);
        maxwrk = 2 * N * N + wrkbl;
        minwrk = 2 * N + M5;
      } else if (wntua && wntvas) {
        wrkbl = N + lwkGeqrf;
        wrkbl = Math.max(wrkbl, N + lwkUngqrM);
        wrkbl = Math.max(wrkbl, 2 * N + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * N + lwkUngbrQ);
        wrkbl = Math.max(wrkbl, 2 * N + lwkUngbrP);
        maxwrk = N * N + wrkbl;
        minwrk = 2 * N + M5;
      }
    } else {
      lwkGebrd = lworkGebrd(M5, N);
      maxwrk = 2 * N + lwkGebrd;
      if (wntus || wntuo) {
        lwkUngbrQ = lworkUngbr("apply-Q", M5, N, N);
        maxwrk = Math.max(maxwrk, 2 * N + lwkUngbrQ);
      }
      if (wntua) {
        lwkUngbrQ = lworkUngbr("apply-Q", M5, M5, N);
        maxwrk = Math.max(maxwrk, 2 * N + lwkUngbrQ);
      }
      if (!wntvn) {
        maxwrk = Math.max(maxwrk, 2 * N + lwkUngbrP);
      }
      minwrk = 2 * N + M5;
    }
  } else if (minmn > 0) {
    mnthr = base_default34(6, "ZGESVD", JOBUVT[jobu][jobvt], M5, N, 0, 0);
    lwkGelqf = lworkGelqf(M5, N);
    lwkUnglqN = lworkUnglq(N, N, M5);
    lwkUnglqM = lworkUnglq(M5, N, M5);
    lwkGebrd = lworkGebrd(M5, M5);
    lwkUngbrP = lworkUngbr("apply-P", M5, M5, M5);
    lwkUngbrQ = lworkUngbr("apply-Q", M5, M5, M5);
    if (N >= mnthr) {
      if (wntvn) {
        maxwrk = M5 + lwkGelqf;
        maxwrk = Math.max(maxwrk, 2 * M5 + lwkGebrd);
        if (wntuo || wntuas) {
          maxwrk = Math.max(maxwrk, 2 * M5 + lwkUngbrQ);
        }
        minwrk = 3 * M5;
      } else if (wntvo && wntun) {
        wrkbl = M5 + lwkGelqf;
        wrkbl = Math.max(wrkbl, M5 + lwkUnglqM);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkUngbrP);
        maxwrk = Math.max(M5 * M5 + wrkbl, M5 * M5 + M5 * N);
        minwrk = 2 * M5 + N;
      } else if (wntvo && wntuas) {
        wrkbl = M5 + lwkGelqf;
        wrkbl = Math.max(wrkbl, M5 + lwkUnglqM);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkUngbrP);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkUngbrQ);
        maxwrk = Math.max(M5 * M5 + wrkbl, M5 * M5 + M5 * N);
        minwrk = 2 * M5 + N;
      } else if (wntvs && wntun) {
        wrkbl = M5 + lwkGelqf;
        wrkbl = Math.max(wrkbl, M5 + lwkUnglqM);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkUngbrP);
        maxwrk = M5 * M5 + wrkbl;
        minwrk = 2 * M5 + N;
      } else if (wntvs && wntuo) {
        wrkbl = M5 + lwkGelqf;
        wrkbl = Math.max(wrkbl, M5 + lwkUnglqM);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkUngbrP);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkUngbrQ);
        maxwrk = 2 * M5 * M5 + wrkbl;
        minwrk = 2 * M5 + N;
      } else if (wntvs && wntuas) {
        wrkbl = M5 + lwkGelqf;
        wrkbl = Math.max(wrkbl, M5 + lwkUnglqM);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkUngbrP);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkUngbrQ);
        maxwrk = M5 * M5 + wrkbl;
        minwrk = 2 * M5 + N;
      } else if (wntva && wntun) {
        wrkbl = M5 + lwkGelqf;
        wrkbl = Math.max(wrkbl, M5 + lwkUnglqN);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkUngbrP);
        maxwrk = M5 * M5 + wrkbl;
        minwrk = 2 * M5 + N;
      } else if (wntva && wntuo) {
        wrkbl = M5 + lwkGelqf;
        wrkbl = Math.max(wrkbl, M5 + lwkUnglqN);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkUngbrP);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkUngbrQ);
        maxwrk = 2 * M5 * M5 + wrkbl;
        minwrk = 2 * M5 + N;
      } else if (wntva && wntuas) {
        wrkbl = M5 + lwkGelqf;
        wrkbl = Math.max(wrkbl, M5 + lwkUnglqN);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkGebrd);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkUngbrP);
        wrkbl = Math.max(wrkbl, 2 * M5 + lwkUngbrQ);
        maxwrk = M5 * M5 + wrkbl;
        minwrk = 2 * M5 + N;
      }
    } else {
      lwkGebrd = lworkGebrd(M5, N);
      maxwrk = 2 * M5 + lwkGebrd;
      if (wntvs || wntvo) {
        lwkUngbrP = lworkUngbr("apply-P", M5, N, M5);
        maxwrk = Math.max(maxwrk, 2 * M5 + lwkUngbrP);
      }
      if (wntva) {
        lwkUngbrP = lworkUngbr("apply-P", N, N, M5);
        maxwrk = Math.max(maxwrk, 2 * M5 + lwkUngbrP);
      }
      if (!wntun) {
        maxwrk = Math.max(maxwrk, 2 * M5 + lwkUngbrQ);
      }
      minwrk = 2 * M5 + N;
    }
  }
  maxwrk = Math.max(maxwrk, minwrk);
  maxwrk = Math.max(maxwrk, minwrk);
  return {
    "minwrk": minwrk,
    "maxwrk": maxwrk,
    "mnthr": mnthr,
    "wrkbl": wrkbl
  };
}
function computeMinWorkSize(jobu, jobvt, M5, N) {
  return workspace(jobu, jobvt, M5, N).minwrk;
}
function zgesvd(jobu, jobvt, M5, N, A, strideA1, strideA2, offsetA, s, strideS, offsetS, U, strideU1, strideU2, offsetU, VT, strideVT1, strideVT2, offsetVT, WORK, strideWork, offsetWork, RWORK, strideRWork, offsetRWork) {
  let blk = 0;
  let chunk = 0;
  let ie = 0;
  let ir = 0;
  let irwork = 0;
  let itau = 0;
  let itaup = 0;
  let itauq = 0;
  let iu = 0;
  let iwork = 0;
  let ldwrkr = 0;
  let ldwrku = 0;
  let ncu = 0;
  let ncvt = 0;
  let nru = 0;
  let nrvt = 0;
  let i = 0;
  let iscl;
  let info;
  const lwork = Math.floor((WORK.length - offsetWork) / Math.abs(strideWork));
  WORK = WORK.subarray(offsetWork);
  const sa1 = strideA1;
  const sa2 = strideA2;
  const su1 = strideU1;
  const su2 = strideU2;
  const svt1 = strideVT1;
  const svt2 = strideVT2;
  info = 0;
  const minmn = Math.min(M5, N);
  const wntua = jobu === "all-columns";
  const wntus = jobu === "economy";
  const wntuas = wntua || wntus;
  const wntuo = jobu === "overwrite";
  const wntun = jobu === "none";
  const wntva = jobvt === "all-rows";
  const wntvs = jobvt === "economy";
  const wntvas = wntva || wntvs;
  const wntvo = jobvt === "overwrite";
  const wntvn = jobvt === "none";
  if (M5 === 0 || N === 0) {
    return 0;
  }
  const ws = workspace(jobu, jobvt, M5, N);
  const mnthr = ws.mnthr;
  const wrkbl = ws.wrkbl;
  const lda = Math.max(1, M5);
  const DUM = new Float64Array(1);
  const CDUM = new import_lib25.default(1);
  const eps = base_default("precision");
  const smlnum = Math.sqrt(base_default("safe-minimum")) / eps;
  const bignum = 1 / smlnum;
  const anrm = base_default3("max", M5, N, A, sa1, sa2, offsetA, DUM, 1, 0);
  iscl = 0;
  if (anrm > 0 && anrm < smlnum) {
    iscl = 1;
    base_default4("general", 0, 0, anrm, smlnum, M5, N, A, sa1, sa2, offsetA);
  } else if (anrm > bignum) {
    iscl = 1;
    base_default4("general", 0, 0, anrm, bignum, M5, N, A, sa1, sa2, offsetA);
  }
  if (M5 >= N) {
    if (M5 >= mnthr) {
      if (wntun) {
        itau = 0;
        iwork = itau + N;
        base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
        if (N > 1) {
          base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, A, sa1, sa2, offsetA + sa1);
        }
        ie = 0;
        itauq = 0;
        itaup = itauq + N;
        iwork = itaup + N;
        base_default67(N, N, A, sa1, sa2, offsetA, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
        ncvt = 0;
        if (wntvo || wntvas) {
          base_default72("apply-P", N, N, N, A, sa1, sa2, offsetA, WORK, 1, itaup, WORK, 1, iwork);
          ncvt = N;
        }
        irwork = ie + N;
        info = base_default64("upper", N, ncvt, 0, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, A, sa1, sa2, offsetA, CDUM, 1, 1, 0, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
        if (wntvas) {
          base_default30("all", N, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
        }
      } else if (wntuo && wntvn) {
        if (lwork >= N * N + 3 * N) {
          ir = 0;
          if (lwork >= Math.max(wrkbl, lda * N) + lda * N) {
            ldwrku = lda;
            ldwrkr = lda;
          } else if (lwork >= Math.max(wrkbl, lda * N) + N * N) {
            ldwrku = lda;
            ldwrkr = N;
          } else {
            ldwrku = Math.trunc((lwork - N * N) / N);
            ldwrkr = N;
          }
          itau = ir + ldwrkr * N;
          iwork = itau + N;
          base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
          base_default30("upper", N, N, A, sa1, sa2, offsetA, WORK, 1, ldwrkr, ir);
          base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, WORK, 1, ldwrkr, ir + 1);
          base_default47(M5, N, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
          ie = 0;
          itauq = itau;
          itaup = itauq + N;
          iwork = itaup + N;
          base_default67(N, N, WORK, 1, ldwrkr, ir, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
          base_default72("apply-Q", N, N, N, WORK, 1, ldwrkr, ir, WORK, 1, itauq, WORK, 1, iwork);
          irwork = ie + N;
          info = base_default64("upper", N, 0, N, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, CDUM, 1, 1, 0, WORK, 1, ldwrkr, ir, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          iu = itauq;
          for (i = 0; i < M5; i += ldwrku) {
            chunk = Math.min(M5 - i, ldwrku);
            base_default26("no-transpose", "no-transpose", chunk, N, N, CONE3, A, sa1, sa2, offsetA + i * sa1, WORK, 1, ldwrkr, ir, CZERO3, WORK, 1, ldwrku, iu);
            base_default30("all", chunk, N, WORK, 1, ldwrku, iu, A, sa1, sa2, offsetA + i * sa1);
          }
        } else {
          ie = 0;
          itauq = 0;
          itaup = itauq + N;
          iwork = itaup + N;
          base_default67(M5, N, A, sa1, sa2, offsetA, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
          base_default72("apply-Q", M5, N, N, A, sa1, sa2, offsetA, WORK, 1, itauq, WORK, 1, iwork);
          irwork = ie + N;
          info = base_default64("upper", N, 0, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, CDUM, 1, 1, 0, A, sa1, sa2, offsetA, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
        }
      } else if (wntuo && wntvas) {
        if (lwork >= N * N + 3 * N) {
          ir = 0;
          if (lwork >= Math.max(wrkbl, lda * N) + lda * N) {
            ldwrku = lda;
            ldwrkr = lda;
          } else if (lwork >= Math.max(wrkbl, lda * N) + N * N) {
            ldwrku = lda;
            ldwrkr = N;
          } else {
            ldwrku = Math.trunc((lwork - N * N) / N);
            ldwrkr = N;
          }
          itau = ir + ldwrkr * N;
          iwork = itau + N;
          base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
          base_default30("upper", N, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
          if (N > 1) {
            base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, VT, svt1, svt2, offsetVT + svt1);
          }
          base_default47(M5, N, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
          ie = 0;
          itauq = itau;
          itaup = itauq + N;
          iwork = itaup + N;
          base_default67(N, N, VT, svt1, svt2, offsetVT, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
          base_default30("lower", N, N, VT, svt1, svt2, offsetVT, WORK, 1, ldwrkr, ir);
          base_default72("apply-Q", N, N, N, WORK, 1, ldwrkr, ir, WORK, 1, itauq, WORK, 1, iwork);
          base_default72("apply-P", N, N, N, VT, svt1, svt2, offsetVT, WORK, 1, itaup, WORK, 1, iwork);
          irwork = ie + N;
          info = base_default64("upper", N, N, N, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, WORK, 1, ldwrkr, ir, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          iu = itauq;
          for (i = 0; i < M5; i += ldwrku) {
            chunk = Math.min(M5 - i, ldwrku);
            base_default26("no-transpose", "no-transpose", chunk, N, N, CONE3, A, sa1, sa2, offsetA + i * sa1, WORK, 1, ldwrkr, ir, CZERO3, WORK, 1, ldwrku, iu);
            base_default30("all", chunk, N, WORK, 1, ldwrku, iu, A, sa1, sa2, offsetA + i * sa1);
          }
        } else {
          itau = 0;
          iwork = itau + N;
          base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
          base_default30("upper", N, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
          if (N > 1) {
            base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, VT, svt1, svt2, offsetVT + svt1);
          }
          base_default47(M5, N, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
          ie = 0;
          itauq = itau;
          itaup = itauq + N;
          iwork = itaup + N;
          base_default67(N, N, VT, svt1, svt2, offsetVT, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
          base_default75("apply-Q", "right", "no-transpose", M5, N, N, VT, svt1, svt2, offsetVT, WORK, 1, itauq, A, sa1, sa2, offsetA, WORK, 1, iwork);
          base_default72("apply-P", N, N, N, VT, svt1, svt2, offsetVT, WORK, 1, itaup, WORK, 1, iwork);
          irwork = ie + N;
          info = base_default64("upper", N, N, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, A, sa1, sa2, offsetA, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
        }
      } else if (wntus) {
        if (wntvn) {
          if (lwork >= N * N + 3 * N) {
            ir = 0;
            if (lwork >= wrkbl + lda * N) {
              ldwrkr = lda;
            } else {
              ldwrkr = N;
            }
            itau = ir + ldwrkr * N;
            iwork = itau + N;
            base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", N, N, A, sa1, sa2, offsetA, WORK, 1, ldwrkr, ir);
            base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, WORK, 1, ldwrkr, ir + 1);
            base_default47(M5, N, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + N;
            iwork = itaup + N;
            base_default67(N, N, WORK, 1, ldwrkr, ir, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default72("apply-Q", N, N, N, WORK, 1, ldwrkr, ir, WORK, 1, itauq, WORK, 1, iwork);
            irwork = ie + N;
            info = base_default64("upper", N, 0, N, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, CDUM, 1, 1, 0, WORK, 1, ldwrkr, ir, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
            base_default26("no-transpose", "no-transpose", M5, N, N, CONE3, A, sa1, sa2, offsetA, WORK, 1, ldwrkr, ir, CZERO3, U, su1, su2, offsetU);
          } else {
            itau = 0;
            iwork = itau + N;
            base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, N, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
            base_default47(M5, N, N, U, su1, su2, offsetU, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + N;
            iwork = itaup + N;
            if (N > 1) {
              base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, A, sa1, sa2, offsetA + sa1);
            }
            base_default67(N, N, A, sa1, sa2, offsetA, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default75("apply-Q", "right", "no-transpose", M5, N, N, A, sa1, sa2, offsetA, WORK, 1, itauq, U, su1, su2, offsetU, WORK, 1, iwork);
            irwork = ie + N;
            info = base_default64("upper", N, 0, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, CDUM, 1, 1, 0, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          }
        } else if (wntvo) {
          if (lwork >= 2 * N * N + 3 * N) {
            iu = 0;
            if (lwork >= wrkbl + 2 * lda * N) {
              ldwrku = lda;
              ir = iu + ldwrku * N;
              ldwrkr = lda;
            } else if (lwork >= wrkbl + (lda + N) * N) {
              ldwrku = lda;
              ir = iu + ldwrku * N;
              ldwrkr = N;
            } else {
              ldwrku = N;
              ir = iu + ldwrku * N;
              ldwrkr = N;
            }
            itau = ir + ldwrkr * N;
            iwork = itau + N;
            base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", N, N, A, sa1, sa2, offsetA, WORK, 1, ldwrku, iu);
            base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, WORK, 1, ldwrku, iu + 1);
            base_default47(M5, N, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + N;
            iwork = itaup + N;
            base_default67(N, N, WORK, 1, ldwrku, iu, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default30("upper", N, N, WORK, 1, ldwrku, iu, WORK, 1, ldwrkr, ir);
            base_default72("apply-Q", N, N, N, WORK, 1, ldwrku, iu, WORK, 1, itauq, WORK, 1, iwork);
            base_default72("apply-P", N, N, N, WORK, 1, ldwrkr, ir, WORK, 1, itaup, WORK, 1, iwork);
            irwork = ie + N;
            info = base_default64("upper", N, N, N, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, ldwrkr, ir, WORK, 1, ldwrku, iu, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
            base_default26("no-transpose", "no-transpose", M5, N, N, CONE3, A, sa1, sa2, offsetA, WORK, 1, ldwrku, iu, CZERO3, U, su1, su2, offsetU);
            base_default30("all", N, N, WORK, 1, ldwrkr, ir, A, sa1, sa2, offsetA);
          } else {
            itau = 0;
            iwork = itau + N;
            base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, N, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
            base_default47(M5, N, N, U, su1, su2, offsetU, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + N;
            iwork = itaup + N;
            if (N > 1) {
              base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, A, sa1, sa2, offsetA + sa1);
            }
            base_default67(N, N, A, sa1, sa2, offsetA, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default75("apply-Q", "right", "no-transpose", M5, N, N, A, sa1, sa2, offsetA, WORK, 1, itauq, U, su1, su2, offsetU, WORK, 1, iwork);
            base_default72("apply-P", N, N, N, A, sa1, sa2, offsetA, WORK, 1, itaup, WORK, 1, iwork);
            irwork = ie + N;
            info = base_default64("upper", N, N, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, A, sa1, sa2, offsetA, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          }
        } else if (wntvas) {
          if (lwork >= N * N + 3 * N) {
            iu = 0;
            if (lwork >= wrkbl + lda * N) {
              ldwrku = lda;
            } else {
              ldwrku = N;
            }
            itau = iu + ldwrku * N;
            iwork = itau + N;
            base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", N, N, A, sa1, sa2, offsetA, WORK, 1, ldwrku, iu);
            base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, WORK, 1, ldwrku, iu + 1);
            base_default47(M5, N, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + N;
            iwork = itaup + N;
            base_default67(N, N, WORK, 1, ldwrku, iu, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default30("upper", N, N, WORK, 1, ldwrku, iu, VT, svt1, svt2, offsetVT);
            base_default72("apply-Q", N, N, N, WORK, 1, ldwrku, iu, WORK, 1, itauq, WORK, 1, iwork);
            base_default72("apply-P", N, N, N, VT, svt1, svt2, offsetVT, WORK, 1, itaup, WORK, 1, iwork);
            irwork = ie + N;
            info = base_default64("upper", N, N, N, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, WORK, 1, ldwrku, iu, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
            base_default26("no-transpose", "no-transpose", M5, N, N, CONE3, A, sa1, sa2, offsetA, WORK, 1, ldwrku, iu, CZERO3, U, su1, su2, offsetU);
          } else {
            itau = 0;
            iwork = itau + N;
            base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, N, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
            base_default47(M5, N, N, U, su1, su2, offsetU, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", N, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
            if (N > 1) {
              base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, VT, svt1, svt2, offsetVT + svt1);
            }
            ie = 0;
            itauq = itau;
            itaup = itauq + N;
            iwork = itaup + N;
            base_default67(N, N, VT, svt1, svt2, offsetVT, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default75("apply-Q", "right", "no-transpose", M5, N, N, VT, svt1, svt2, offsetVT, WORK, 1, itauq, U, su1, su2, offsetU, WORK, 1, iwork);
            base_default72("apply-P", N, N, N, VT, svt1, svt2, offsetVT, WORK, 1, itaup, WORK, 1, iwork);
            irwork = ie + N;
            info = base_default64("upper", N, N, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          }
        }
      } else if (wntua) {
        if (wntvn) {
          if (lwork >= N * N + Math.max(N + M5, 3 * N)) {
            ir = 0;
            if (lwork >= wrkbl + lda * N) {
              ldwrkr = lda;
            } else {
              ldwrkr = N;
            }
            itau = ir + ldwrkr * N;
            iwork = itau + N;
            base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, N, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
            base_default30("upper", N, N, A, sa1, sa2, offsetA, WORK, 1, ldwrkr, ir);
            base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, WORK, 1, ldwrkr, ir + 1);
            base_default47(M5, M5, N, U, su1, su2, offsetU, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + N;
            iwork = itaup + N;
            base_default67(N, N, WORK, 1, ldwrkr, ir, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default72("apply-Q", N, N, N, WORK, 1, ldwrkr, ir, WORK, 1, itauq, WORK, 1, iwork);
            irwork = ie + N;
            info = base_default64("upper", N, 0, N, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, CDUM, 1, 1, 0, WORK, 1, ldwrkr, ir, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
            base_default26("no-transpose", "no-transpose", M5, N, N, CONE3, U, su1, su2, offsetU, WORK, 1, ldwrkr, ir, CZERO3, A, sa1, sa2, offsetA);
            base_default30("all", M5, N, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
          } else {
            itau = 0;
            iwork = itau + N;
            base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, N, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
            base_default47(M5, M5, N, U, su1, su2, offsetU, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + N;
            iwork = itaup + N;
            if (N > 1) {
              base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, A, sa1, sa2, offsetA + sa1);
            }
            base_default67(N, N, A, sa1, sa2, offsetA, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default75("apply-Q", "right", "no-transpose", M5, N, N, A, sa1, sa2, offsetA, WORK, 1, itauq, U, su1, su2, offsetU, WORK, 1, iwork);
            irwork = ie + N;
            info = base_default64("upper", N, 0, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, CDUM, 1, 1, 0, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          }
        } else if (wntvo) {
          if (lwork >= 2 * N * N + Math.max(N + M5, 3 * N)) {
            iu = 0;
            if (lwork >= wrkbl + 2 * lda * N) {
              ldwrku = lda;
              ir = iu + ldwrku * N;
              ldwrkr = lda;
            } else if (lwork >= wrkbl + (lda + N) * N) {
              ldwrku = lda;
              ir = iu + ldwrku * N;
              ldwrkr = N;
            } else {
              ldwrku = N;
              ir = iu + ldwrku * N;
              ldwrkr = N;
            }
            itau = ir + ldwrkr * N;
            iwork = itau + N;
            base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, N, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
            base_default47(M5, M5, N, U, su1, su2, offsetU, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", N, N, A, sa1, sa2, offsetA, WORK, 1, ldwrku, iu);
            base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, WORK, 1, ldwrku, iu + 1);
            ie = 0;
            itauq = itau;
            itaup = itauq + N;
            iwork = itaup + N;
            base_default67(N, N, WORK, 1, ldwrku, iu, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default30("upper", N, N, WORK, 1, ldwrku, iu, WORK, 1, ldwrkr, ir);
            base_default72("apply-Q", N, N, N, WORK, 1, ldwrku, iu, WORK, 1, itauq, WORK, 1, iwork);
            base_default72("apply-P", N, N, N, WORK, 1, ldwrkr, ir, WORK, 1, itaup, WORK, 1, iwork);
            irwork = ie + N;
            info = base_default64("upper", N, N, N, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, ldwrkr, ir, WORK, 1, ldwrku, iu, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
            base_default26("no-transpose", "no-transpose", M5, N, N, CONE3, U, su1, su2, offsetU, WORK, 1, ldwrku, iu, CZERO3, A, sa1, sa2, offsetA);
            base_default30("all", M5, N, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
            base_default30("all", N, N, WORK, 1, ldwrkr, ir, A, sa1, sa2, offsetA);
          } else {
            itau = 0;
            iwork = itau + N;
            base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, N, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
            base_default47(M5, M5, N, U, su1, su2, offsetU, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + N;
            iwork = itaup + N;
            if (N > 1) {
              base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, A, sa1, sa2, offsetA + sa1);
            }
            base_default67(N, N, A, sa1, sa2, offsetA, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default75("apply-Q", "right", "no-transpose", M5, N, N, A, sa1, sa2, offsetA, WORK, 1, itauq, U, su1, su2, offsetU, WORK, 1, iwork);
            base_default72("apply-P", N, N, N, A, sa1, sa2, offsetA, WORK, 1, itaup, WORK, 1, iwork);
            irwork = ie + N;
            info = base_default64("upper", N, N, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, A, sa1, sa2, offsetA, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          }
        } else if (wntvas) {
          if (lwork >= N * N + Math.max(N + M5, 3 * N)) {
            iu = 0;
            if (lwork >= wrkbl + lda * N) {
              ldwrku = lda;
            } else {
              ldwrku = N;
            }
            itau = iu + ldwrku * N;
            iwork = itau + N;
            base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, N, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
            base_default47(M5, M5, N, U, su1, su2, offsetU, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", N, N, A, sa1, sa2, offsetA, WORK, 1, ldwrku, iu);
            base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, WORK, 1, ldwrku, iu + 1);
            ie = 0;
            itauq = itau;
            itaup = itauq + N;
            iwork = itaup + N;
            base_default67(N, N, WORK, 1, ldwrku, iu, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default30("upper", N, N, WORK, 1, ldwrku, iu, VT, svt1, svt2, offsetVT);
            base_default72("apply-Q", N, N, N, WORK, 1, ldwrku, iu, WORK, 1, itauq, WORK, 1, iwork);
            base_default72("apply-P", N, N, N, VT, svt1, svt2, offsetVT, WORK, 1, itaup, WORK, 1, iwork);
            irwork = ie + N;
            info = base_default64("upper", N, N, N, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, WORK, 1, ldwrku, iu, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
            base_default26("no-transpose", "no-transpose", M5, N, N, CONE3, U, su1, su2, offsetU, WORK, 1, ldwrku, iu, CZERO3, A, sa1, sa2, offsetA);
            base_default30("all", M5, N, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
          } else {
            itau = 0;
            iwork = itau + N;
            base_default35(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, N, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
            base_default47(M5, M5, N, U, su1, su2, offsetU, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", N, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
            if (N > 1) {
              base_default37("lower", N - 1, N - 1, CZERO3, CZERO3, VT, svt1, svt2, offsetVT + svt1);
            }
            ie = 0;
            itauq = itau;
            itaup = itauq + N;
            iwork = itaup + N;
            base_default67(N, N, VT, svt1, svt2, offsetVT, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default75("apply-Q", "right", "no-transpose", M5, N, N, VT, svt1, svt2, offsetVT, WORK, 1, itauq, U, su1, su2, offsetU, WORK, 1, iwork);
            base_default72("apply-P", N, N, N, VT, svt1, svt2, offsetVT, WORK, 1, itaup, WORK, 1, iwork);
            irwork = ie + N;
            info = base_default64("upper", N, N, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          }
        }
      }
    } else {
      ie = 0;
      itauq = 0;
      itaup = itauq + N;
      iwork = itaup + N;
      base_default67(M5, N, A, sa1, sa2, offsetA, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
      if (wntuas) {
        base_default30("lower", M5, N, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
        if (wntus) {
          ncu = N;
        }
        if (wntua) {
          ncu = M5;
        }
        base_default72("apply-Q", M5, ncu, N, U, su1, su2, offsetU, WORK, 1, itauq, WORK, 1, iwork);
      }
      if (wntvas) {
        base_default30("upper", N, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
        base_default72("apply-P", N, N, N, VT, svt1, svt2, offsetVT, WORK, 1, itaup, WORK, 1, iwork);
      }
      if (wntuo) {
        base_default72("apply-Q", M5, N, N, A, sa1, sa2, offsetA, WORK, 1, itauq, WORK, 1, iwork);
      }
      if (wntvo) {
        base_default72("apply-P", N, N, N, A, sa1, sa2, offsetA, WORK, 1, itaup, WORK, 1, iwork);
      }
      irwork = ie + N;
      if (wntuas || wntuo) {
        nru = M5;
      }
      if (wntun) {
        nru = 0;
      }
      if (wntvas || wntvo) {
        ncvt = N;
      }
      if (wntvn) {
        ncvt = 0;
      }
      if (!wntuo && !wntvo) {
        info = base_default64("upper", N, ncvt, nru, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
      } else if (!wntuo && wntvo) {
        info = base_default64("upper", N, ncvt, nru, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, A, sa1, sa2, offsetA, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
      } else {
        info = base_default64("upper", N, ncvt, nru, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, A, sa1, sa2, offsetA, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
      }
    }
  } else {
    if (N >= mnthr) {
      if (wntvn) {
        itau = 0;
        iwork = itau + M5;
        base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
        base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, A, sa1, sa2, offsetA + sa2);
        ie = 0;
        itauq = 0;
        itaup = itauq + M5;
        iwork = itaup + M5;
        base_default67(M5, M5, A, sa1, sa2, offsetA, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
        if (wntuo || wntuas) {
          base_default72("apply-Q", M5, M5, M5, A, sa1, sa2, offsetA, WORK, 1, itauq, WORK, 1, iwork);
        }
        irwork = ie + M5;
        nru = 0;
        if (wntuo || wntuas) {
          nru = M5;
        }
        info = base_default64("upper", M5, 0, nru, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, CDUM, 1, 1, 0, A, sa1, sa2, offsetA, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
        if (wntuas) {
          base_default30("all", M5, M5, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
        }
      } else if (wntvo && wntun) {
        if (lwork >= M5 * M5 + 3 * M5) {
          ir = 0;
          if (lwork >= Math.max(wrkbl, lda * N) + lda * M5) {
            ldwrku = lda;
            chunk = N;
            ldwrkr = lda;
          } else if (lwork >= Math.max(wrkbl, lda * N) + M5 * M5) {
            ldwrku = lda;
            chunk = N;
            ldwrkr = M5;
          } else {
            ldwrku = M5;
            chunk = Math.trunc((lwork - M5 * M5) / M5);
            ldwrkr = M5;
          }
          itau = ir + ldwrkr * M5;
          iwork = itau + M5;
          base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
          base_default30("lower", M5, M5, A, sa1, sa2, offsetA, WORK, 1, ldwrkr, ir);
          base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, WORK, 1, ldwrkr, ir + ldwrkr);
          base_default71(M5, N, M5, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
          ie = 0;
          itauq = itau;
          itaup = itauq + M5;
          iwork = itaup + M5;
          base_default67(M5, M5, WORK, 1, ldwrkr, ir, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
          base_default72("apply-P", M5, M5, M5, WORK, 1, ldwrkr, ir, WORK, 1, itaup, WORK, 1, iwork);
          irwork = ie + M5;
          info = base_default64("upper", M5, M5, 0, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, ldwrkr, ir, CDUM, 1, 1, 0, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          iu = itauq;
          for (i = 0; i < N; i += chunk) {
            blk = Math.min(N - i, chunk);
            base_default26("no-transpose", "no-transpose", M5, blk, M5, CONE3, WORK, 1, ldwrkr, ir, A, sa1, sa2, offsetA + i * sa2, CZERO3, WORK, 1, ldwrku, iu);
            base_default30("all", M5, blk, WORK, 1, ldwrku, iu, A, sa1, sa2, offsetA + i * sa2);
          }
        } else {
          ie = 0;
          itauq = 0;
          itaup = itauq + M5;
          iwork = itaup + M5;
          base_default67(M5, N, A, sa1, sa2, offsetA, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
          base_default72("apply-P", M5, N, M5, A, sa1, sa2, offsetA, WORK, 1, itaup, WORK, 1, iwork);
          irwork = ie + M5;
          info = base_default64("lower", M5, N, 0, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, A, sa1, sa2, offsetA, CDUM, 1, 1, 0, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
        }
      } else if (wntvo && wntuas) {
        if (lwork >= M5 * M5 + 3 * M5) {
          ir = 0;
          if (lwork >= Math.max(wrkbl, lda * N) + lda * M5) {
            ldwrku = lda;
            chunk = N;
            ldwrkr = lda;
          } else if (lwork >= Math.max(wrkbl, lda * N) + M5 * M5) {
            ldwrku = lda;
            chunk = N;
            ldwrkr = M5;
          } else {
            ldwrku = M5;
            chunk = Math.trunc((lwork - M5 * M5) / M5);
            ldwrkr = M5;
          }
          itau = ir + ldwrkr * M5;
          iwork = itau + M5;
          base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
          base_default30("lower", M5, M5, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
          base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, U, su1, su2, offsetU + su2);
          base_default71(M5, N, M5, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
          ie = 0;
          itauq = itau;
          itaup = itauq + M5;
          iwork = itaup + M5;
          base_default67(M5, M5, U, su1, su2, offsetU, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
          base_default30("upper", M5, M5, U, su1, su2, offsetU, WORK, 1, ldwrkr, ir);
          base_default72("apply-P", M5, M5, M5, WORK, 1, ldwrkr, ir, WORK, 1, itaup, WORK, 1, iwork);
          base_default72("apply-Q", M5, M5, M5, U, su1, su2, offsetU, WORK, 1, itauq, WORK, 1, iwork);
          irwork = ie + M5;
          info = base_default64("upper", M5, M5, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, ldwrkr, ir, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          iu = itauq;
          for (i = 0; i < N; i += chunk) {
            blk = Math.min(N - i, chunk);
            base_default26("no-transpose", "no-transpose", M5, blk, M5, CONE3, WORK, 1, ldwrkr, ir, A, sa1, sa2, offsetA + i * sa2, CZERO3, WORK, 1, ldwrku, iu);
            base_default30("all", M5, blk, WORK, 1, ldwrku, iu, A, sa1, sa2, offsetA + i * sa2);
          }
        } else {
          itau = 0;
          iwork = itau + M5;
          base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
          base_default30("lower", M5, M5, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
          base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, U, su1, su2, offsetU + su2);
          base_default71(M5, N, M5, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
          ie = 0;
          itauq = itau;
          itaup = itauq + M5;
          iwork = itaup + M5;
          base_default67(M5, M5, U, su1, su2, offsetU, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
          base_default75("apply-P", "left", "conjugate-transpose", M5, N, M5, U, su1, su2, offsetU, WORK, 1, itaup, A, sa1, sa2, offsetA, WORK, 1, iwork);
          base_default72("apply-Q", M5, M5, M5, U, su1, su2, offsetU, WORK, 1, itauq, WORK, 1, iwork);
          irwork = ie + M5;
          info = base_default64("upper", M5, N, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, A, sa1, sa2, offsetA, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
        }
      } else if (wntvs) {
        if (wntun) {
          if (lwork >= M5 * M5 + 3 * M5) {
            ir = 0;
            if (lwork >= wrkbl + lda * M5) {
              ldwrkr = lda;
            } else {
              ldwrkr = M5;
            }
            itau = ir + ldwrkr * M5;
            iwork = itau + M5;
            base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, M5, A, sa1, sa2, offsetA, WORK, 1, ldwrkr, ir);
            base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, WORK, 1, ldwrkr, ir + ldwrkr);
            base_default71(M5, N, M5, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + M5;
            iwork = itaup + M5;
            base_default67(M5, M5, WORK, 1, ldwrkr, ir, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default72("apply-P", M5, M5, M5, WORK, 1, ldwrkr, ir, WORK, 1, itaup, WORK, 1, iwork);
            irwork = ie + M5;
            info = base_default64("upper", M5, M5, 0, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, ldwrkr, ir, CDUM, 1, 1, 0, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
            base_default26("no-transpose", "no-transpose", M5, N, M5, CONE3, WORK, 1, ldwrkr, ir, A, sa1, sa2, offsetA, CZERO3, VT, svt1, svt2, offsetVT);
          } else {
            itau = 0;
            iwork = itau + M5;
            base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", M5, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
            base_default71(M5, N, M5, VT, svt1, svt2, offsetVT, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + M5;
            iwork = itaup + M5;
            base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, A, sa1, sa2, offsetA + sa2);
            base_default67(M5, M5, A, sa1, sa2, offsetA, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default75("apply-P", "left", "conjugate-transpose", M5, N, M5, A, sa1, sa2, offsetA, WORK, 1, itaup, VT, svt1, svt2, offsetVT, WORK, 1, iwork);
            irwork = ie + M5;
            info = base_default64("upper", M5, N, 0, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, CDUM, 1, 1, 0, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          }
        } else if (wntuo) {
          if (lwork >= 2 * M5 * M5 + 3 * M5) {
            iu = 0;
            if (lwork >= wrkbl + 2 * lda * M5) {
              ldwrku = lda;
              ir = iu + ldwrku * M5;
              ldwrkr = lda;
            } else if (lwork >= wrkbl + (lda + M5) * M5) {
              ldwrku = lda;
              ir = iu + ldwrku * M5;
              ldwrkr = M5;
            } else {
              ldwrku = M5;
              ir = iu + ldwrku * M5;
              ldwrkr = M5;
            }
            itau = ir + ldwrkr * M5;
            iwork = itau + M5;
            base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, M5, A, sa1, sa2, offsetA, WORK, 1, ldwrku, iu);
            base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, WORK, 1, ldwrku, iu + ldwrku);
            base_default71(M5, N, M5, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + M5;
            iwork = itaup + M5;
            base_default67(M5, M5, WORK, 1, ldwrku, iu, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default30("lower", M5, M5, WORK, 1, ldwrku, iu, WORK, 1, ldwrkr, ir);
            base_default72("apply-P", M5, M5, M5, WORK, 1, ldwrku, iu, WORK, 1, itaup, WORK, 1, iwork);
            base_default72("apply-Q", M5, M5, M5, WORK, 1, ldwrkr, ir, WORK, 1, itauq, WORK, 1, iwork);
            irwork = ie + M5;
            info = base_default64("upper", M5, M5, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, ldwrku, iu, WORK, 1, ldwrkr, ir, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
            base_default26("no-transpose", "no-transpose", M5, N, M5, CONE3, WORK, 1, ldwrku, iu, A, sa1, sa2, offsetA, CZERO3, VT, svt1, svt2, offsetVT);
            base_default30("all", M5, M5, WORK, 1, ldwrkr, ir, A, sa1, sa2, offsetA);
          } else {
            itau = 0;
            iwork = itau + M5;
            base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", M5, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
            base_default71(M5, N, M5, VT, svt1, svt2, offsetVT, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + M5;
            iwork = itaup + M5;
            base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, A, sa1, sa2, offsetA + sa2);
            base_default67(M5, M5, A, sa1, sa2, offsetA, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default75("apply-P", "left", "conjugate-transpose", M5, N, M5, A, sa1, sa2, offsetA, WORK, 1, itaup, VT, svt1, svt2, offsetVT, WORK, 1, iwork);
            base_default72("apply-Q", M5, M5, M5, A, sa1, sa2, offsetA, WORK, 1, itauq, WORK, 1, iwork);
            irwork = ie + M5;
            info = base_default64("upper", M5, N, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, A, sa1, sa2, offsetA, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          }
        } else if (wntuas) {
          if (lwork >= M5 * M5 + 3 * M5) {
            iu = 0;
            if (lwork >= wrkbl + lda * M5) {
              ldwrku = lda;
            } else {
              ldwrku = M5;
            }
            itau = iu + ldwrku * M5;
            iwork = itau + M5;
            base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, M5, A, sa1, sa2, offsetA, WORK, 1, ldwrku, iu);
            base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, WORK, 1, ldwrku, iu + ldwrku);
            base_default71(M5, N, M5, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + M5;
            iwork = itaup + M5;
            base_default67(M5, M5, WORK, 1, ldwrku, iu, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default30("lower", M5, M5, WORK, 1, ldwrku, iu, U, su1, su2, offsetU);
            base_default72("apply-P", M5, M5, M5, WORK, 1, ldwrku, iu, WORK, 1, itaup, WORK, 1, iwork);
            base_default72("apply-Q", M5, M5, M5, U, su1, su2, offsetU, WORK, 1, itauq, WORK, 1, iwork);
            irwork = ie + M5;
            info = base_default64("upper", M5, M5, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, ldwrku, iu, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
            base_default26("no-transpose", "no-transpose", M5, N, M5, CONE3, WORK, 1, ldwrku, iu, A, sa1, sa2, offsetA, CZERO3, VT, svt1, svt2, offsetVT);
          } else {
            itau = 0;
            iwork = itau + M5;
            base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", M5, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
            base_default71(M5, N, M5, VT, svt1, svt2, offsetVT, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, M5, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
            base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, U, su1, su2, offsetU + su2);
            ie = 0;
            itauq = itau;
            itaup = itauq + M5;
            iwork = itaup + M5;
            base_default67(M5, M5, U, su1, su2, offsetU, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default75("apply-P", "left", "conjugate-transpose", M5, N, M5, U, su1, su2, offsetU, WORK, 1, itaup, VT, svt1, svt2, offsetVT, WORK, 1, iwork);
            base_default72("apply-Q", M5, M5, M5, U, su1, su2, offsetU, WORK, 1, itauq, WORK, 1, iwork);
            irwork = ie + M5;
            info = base_default64("upper", M5, N, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          }
        }
      } else if (wntva) {
        if (wntun) {
          if (lwork >= M5 * M5 + Math.max(N + M5, 3 * M5)) {
            ir = 0;
            if (lwork >= wrkbl + lda * M5) {
              ldwrkr = lda;
            } else {
              ldwrkr = M5;
            }
            itau = ir + ldwrkr * M5;
            iwork = itau + M5;
            base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", M5, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
            base_default30("lower", M5, M5, A, sa1, sa2, offsetA, WORK, 1, ldwrkr, ir);
            base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, WORK, 1, ldwrkr, ir + ldwrkr);
            base_default71(N, N, M5, VT, svt1, svt2, offsetVT, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + M5;
            iwork = itaup + M5;
            base_default67(M5, M5, WORK, 1, ldwrkr, ir, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default72("apply-P", M5, M5, M5, WORK, 1, ldwrkr, ir, WORK, 1, itaup, WORK, 1, iwork);
            irwork = ie + M5;
            info = base_default64("upper", M5, M5, 0, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, ldwrkr, ir, CDUM, 1, 1, 0, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
            base_default26("no-transpose", "no-transpose", M5, N, M5, CONE3, WORK, 1, ldwrkr, ir, VT, svt1, svt2, offsetVT, CZERO3, A, sa1, sa2, offsetA);
            base_default30("all", M5, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
          } else {
            itau = 0;
            iwork = itau + M5;
            base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", M5, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
            base_default71(N, N, M5, VT, svt1, svt2, offsetVT, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + M5;
            iwork = itaup + M5;
            base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, A, sa1, sa2, offsetA + sa2);
            base_default67(M5, M5, A, sa1, sa2, offsetA, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default75("apply-P", "left", "conjugate-transpose", M5, N, M5, A, sa1, sa2, offsetA, WORK, 1, itaup, VT, svt1, svt2, offsetVT, WORK, 1, iwork);
            irwork = ie + M5;
            info = base_default64("upper", M5, N, 0, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, CDUM, 1, 1, 0, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          }
        } else if (wntuo) {
          if (lwork >= 2 * M5 * M5 + Math.max(N + M5, 3 * M5)) {
            iu = 0;
            if (lwork >= wrkbl + 2 * lda * M5) {
              ldwrku = lda;
              ir = iu + ldwrku * M5;
              ldwrkr = lda;
            } else if (lwork >= wrkbl + (lda + M5) * M5) {
              ldwrku = lda;
              ir = iu + ldwrku * M5;
              ldwrkr = M5;
            } else {
              ldwrku = M5;
              ir = iu + ldwrku * M5;
              ldwrkr = M5;
            }
            itau = ir + ldwrkr * M5;
            iwork = itau + M5;
            base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", M5, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
            base_default71(N, N, M5, VT, svt1, svt2, offsetVT, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, M5, A, sa1, sa2, offsetA, WORK, 1, ldwrku, iu);
            base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, WORK, 1, ldwrku, iu + ldwrku);
            ie = 0;
            itauq = itau;
            itaup = itauq + M5;
            iwork = itaup + M5;
            base_default67(M5, M5, WORK, 1, ldwrku, iu, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default30("lower", M5, M5, WORK, 1, ldwrku, iu, WORK, 1, ldwrkr, ir);
            base_default72("apply-P", M5, M5, M5, WORK, 1, ldwrku, iu, WORK, 1, itaup, WORK, 1, iwork);
            base_default72("apply-Q", M5, M5, M5, WORK, 1, ldwrkr, ir, WORK, 1, itauq, WORK, 1, iwork);
            irwork = ie + M5;
            info = base_default64("upper", M5, M5, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, ldwrku, iu, WORK, 1, ldwrkr, ir, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
            base_default26("no-transpose", "no-transpose", M5, N, M5, CONE3, WORK, 1, ldwrku, iu, VT, svt1, svt2, offsetVT, CZERO3, A, sa1, sa2, offsetA);
            base_default30("all", M5, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
            base_default30("all", M5, M5, WORK, 1, ldwrkr, ir, A, sa1, sa2, offsetA);
          } else {
            itau = 0;
            iwork = itau + M5;
            base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", M5, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
            base_default71(N, N, M5, VT, svt1, svt2, offsetVT, WORK, 1, itau, WORK, 1, iwork);
            ie = 0;
            itauq = itau;
            itaup = itauq + M5;
            iwork = itaup + M5;
            base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, A, sa1, sa2, offsetA + sa2);
            base_default67(M5, M5, A, sa1, sa2, offsetA, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default75("apply-P", "left", "conjugate-transpose", M5, N, M5, A, sa1, sa2, offsetA, WORK, 1, itaup, VT, svt1, svt2, offsetVT, WORK, 1, iwork);
            base_default72("apply-Q", M5, M5, M5, A, sa1, sa2, offsetA, WORK, 1, itauq, WORK, 1, iwork);
            irwork = ie + M5;
            info = base_default64("upper", M5, N, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, A, sa1, sa2, offsetA, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          }
        } else if (wntuas) {
          if (lwork >= M5 * M5 + Math.max(N + M5, 3 * M5)) {
            iu = 0;
            if (lwork >= wrkbl + lda * M5) {
              ldwrku = lda;
            } else {
              ldwrku = M5;
            }
            itau = iu + ldwrku * M5;
            iwork = itau + M5;
            base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", M5, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
            base_default71(N, N, M5, VT, svt1, svt2, offsetVT, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, M5, A, sa1, sa2, offsetA, WORK, 1, ldwrku, iu);
            base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, WORK, 1, ldwrku, iu + ldwrku);
            ie = 0;
            itauq = itau;
            itaup = itauq + M5;
            iwork = itaup + M5;
            base_default67(M5, M5, WORK, 1, ldwrku, iu, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default30("lower", M5, M5, WORK, 1, ldwrku, iu, U, su1, su2, offsetU);
            base_default72("apply-P", M5, M5, M5, WORK, 1, ldwrku, iu, WORK, 1, itaup, WORK, 1, iwork);
            base_default72("apply-Q", M5, M5, M5, U, su1, su2, offsetU, WORK, 1, itauq, WORK, 1, iwork);
            irwork = ie + M5;
            info = base_default64("upper", M5, M5, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, ldwrku, iu, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
            base_default26("no-transpose", "no-transpose", M5, N, M5, CONE3, WORK, 1, ldwrku, iu, VT, svt1, svt2, offsetVT, CZERO3, A, sa1, sa2, offsetA);
            base_default30("all", M5, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
          } else {
            itau = 0;
            iwork = itau + M5;
            base_default69(M5, N, A, sa1, sa2, offsetA, WORK, 1, itau, WORK, 1, iwork);
            base_default30("upper", M5, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
            base_default71(N, N, M5, VT, svt1, svt2, offsetVT, WORK, 1, itau, WORK, 1, iwork);
            base_default30("lower", M5, M5, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
            base_default37("upper", M5 - 1, M5 - 1, CZERO3, CZERO3, U, su1, su2, offsetU + su2);
            ie = 0;
            itauq = itau;
            itaup = itauq + M5;
            iwork = itaup + M5;
            base_default67(M5, M5, U, su1, su2, offsetU, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
            base_default75("apply-P", "left", "conjugate-transpose", M5, N, M5, U, su1, su2, offsetU, WORK, 1, itaup, VT, svt1, svt2, offsetVT, WORK, 1, iwork);
            base_default72("apply-Q", M5, M5, M5, U, su1, su2, offsetU, WORK, 1, itauq, WORK, 1, iwork);
            irwork = ie + M5;
            info = base_default64("upper", M5, N, M5, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
          }
        }
      }
    } else {
      ie = 0;
      itauq = 0;
      itaup = itauq + M5;
      iwork = itaup + M5;
      base_default67(M5, N, A, sa1, sa2, offsetA, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, WORK, 1, itauq, WORK, 1, itaup, WORK, 1, iwork);
      if (wntuas) {
        base_default30("lower", M5, M5, A, sa1, sa2, offsetA, U, su1, su2, offsetU);
        base_default72("apply-Q", M5, M5, N, U, su1, su2, offsetU, WORK, 1, itauq, WORK, 1, iwork);
      }
      if (wntvas) {
        base_default30("upper", M5, N, A, sa1, sa2, offsetA, VT, svt1, svt2, offsetVT);
        if (wntva) {
          nrvt = N;
        }
        if (wntvs) {
          nrvt = M5;
        }
        base_default72("apply-P", nrvt, N, M5, VT, svt1, svt2, offsetVT, WORK, 1, itaup, WORK, 1, iwork);
      }
      if (wntuo) {
        base_default72("apply-Q", M5, M5, N, A, sa1, sa2, offsetA, WORK, 1, itauq, WORK, 1, iwork);
      }
      if (wntvo) {
        base_default72("apply-P", M5, N, M5, A, sa1, sa2, offsetA, WORK, 1, itaup, WORK, 1, iwork);
      }
      irwork = ie + M5;
      if (wntuas || wntuo) {
        nru = M5;
      }
      if (wntun) {
        nru = 0;
      }
      if (wntvas || wntvo) {
        ncvt = N;
      }
      if (wntvn) {
        ncvt = 0;
      }
      if (!wntuo && !wntvo) {
        info = base_default64("lower", M5, ncvt, nru, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
      } else if (!wntuo && wntvo) {
        info = base_default64("lower", M5, ncvt, nru, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, A, sa1, sa2, offsetA, U, su1, su2, offsetU, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
      } else {
        info = base_default64("lower", M5, ncvt, nru, 0, s, strideS, offsetS, RWORK, strideRWork, offsetRWork + ie * strideRWork, VT, svt1, svt2, offsetVT, A, sa1, sa2, offsetA, CDUM, 1, 1, 0, RWORK, strideRWork, offsetRWork + irwork * strideRWork);
      }
    }
  }
  if (iscl === 1) {
    if (anrm > bignum) {
      base_default49("general", 0, 0, bignum, anrm, minmn, 1, s, strideS, minmn * strideS, offsetS);
    }
    if (info !== 0 && anrm > bignum) {
      base_default49("general", 0, 0, bignum, anrm, minmn - 1, 1, RWORK, strideRWork, minmn * strideRWork, offsetRWork + ie * strideRWork);
    }
    if (anrm < smlnum) {
      base_default49("general", 0, 0, smlnum, anrm, minmn, 1, s, strideS, minmn * strideS, offsetS);
    }
    if (info !== 0 && anrm < smlnum) {
      base_default49("general", 0, 0, smlnum, anrm, minmn - 1, 1, RWORK, strideRWork, minmn * strideRWork, offsetRWork + ie * strideRWork);
    }
  }
  return info;
}
var base_default76 = zgesvd;

// ../../../../../blahpack/lib/lapack/zgesvd/lib/strided.js
function zgesvd2(jobu, jobvt, M5, N, A, strideA1, strideA2, offsetA, s, strideS, offsetS, U, strideU1, strideU2, offsetU, VT, strideVT1, strideVT2, offsetVT, WORK, strideWork, offsetWork, RWORK, strideRWork, offsetRWork) {
  if (jobu !== "all-columns" && jobu !== "none" && jobu !== "overwrite" && jobu !== "economy") {
    throw new TypeError(format('invalid argument. First argument must be one of the following: "all-columns", "none", "overwrite", "economy". Value: `%s`.', jobu));
  }
  if (!(jobvt === "all-rows" || jobvt === "economy" || jobvt === "overwrite" || jobvt === "none") || jobvt === "overwrite" && jobu === "overwrite") {
    throw new TypeError(format('invalid argument. Second argument is invalid (rejected when `!( ( ( jobvt === "all-rows" || jobvt === "economy" ) || jobvt === "overwrite" ) || jobvt === "none" ) || ( jobvt === "overwrite" && jobu === "overwrite" )`). Value: `%s`.', jobvt));
  }
  if (M5 < 0) {
    throw new RangeError(format("invalid argument. Third argument must be a nonnegative integer. Value: `%d`.", M5));
  }
  if (N < 0) {
    throw new RangeError(format("invalid argument. Fourth argument must be a nonnegative integer. Value: `%d`.", N));
  }
  if (strideWork !== 1) {
    throw new RangeError(format("invalid argument. `strideWork` must be 1 (only contiguous workspace is supported). Value: `%d`.", strideWork));
  }
  if (strideRWork !== 1) {
    throw new RangeError(format("invalid argument. `strideRWork` must be 1 (only contiguous workspace is supported). Value: `%d`.", strideRWork));
  }
  if (M5 === 0 || N === 0) {
    return 0;
  }
  const minWork = computeMinWorkSize(jobu, jobvt, M5, N);
  if (!WORK || WORK.length - offsetWork < minWork) {
    throw new RangeError(format("invalid argument. WORK array must have at least %d elements from offset %d. Provided length: %d.", minWork, offsetWork, WORK ? WORK.length : 0));
  }
  const minRWork = Math.max(1, 5 * Math.min(M5, N));
  if (!RWORK || RWORK.length - offsetRWork < minRWork) {
    throw new RangeError(format("invalid argument. RWORK array must have at least %d elements from offset %d. Provided length: %d.", minRWork, offsetRWork, RWORK ? RWORK.length : 0));
  }
  return base_default76(jobu, jobvt, M5, N, A, strideA1, strideA2, offsetA, s, strideS, offsetS, U, strideU1, strideU2, offsetU, VT, strideVT1, strideVT2, offsetVT, WORK, strideWork, offsetWork, RWORK, strideRWork, offsetRWork);
}
var strided_default2 = zgesvd2;

// ../../../../../blahpack/lib/lapack/zlartg/lib/strided.js
function zlartg2(f, offsetF, g, offsetG, c, offsetC, s, offsetS, r, offsetR) {
  return base_default36(f, offsetF, g, offsetG, c, offsetC, s, offsetS, r, offsetR);
}
var strided_default3 = zlartg2;

// ../../../../../blahpack/lib/lapack/zrot/lib/strided.js
function zrot2(N, x, strideX, offsetX, y, strideY, offsetY, c, s) {
  if (N < 0) {
    throw new RangeError(format("invalid argument. First argument must be a nonnegative integer. Value: `%d`.", N));
  }
  if (N === 0) {
    return y;
  }
  return base_default38(N, x, strideX, offsetX, y, strideY, offsetY, c, new Float64Array([real(s), imag(s)]));
}
var strided_default4 = zrot2;

// ../../../../../blahpack/lib/blas/zgemv/lib/strided.js
function zgemv2(trans, M5, N, alpha, A, strideA1, strideA2, offsetA, x, strideX, offsetX, beta, y, strideY, offsetY) {
  if (!isTransposeOperation(trans)) {
    throw new TypeError(format("invalid argument. First argument must be a valid transpose operation. Value: `%s`.", trans));
  }
  if (M5 < 0) {
    throw new RangeError(format("invalid argument. Second argument must be a nonnegative integer. Value: `%d`.", M5));
  }
  if (N < 0) {
    throw new RangeError(format("invalid argument. Third argument must be a nonnegative integer. Value: `%d`.", N));
  }
  if (strideX === 0) {
    throw new RangeError(format("invalid argument. Tenth argument must be non-zero. Value: `%d`.", strideX));
  }
  if (strideY === 0) {
    throw new RangeError(format("invalid argument. Fourteenth argument must be non-zero. Value: `%d`.", strideY));
  }
  if (M5 === 0 || N === 0) {
    return y;
  }
  if (strideA1 === 0) {
    throw new RangeError(format("invalid argument. Sixth argument must be non-zero. Value: `%d`.", strideA1));
  }
  if (strideA2 === 0) {
    throw new RangeError(format("invalid argument. Seventh argument must be non-zero. Value: `%d`.", strideA2));
  }
  return base_default18(trans, M5, N, alpha, A, strideA1, strideA2, offsetA, x, strideX, offsetX, beta, y, strideY, offsetY);
}
var strided_default5 = zgemv2;

// ../../../../../blahpack/lib/blas/zaxpy/lib/strided.js
function zaxpy2(N, alpha, x, strideX, offsetX, y, strideY, offsetY) {
  if (N < 0) {
    throw new RangeError(format("invalid argument. First argument must be a nonnegative integer. Value: `%d`.", N));
  }
  if (N === 0) {
    return y;
  }
  return base_default20(N, alpha, x, strideX, offsetX, y, strideY, offsetY);
}
var strided_default6 = zaxpy2;

// ../../../../../blahpack/lib/blas/zcopy/lib/strided.js
function zcopy2(N, x, strideX, offsetX, y, strideY, offsetY) {
  if (N < 0) {
    throw new RangeError(format("invalid argument. First argument must be a nonnegative integer. Value: `%d`.", N));
  }
  if (N === 0) {
    return y;
  }
  return base_default25(N, x, strideX, offsetX, y, strideY, offsetY);
}
var strided_default7 = zcopy2;

// ../../../../../blahpack/lib/blas/zdscal/lib/strided.js
function zdscal2(N, alpha, x, strideX, offsetX) {
  if (N < 0) {
    throw new RangeError(format("invalid argument. First argument must be a nonnegative integer. Value: `%d`.", N));
  }
  if (N === 0) {
    return x;
  }
  return base_default9(N, alpha, x, strideX, offsetX);
}
var strided_default8 = zdscal2;

// ../../../../../blahpack/lib/blas/dznrm2/lib/strided.js
function dznrm22(N, x, strideX, offsetX) {
  if (N < 0) {
    throw new RangeError(format("invalid argument. First argument must be a nonnegative integer. Value: `%d`.", N));
  }
  if (N === 0) {
    return 0;
  }
  return base_default12(N, x, strideX, offsetX);
}
var strided_default9 = dznrm22;

// ../../../../../blahpack/examples/aaa-pure.js
var timings = {
  svd: 0,
  cauchy: 0,
  aMatrix: 0,
  ratEval: 0,
  prz: 0,
  total: 0,
  iters: 0,
  reset() {
    this.svd = 0;
    this.cauchy = 0;
    this.aMatrix = 0;
    this.ratEval = 0;
    this.prz = 0;
    this.total = 0;
    this.iters = 0;
  }
};
var ONE13 = new import_lib28.default(1, 0);
var NEG_ONE2 = new import_lib28.default(-1, 0);
var ZERO11 = new import_lib28.default(0, 0);
function projectOut(Q2, M5, n, a, x, offsetX) {
  strided_default5("conjugate-transpose", M5, n, ONE13, Q2, 1, M5, 0, a, 1, 0, ZERO11, x, 1, offsetX);
  strided_default5("no-transpose", M5, n, NEG_ONE2, Q2, 1, M5, 0, x, 1, offsetX, ONE13, a, 1, 0);
}
function qrAppendColumn(Q2, R, M5, ldr, n, a, s) {
  const rn = n * ldr;
  if (n > 0) {
    projectOut(Q2, M5, n, a, R, rn);
    projectOut(Q2, M5, n, a, s, 0);
    strided_default6(n, ONE13, s, 1, 0, R, 1, rn);
  }
  const rho = strided_default9(M5, a, 1, 0);
  if (!(rho > 0) || !Number.isFinite(rho)) return false;
  strided_default8(M5, 1 / rho, a, 1, 0);
  strided_default7(M5, a, 1, 0, Q2, 1, n * M5);
  const Rv = (0, import_lib27.default)(R, 0);
  Rv[2 * (rn + n)] = rho;
  Rv[2 * (rn + n) + 1] = 0;
  return true;
}
var ROT = new import_lib26.default(3);
var ROTv = (0, import_lib27.default)(ROT, 0);
var ROTC = new Float64Array(1);
function qrDeleteRow(Q2, R, M5, ldr, n, j, u, p, w) {
  const uv = (0, import_lib27.default)(u, 0);
  uv.fill(0);
  uv[2 * j] = 1;
  projectOut(Q2, M5, n, u, p, 0);
  projectOut(Q2, M5, n, u, w, 0);
  strided_default6(n, ONE13, w, 1, 0, p, 1, 0);
  const rho = strided_default9(M5, u, 1, 0);
  if (!(rho > 1e-8)) return false;
  strided_default8(M5, 1 / rho, u, 1, 0);
  (0, import_lib27.default)(w, 0).fill(0, 0, 2 * n);
  const Qv = (0, import_lib27.default)(Q2, 0);
  ROTv[0] = rho;
  ROTv[1] = 0;
  for (let k = n - 1; k >= 0; k--) {
    strided_default3(ROT, 0, p, k, ROTC, 0, ROT, 1, ROT, 2);
    const c = ROTC[0], sr = ROTv[2], si = ROTv[3];
    strided_default4(n - k, w, 1, k, R, ldr, k + k * ldr, c, new import_lib28.default(sr, si));
    strided_default4(M5, u, 1, 0, Q2, 1, k * M5, c, new import_lib28.default(sr, -si));
    Qv[2 * (j + k * M5)] = 0;
    Qv[2 * (j + k * M5) + 1] = 0;
    ROTv[0] = ROTv[4];
    ROTv[1] = ROTv[5];
  }
  return true;
}
function aaa(Z, F, tol = 1e-13, mmax = 100) {
  const t_total = performance.now();
  const M5 = Z.length;
  if (M5 !== F.length) throw new Error("Z and F must have the same length");
  if (mmax > M5) mmax = M5;
  const Zr = new Float64Array(2 * M5);
  const Fr = new Float64Array(2 * M5);
  for (let i = 0; i < M5; i++) {
    Zr[2 * i] = Z[i][0];
    Zr[2 * i + 1] = Z[i][1];
    Fr[2 * i] = F[i][0];
    Fr[2 * i + 1] = F[i][1];
  }
  const zr = new Float64Array(2 * mmax);
  const fr = new Float64Array(2 * mmax);
  const wr = new Float64Array(2 * mmax);
  const errvec = [];
  const Cr = new Float64Array(2 * M5 * mmax);
  const J = new Int32Array(M5);
  for (let i = 0; i < M5; i++) J[i] = i;
  let nJ = M5;
  const removed = new Int32Array(M5);
  const Rr = new Float64Array(2 * M5);
  let meanR = 0, meanI = 0;
  for (let i = 0; i < M5; i++) {
    meanR += Fr[2 * i];
    meanI += Fr[2 * i + 1];
  }
  meanR /= M5;
  meanI /= M5;
  for (let i = 0; i < M5; i++) {
    Rr[2 * i] = meanR;
    Rr[2 * i + 1] = meanI;
  }
  let Fnorm = 0;
  for (let i = 0; i < M5; i++) {
    const a = Math.hypot(Fr[2 * i], Fr[2 * i + 1]);
    if (a > Fnorm) Fnorm = a;
  }
  const maxN = mmax;
  const maxM_svd = M5;
  const Adata = new import_lib26.default(maxM_svd * maxN);
  const Av = (0, import_lib27.default)(Adata, 0);
  const sData = new Float64Array(maxN);
  const UData = new import_lib26.default(1);
  const VTData = new import_lib26.default(maxN * maxN);
  const VTv = (0, import_lib27.default)(VTData, 0);
  const minMN = Math.min(maxM_svd, maxN);
  const maxMN = Math.max(maxM_svd, maxN);
  const lworkMax = Math.max(1, 3 * minMN + maxMN + minMN * maxMN);
  const WORK = new import_lib26.default(lworkMax);
  const RWORK = new Float64Array(5 * maxN);
  const Qq = new import_lib26.default(M5 * mmax);
  const Rq = new import_lib26.default(mmax * mmax);
  const Rqv = (0, import_lib27.default)(Rq, 0);
  const colScratch = new import_lib26.default(M5);
  const colv = (0, import_lib27.default)(colScratch, 0);
  const rowScratch = new import_lib26.default(mmax);
  const rowScratch2 = new import_lib26.default(mmax);
  let useQR = true;
  let converged = false;
  let m = 0;
  for (let iter = 0; iter < mmax; iter++) {
    timings.iters++;
    if (nJ === 0) break;
    let maxVal = -1, j = J[0];
    for (let ii = 0; ii < nJ; ii++) {
      const i = J[ii];
      const dr = Fr[2 * i] - Rr[2 * i], di = Fr[2 * i + 1] - Rr[2 * i + 1];
      const a = dr * dr + di * di;
      if (a > maxVal) {
        maxVal = a;
        j = i;
      }
    }
    zr[2 * m] = Zr[2 * j];
    zr[2 * m + 1] = Zr[2 * j + 1];
    fr[2 * m] = Fr[2 * j];
    fr[2 * m + 1] = Fr[2 * j + 1];
    m++;
    const zjr = Zr[2 * j], zji = Zr[2 * j + 1];
    let nRemoved = 0, nKept = 0;
    for (let ii = 0; ii < nJ; ii++) {
      const i = J[ii];
      if (Zr[2 * i] === zjr && Zr[2 * i + 1] === zji) {
        Rr[2 * i] = Fr[2 * j];
        Rr[2 * i + 1] = Fr[2 * j + 1];
        removed[nRemoved++] = i;
      } else {
        J[nKept++] = i;
      }
    }
    nJ = nKept;
    let t0 = performance.now();
    for (let i = 0; i < M5; i++) {
      const dr = Zr[2 * i] - zjr, di = Zr[2 * i + 1] - zji;
      const d = dr * dr + di * di;
      const base = 2 * (i + iter * M5);
      if (d === 0) {
        Cr[base] = 0;
        Cr[base + 1] = 0;
      } else {
        Cr[base] = dr / d;
        Cr[base + 1] = -di / d;
      }
    }
    timings.cauchy += performance.now() - t0;
    t0 = performance.now();
    if (useQR) {
      const n = m - 1;
      useQR = nJ >= m;
      for (let k = 0; useQR && n > 0 && k < nRemoved; k++) {
        useQR = qrDeleteRow(Qq, Rq, M5, mmax, n, removed[k], colScratch, rowScratch, rowScratch2);
      }
      if (useQR) {
        const fkr = fr[2 * n], fki = fr[2 * n + 1];
        colv.fill(0);
        for (let ii = 0; ii < nJ; ii++) {
          const ci = J[ii];
          const cBase = 2 * (ci + n * M5);
          const cr = Cr[cBase], cim = Cr[cBase + 1];
          const dr = Fr[2 * ci] - fkr, di = Fr[2 * ci + 1] - fki;
          colv[2 * ci] = cr * dr - cim * di;
          colv[2 * ci + 1] = cr * di + cim * dr;
        }
        useQR = qrAppendColumn(Qq, Rq, M5, mmax, n, colScratch, rowScratch);
      }
    }
    let svdRows = m;
    if (nJ === 0) {
      svdRows = 0;
    } else if (useQR) {
      for (let k = 0; k < m; k++) {
        const src = 2 * k * mmax, dst = 2 * k * m;
        for (let i = 0; i < 2 * (k + 1); i++) Av[dst + i] = Rqv[src + i];
        for (let i = 2 * (k + 1); i < 2 * m; i++) Av[dst + i] = 0;
      }
    } else {
      svdRows = nJ;
      for (let k = 0; k < m; k++) {
        const fkr = fr[2 * k], fki = fr[2 * k + 1];
        for (let ii = 0; ii < nJ; ii++) {
          const ci = J[ii];
          const cBase = 2 * (ci + k * M5);
          const cr = Cr[cBase], cim = Cr[cBase + 1];
          const dr = Fr[2 * ci] - fkr, di = Fr[2 * ci + 1] - fki;
          const idx = 2 * (ii + k * nJ);
          Av[idx] = cr * dr - cim * di;
          Av[idx + 1] = cr * di + cim * dr;
        }
      }
    }
    timings.aMatrix += performance.now() - t0;
    for (let i = 0; i < 2 * m * m; i++) VTv[i] = 0;
    t0 = performance.now();
    const info = nJ === 0 ? 0 : strided_default2(
      "none",
      "all-rows",
      svdRows,
      m,
      Adata,
      1,
      svdRows,
      0,
      sData,
      1,
      0,
      UData,
      1,
      1,
      0,
      VTData,
      1,
      m,
      0,
      WORK,
      1,
      0,
      RWORK,
      1,
      0
    );
    timings.svd += performance.now() - t0;
    if (info !== 0) console.warn("zgesvd info =", info);
    const lastRow = m - 1;
    for (let jj = 0; jj < m; jj++) {
      const idx = 2 * (lastRow + jj * m);
      wr[2 * jj] = VTv[idx];
      wr[2 * jj + 1] = -VTv[idx + 1];
    }
    if (nJ === 0) {
      for (let jj = 0; jj < m; jj++) {
        wr[2 * jj] = 1 / Math.sqrt(m);
        wr[2 * jj + 1] = 0;
      }
    }
    t0 = performance.now();
    for (let ii = 0; ii < nJ; ii++) {
      const ci = J[ii];
      let nr = 0, ni = 0, dr = 0, di = 0;
      for (let k = 0; k < m; k++) {
        const cBase = 2 * (ci + k * M5);
        const cr = Cr[cBase], cim = Cr[cBase + 1];
        const wkr = wr[2 * k], wki = wr[2 * k + 1];
        const fkr = fr[2 * k], fki = fr[2 * k + 1];
        const wfr = wkr * fkr - wki * fki;
        const wfi = wkr * fki + wki * fkr;
        nr += cr * wfr - cim * wfi;
        ni += cr * wfi + cim * wfr;
        dr += cr * wkr - cim * wki;
        di += cr * wki + cim * wkr;
      }
      const d = dr * dr + di * di;
      Rr[2 * ci] = (nr * dr + ni * di) / d;
      Rr[2 * ci + 1] = (ni * dr - nr * di) / d;
    }
    timings.ratEval += performance.now() - t0;
    let err = 0;
    for (let i = 0; i < M5; i++) {
      const a = Math.hypot(Fr[2 * i] - Rr[2 * i], Fr[2 * i + 1] - Rr[2 * i + 1]);
      if (a > err) err = a;
    }
    errvec.push(err);
    if (err <= tol * Fnorm) {
      converged = true;
      break;
    }
  }
  const zOut = new Array(m);
  const fOut = new Array(m);
  const wOut = new Array(m);
  for (let i = 0; i < m; i++) {
    zOut[i] = [zr[2 * i], zr[2 * i + 1]];
    fOut[i] = [fr[2 * i], fr[2 * i + 1]];
    wOut[i] = [wr[2 * i], wr[2 * i + 1]];
  }
  const t_prz = performance.now();
  const { pol, res, zer } = prz(zOut, fOut, wOut);
  timings.prz += performance.now() - t_prz;
  timings.total += performance.now() - t_total;
  return {
    converged,
    z: zOut,
    f: fOut,
    w: wOut,
    errvec,
    pol,
    res,
    zer,
    eval: (zv) => feval([zv], zOut, fOut, wOut)[0],
    delete: () => {
    }
  };
}

// ../../../../../blahpack/lib/blas/dnrm2/lib/base.js
var TSML3 = 14916681462400413e-170;
var TBIG3 = 1997919072202235e131;
var SSML3 = 44989137945431964e145;
var SBIG3 = 11113793747425387e-178;
var SSQ_SML2 = 1e-140;
var SSQ_BIG2 = 1e140;
function dnrm2(N, x, strideX, offsetX) {
  let notbig, sumsq, abig, amed, asml, ymin, ymax, scl, ax, ix, s0, s1, s2;
  let s3, v0, v1, v2, v3, i;
  if (N <= 0) {
    return 0;
  }
  s0 = 0;
  s1 = 0;
  s2 = 0;
  s3 = 0;
  ix = offsetX;
  const m = N - N % 4;
  if (strideX === 1) {
    for (i = 0; i < m; i += 4) {
      v0 = x[ix];
      v1 = x[ix + 1];
      v2 = x[ix + 2];
      v3 = x[ix + 3];
      s0 += v0 * v0;
      s1 += v1 * v1;
      s2 += v2 * v2;
      s3 += v3 * v3;
      ix += 4;
    }
  } else {
    for (i = 0; i < m; i += 4) {
      v0 = x[ix];
      v1 = x[ix + strideX];
      v2 = x[ix + 2 * strideX];
      v3 = x[ix + 3 * strideX];
      s0 += v0 * v0;
      s1 += v1 * v1;
      s2 += v2 * v2;
      s3 += v3 * v3;
      ix += 4 * strideX;
    }
  }
  for (; i < N; i++) {
    v0 = x[ix];
    s0 += v0 * v0;
    ix += strideX;
  }
  sumsq = s0 + s1 + (s2 + s3);
  if (sumsq > SSQ_SML2 && sumsq < SSQ_BIG2) {
    return Math.sqrt(sumsq);
  }
  scl = 1;
  sumsq = 0;
  notbig = true;
  asml = 0;
  amed = 0;
  abig = 0;
  ix = offsetX;
  for (i = 0; i < N; i++) {
    ax = Math.abs(x[ix]);
    if (ax > TBIG3) {
      abig += ax * SBIG3 * (ax * SBIG3);
      notbig = false;
    } else if (ax < TSML3) {
      if (notbig) {
        asml += ax * SSML3 * (ax * SSML3);
      }
    } else {
      amed += ax * ax;
    }
    ix += strideX;
  }
  if (abig > 0) {
    if (amed > 0 || amed !== amed) {
      abig += amed * SBIG3 * SBIG3;
    }
    scl = 1 / SBIG3;
    sumsq = abig;
  } else if (asml > 0) {
    if (amed > 0 || amed !== amed) {
      amed = Math.sqrt(amed);
      asml = Math.sqrt(asml) / SSML3;
      if (asml > amed) {
        ymin = amed;
        ymax = asml;
      } else {
        ymin = asml;
        ymax = amed;
      }
      scl = 1;
      sumsq = ymax * ymax * (1 + ymin / ymax * (ymin / ymax));
    } else {
      scl = 1 / SSML3;
      sumsq = asml;
    }
  } else {
    scl = 1;
    sumsq = amed;
  }
  return scl * Math.sqrt(sumsq);
}
var base_default77 = dnrm2;

// ../../../../../blahpack/lib/lapack/dlapy2/lib/base.js
function dlapy2(x, y) {
  if (x !== x) {
    return x;
  }
  if (y !== y) {
    return y;
  }
  const xabs = Math.abs(x);
  const yabs = Math.abs(y);
  const w = Math.max(xabs, yabs);
  const z = Math.min(xabs, yabs);
  if (z === 0 || w > 17976931348623157e292) {
    return w;
  }
  return w * Math.sqrt(1 + z / w * (z / w));
}
var base_default78 = dlapy2;

// ../../../../../blahpack/lib/lapack/dlarfg/lib/base.js
function dlarfg(N, alpha, offsetAlpha, x, strideX, offsetX, tau, offsetTau) {
  let rsafmn, safmin, xnorm, beta, knt, j;
  if (N <= 1) {
    tau[offsetTau] = 0;
    return x;
  }
  xnorm = base_default77(N - 1, x, strideX, offsetX);
  if (xnorm === 0) {
    tau[offsetTau] = 0;
  } else {
    beta = -copysign(base_default78(alpha[offsetAlpha], xnorm), alpha[offsetAlpha]);
    safmin = base_default("safe-minimum") / base_default("epsilon");
    knt = 0;
    if (Math.abs(beta) < safmin) {
      rsafmn = 1 / safmin;
      do {
        knt += 1;
        base_default7(N - 1, rsafmn, x, strideX, offsetX);
        beta *= rsafmn;
        alpha[offsetAlpha] *= rsafmn;
      } while (Math.abs(beta) < safmin && knt < 20);
      xnorm = base_default77(N - 1, x, strideX, offsetX);
      beta = -copysign(base_default78(alpha[offsetAlpha], xnorm), alpha[offsetAlpha]);
    }
    tau[offsetTau] = (beta - alpha[offsetAlpha]) / beta;
    base_default7(N - 1, 1 / (alpha[offsetAlpha] - beta), x, strideX, offsetX);
    for (j = 0; j < knt; j++) {
      beta *= safmin;
    }
    alpha[offsetAlpha] = beta;
  }
  return x;
}
var base_default79 = dlarfg;

// ../../../../../blahpack/lib/blas/dgemv/lib/base.js
var NS2 = 4096;
var STRIP2 = new Float64Array(NS2);
var STRIP_MIN = 4096;
function dgemv(trans, M5, N, alpha, A, strideA1, strideA2, offsetA, x, strideX, offsetX, beta, y, strideY, offsetY) {
  let leny, lenx, sb1, sb2, s0, s1, s2, s3, t0, t1, t2, t3, xv, m4, a0, a1;
  let a2, a3, ix, iy, jx, jy, ic, nc, i, j, k;
  const noTrans = trans === "no-transpose";
  if (M5 === 0 || N === 0 || alpha === 0 && beta === 1) {
    return y;
  }
  if (noTrans) {
    leny = M5;
    lenx = N;
    sb1 = strideA1;
    sb2 = strideA2;
  } else {
    leny = N;
    lenx = M5;
    sb1 = strideA2;
    sb2 = strideA1;
  }
  if (beta !== 1) {
    iy = offsetY;
    if (beta === 0) {
      for (i = 0; i < leny; i++) {
        y[iy] = 0;
        iy += strideY;
      }
    } else {
      for (i = 0; i < leny; i++) {
        y[iy] *= beta;
        iy += strideY;
      }
    }
  }
  if (alpha === 0) {
    return y;
  }
  if (noTrans && Math.abs(sb2) <= Math.abs(sb1)) {
    m4 = leny - leny % 4;
    iy = offsetY;
    for (i = 0; i < m4; i += 4) {
      s0 = y[iy];
      s1 = y[iy + strideY];
      s2 = y[iy + 2 * strideY];
      s3 = y[iy + 3 * strideY];
      a0 = offsetA + i * sb1;
      a1 = a0 + sb1;
      a2 = a1 + sb1;
      a3 = a2 + sb1;
      ix = offsetX;
      for (j = 0; j < lenx; j++) {
        xv = alpha * x[ix];
        s0 += xv * A[a0];
        s1 += xv * A[a1];
        s2 += xv * A[a2];
        s3 += xv * A[a3];
        a0 += sb2;
        a1 += sb2;
        a2 += sb2;
        a3 += sb2;
        ix += strideX;
      }
      y[iy] = s0;
      y[iy + strideY] = s1;
      y[iy + 2 * strideY] = s2;
      y[iy + 3 * strideY] = s3;
      iy += 4 * strideY;
    }
    for (; i < leny; i++) {
      s0 = y[iy];
      a0 = offsetA + i * sb1;
      ix = offsetX;
      for (j = 0; j < lenx; j++) {
        s0 += alpha * x[ix] * A[a0];
        a0 += sb2;
        ix += strideX;
      }
      y[iy] = s0;
      iy += strideY;
    }
  } else if (!noTrans && (Math.abs(sb2) <= Math.abs(sb1) || lenx * leny < STRIP_MIN)) {
    m4 = leny - leny % 4;
    iy = offsetY;
    for (i = 0; i < m4; i += 4) {
      s0 = 0;
      s1 = 0;
      s2 = 0;
      s3 = 0;
      a0 = offsetA + i * sb1;
      a1 = a0 + sb1;
      a2 = a1 + sb1;
      a3 = a2 + sb1;
      ix = offsetX;
      for (j = 0; j < lenx; j++) {
        xv = x[ix];
        s0 += A[a0] * xv;
        s1 += A[a1] * xv;
        s2 += A[a2] * xv;
        s3 += A[a3] * xv;
        a0 += sb2;
        a1 += sb2;
        a2 += sb2;
        a3 += sb2;
        ix += strideX;
      }
      y[iy] += alpha * s0;
      y[iy + strideY] += alpha * s1;
      y[iy + 2 * strideY] += alpha * s2;
      y[iy + 3 * strideY] += alpha * s3;
      iy += 4 * strideY;
    }
    for (; i < leny; i++) {
      s0 = 0;
      a0 = offsetA + i * sb1;
      ix = offsetX;
      for (j = 0; j < lenx; j++) {
        s0 += A[a0] * x[ix];
        a0 += sb2;
        ix += strideX;
      }
      y[iy] += alpha * s0;
      iy += strideY;
    }
  } else if (noTrans) {
    m4 = lenx - lenx % 4;
    jx = offsetX;
    for (j = 0; j < m4; j += 4) {
      t0 = alpha * x[jx];
      t1 = alpha * x[jx + strideX];
      t2 = alpha * x[jx + 2 * strideX];
      t3 = alpha * x[jx + 3 * strideX];
      a0 = offsetA + j * sb2;
      a1 = a0 + sb2;
      a2 = a1 + sb2;
      a3 = a2 + sb2;
      jy = offsetY;
      for (i = 0; i < leny; i++) {
        y[jy] = y[jy] + t0 * A[a0] + t1 * A[a1] + t2 * A[a2] + t3 * A[a3];
        a0 += sb1;
        a1 += sb1;
        a2 += sb1;
        a3 += sb1;
        jy += strideY;
      }
      jx += 4 * strideX;
    }
    for (; j < lenx; j++) {
      t0 = alpha * x[jx];
      a0 = offsetA + j * sb2;
      jy = offsetY;
      for (i = 0; i < leny; i++) {
        y[jy] += t0 * A[a0];
        a0 += sb1;
        jy += strideY;
      }
      jx += strideX;
    }
  } else {
    m4 = lenx - lenx % 4;
    for (ic = 0; ic < leny; ic += NS2) {
      nc = leny - ic < NS2 ? leny - ic : NS2;
      for (k = 0; k < nc; k++) {
        STRIP2[k] = 0;
      }
      jx = offsetX;
      for (j = 0; j < m4; j += 4) {
        t0 = x[jx];
        t1 = x[jx + strideX];
        t2 = x[jx + 2 * strideX];
        t3 = x[jx + 3 * strideX];
        a0 = offsetA + ic * sb1 + j * sb2;
        a1 = a0 + sb2;
        a2 = a1 + sb2;
        a3 = a2 + sb2;
        for (k = 0; k < nc; k++) {
          STRIP2[k] = STRIP2[k] + A[a0] * t0 + A[a1] * t1 + A[a2] * t2 + A[a3] * t3;
          a0 += sb1;
          a1 += sb1;
          a2 += sb1;
          a3 += sb1;
        }
        jx += 4 * strideX;
      }
      for (; j < lenx; j++) {
        t0 = x[jx];
        a0 = offsetA + ic * sb1 + j * sb2;
        for (k = 0; k < nc; k++) {
          STRIP2[k] += A[a0] * t0;
          a0 += sb1;
        }
        jx += strideX;
      }
      iy = offsetY + ic * strideY;
      for (k = 0; k < nc; k++) {
        y[iy] += alpha * STRIP2[k];
        iy += strideY;
      }
    }
  }
  return y;
}
var base_default80 = dgemv;

// ../../../../../blahpack/lib/blas/dger/lib/base.js
function dger(M5, N, alpha, x, strideX, offsetX, y, strideY, offsetY, A, strideA1, strideA2, offsetA) {
  let yv, x0, x1, x2, x3, t0, t1, t2, t3, a0, a1, a2, a3, m4, n4, ix, jy, jj;
  let aj, i, j, k;
  if (M5 === 0 || N === 0 || alpha === 0) {
    return A;
  }
  if (Math.abs(strideA1) <= Math.abs(strideA2)) {
    n4 = N - N % 4;
    jy = offsetY;
    for (j = 0; j < n4; j += 4) {
      t0 = y[jy];
      t1 = y[jy + strideY];
      t2 = y[jy + 2 * strideY];
      t3 = y[jy + 3 * strideY];
      if (t0 !== 0 && t1 !== 0 && t2 !== 0 && t3 !== 0) {
        t0 *= alpha;
        t1 *= alpha;
        t2 *= alpha;
        t3 *= alpha;
        a0 = offsetA + j * strideA2;
        a1 = a0 + strideA2;
        a2 = a1 + strideA2;
        a3 = a2 + strideA2;
        ix = offsetX;
        for (i = 0; i < M5; i++) {
          x0 = x[ix];
          A[a0] += x0 * t0;
          A[a1] += x0 * t1;
          A[a2] += x0 * t2;
          A[a3] += x0 * t3;
          a0 += strideA1;
          a1 += strideA1;
          a2 += strideA1;
          a3 += strideA1;
          ix += strideX;
        }
      } else {
        jj = jy;
        aj = offsetA + j * strideA2;
        for (k = 0; k < 4; k++) {
          yv = y[jj];
          if (yv !== 0) {
            t0 = alpha * yv;
            a0 = aj;
            ix = offsetX;
            for (i = 0; i < M5; i++) {
              A[a0] += x[ix] * t0;
              a0 += strideA1;
              ix += strideX;
            }
          }
          jj += strideY;
          aj += strideA2;
        }
      }
      jy += 4 * strideY;
    }
    for (; j < N; j++) {
      yv = y[jy];
      if (yv !== 0) {
        t0 = alpha * yv;
        a0 = offsetA + j * strideA2;
        ix = offsetX;
        for (i = 0; i < M5; i++) {
          A[a0] += x[ix] * t0;
          a0 += strideA1;
          ix += strideX;
        }
      }
      jy += strideY;
    }
  } else {
    m4 = M5 - M5 % 4;
    ix = offsetX;
    for (i = 0; i < m4; i += 4) {
      x0 = x[ix];
      x1 = x[ix + strideX];
      x2 = x[ix + 2 * strideX];
      x3 = x[ix + 3 * strideX];
      a0 = offsetA + i * strideA1;
      a1 = a0 + strideA1;
      a2 = a1 + strideA1;
      a3 = a2 + strideA1;
      jy = offsetY;
      for (j = 0; j < N; j++) {
        yv = y[jy];
        if (yv !== 0) {
          t0 = alpha * yv;
          A[a0] += x0 * t0;
          A[a1] += x1 * t0;
          A[a2] += x2 * t0;
          A[a3] += x3 * t0;
        }
        a0 += strideA2;
        a1 += strideA2;
        a2 += strideA2;
        a3 += strideA2;
        jy += strideY;
      }
      ix += 4 * strideX;
    }
    for (; i < M5; i++) {
      x0 = x[ix];
      a0 = offsetA + i * strideA1;
      jy = offsetY;
      for (j = 0; j < N; j++) {
        yv = y[jy];
        if (yv !== 0) {
          A[a0] += x0 * (alpha * yv);
        }
        a0 += strideA2;
        jy += strideY;
      }
      ix += strideX;
    }
  }
  return A;
}
var base_default81 = dger;

// ../../../../../blahpack/lib/lapack/iladlr/lib/base.js
function iladlr(M5, N, A, strideA1, strideA2, offsetA) {
  let result, i, j;
  if (M5 === 0 || N === 0) {
    return -1;
  }
  if (A[offsetA + (M5 - 1) * strideA1] !== 0 || A[offsetA + (M5 - 1) * strideA1 + (N - 1) * strideA2] !== 0) {
    return M5 - 1;
  }
  result = -1;
  for (j = 0; j < N; j++) {
    i = M5 - 1;
    while (i >= 0 && A[offsetA + i * strideA1 + j * strideA2] === 0) {
      i -= 1;
    }
    if (i > result) {
      result = i;
    }
  }
  return result;
}
var base_default82 = iladlr;

// ../../../../../blahpack/lib/lapack/iladlc/lib/base.js
function iladlc(M5, N, A, strideA1, strideA2, offsetA) {
  let i, j;
  if (N === 0) {
    return -1;
  }
  if (A[offsetA + (N - 1) * strideA2] !== 0 || A[offsetA + (M5 - 1) * strideA1 + (N - 1) * strideA2] !== 0) {
    return N - 1;
  }
  for (j = N - 1; j >= 0; j--) {
    for (i = 0; i < M5; i++) {
      if (A[offsetA + i * strideA1 + j * strideA2] !== 0) {
        return j;
      }
    }
  }
  return -1;
}
var base_default83 = iladlc;

// ../../../../../blahpack/lib/lapack/dlarf1f/lib/base.js
function dlarf1f(side, M5, N, v, strideV, offsetV, tau, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork) {
  let lastv, lastc, ix;
  if (M5 === 0 || N === 0) {
    return C;
  }
  const applyLeft = side === "left";
  lastv = 1;
  lastc = 0;
  if (tau !== 0) {
    if (applyLeft) {
      lastv = M5;
    } else {
      lastv = N;
    }
    ix = offsetV + (lastv - 1) * strideV;
    while (lastv > 1 && v[ix] === 0) {
      lastv -= 1;
      ix -= strideV;
    }
    if (applyLeft) {
      lastc = base_default83(lastv, N, C, strideC1, strideC2, offsetC) + 1;
    } else {
      lastc = base_default82(M5, lastv, C, strideC1, strideC2, offsetC) + 1;
    }
  }
  if (lastc === 0) {
    return C;
  }
  if (applyLeft) {
    if (lastv === 1) {
      base_default7(lastc, 1 - tau, C, strideC2, offsetC);
    } else {
      base_default80("transpose", lastv - 1, lastc, 1, C, strideC1, strideC2, offsetC + strideC1, v, strideV, offsetV + strideV, 0, WORK, strideWork, offsetWork);
      base_default6(lastc, 1, C, strideC2, offsetC, WORK, strideWork, offsetWork);
      base_default6(lastc, -tau, WORK, strideWork, offsetWork, C, strideC2, offsetC);
      base_default81(lastv - 1, lastc, -tau, v, strideV, offsetV + strideV, WORK, strideWork, offsetWork, C, strideC1, strideC2, offsetC + strideC1);
    }
  } else if (lastv === 1) {
    base_default7(lastc, 1 - tau, C, strideC1, offsetC);
  } else {
    base_default80("no-transpose", lastc, lastv - 1, 1, C, strideC1, strideC2, offsetC + strideC2, v, strideV, offsetV + strideV, 0, WORK, strideWork, offsetWork);
    base_default6(lastc, 1, C, strideC1, offsetC, WORK, strideWork, offsetWork);
    base_default6(lastc, -tau, WORK, strideWork, offsetWork, C, strideC1, offsetC);
    base_default81(lastc, lastv - 1, -tau, WORK, strideWork, offsetWork, v, strideV, offsetV + strideV, C, strideC1, strideC2, offsetC + strideC2);
  }
  return C;
}
var base_default84 = dlarf1f;

// ../../../../../blahpack/lib/lapack/dgeqr2/lib/base.js
function dgeqr2(M5, N, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork) {
  let aii, i;
  const K = Math.min(M5, N);
  for (i = 0; i < K; i++) {
    aii = offsetA + i * strideA1 + i * strideA2;
    base_default79(M5 - i, A, aii, A, strideA1, offsetA + Math.min(i + 1, M5 - 1) * strideA1 + i * strideA2, TAU, offsetTAU + i * strideTAU);
    if (i < N - 1) {
      base_default84("left", M5 - i, N - i - 1, A, strideA1, aii, TAU[offsetTAU + i * strideTAU], A, strideA1, strideA2, offsetA + i * strideA1 + (i + 1) * strideA2, WORK, strideWork, offsetWork);
    }
  }
  return 0;
}
var base_default85 = dgeqr2;

// ../../../../../blahpack/lib/blas/dgemm/lib/base.js
var MC = 128;
var NC = 64;
var KC2 = 256;
var SMALLM = 16;
var PB2 = new Float64Array(4 * KC2);
var PS = new Float64Array(MC * NC);
function axpyForm2(M5, N, K, alpha, A, ar, ak, offsetA, B, bk, bn, offsetB, beta, C, strideC1, strideC2, offsetC) {
  let c00, c01, c02, c03, c10, c11, c12, c13, c20, c21, c22, c23, c30, c31;
  let c32, c33, a0, a1, a2, a3, b0, b1, b2, b3, pa0, pa1, pa2, pa3, pb0, pb1;
  let pb2, pb3, pc, pak, pbk, jc, kc, ic, j, i, l, jcEnd, kcEnd, icEnd, kcLen;
  let nb, mb, jj, ii, pa, pb, temp, q0, q1, q2, q3, first;
  const s1 = strideC1;
  const s2 = 2 * strideC1;
  const s3 = 3 * strideC1;
  for (jc = 0; jc < N; jc += NC) {
    jcEnd = jc + NC;
    if (jcEnd > N) {
      jcEnd = N;
    }
    nb = jc + (jcEnd - jc - (jcEnd - jc) % 4);
    for (kc = 0; kc < K; kc += KC2) {
      kcEnd = kc + KC2;
      if (kcEnd > K) {
        kcEnd = K;
      }
      kcLen = kcEnd - kc;
      first = kc === 0;
      for (ic = 0; ic < M5; ic += MC) {
        icEnd = ic + MC;
        if (icEnd > M5) {
          icEnd = M5;
        }
        mb = ic + (icEnd - ic - (icEnd - ic) % 4);
        if (mb - ic < SMALLM) {
          for (j = jc; j < nb; j += 4) {
            pb0 = offsetB + j * bn + kc * bk;
            pb1 = pb0 + bn;
            pb2 = pb1 + bn;
            pb3 = pb2 + bn;
            for (i = ic; i < mb; i += 4) {
              pc = offsetC + i * strideC1 + j * strideC2;
              q0 = pc;
              q1 = pc + strideC2;
              q2 = q1 + strideC2;
              q3 = q2 + strideC2;
              if (!first) {
                c00 = C[q0];
                c10 = C[q0 + s1];
                c20 = C[q0 + s2];
                c30 = C[q0 + s3];
                c01 = C[q1];
                c11 = C[q1 + s1];
                c21 = C[q1 + s2];
                c31 = C[q1 + s3];
                c02 = C[q2];
                c12 = C[q2 + s1];
                c22 = C[q2 + s2];
                c32 = C[q2 + s3];
                c03 = C[q3];
                c13 = C[q3 + s1];
                c23 = C[q3 + s2];
                c33 = C[q3 + s3];
              } else if (beta === 0) {
                c00 = 0;
                c10 = 0;
                c20 = 0;
                c30 = 0;
                c01 = 0;
                c11 = 0;
                c21 = 0;
                c31 = 0;
                c02 = 0;
                c12 = 0;
                c22 = 0;
                c32 = 0;
                c03 = 0;
                c13 = 0;
                c23 = 0;
                c33 = 0;
              } else {
                c00 = beta * C[q0];
                c10 = beta * C[q0 + s1];
                c20 = beta * C[q0 + s2];
                c30 = beta * C[q0 + s3];
                c01 = beta * C[q1];
                c11 = beta * C[q1 + s1];
                c21 = beta * C[q1 + s2];
                c31 = beta * C[q1 + s3];
                c02 = beta * C[q2];
                c12 = beta * C[q2 + s1];
                c22 = beta * C[q2 + s2];
                c32 = beta * C[q2 + s3];
                c03 = beta * C[q3];
                c13 = beta * C[q3 + s1];
                c23 = beta * C[q3 + s2];
                c33 = beta * C[q3 + s3];
              }
              pa0 = offsetA + i * ar + kc * ak;
              pa1 = pa0 + ar;
              pa2 = pa1 + ar;
              pa3 = pa2 + ar;
              for (l = 0; l < kcLen; l++) {
                pak = l * ak;
                pbk = l * bk;
                a0 = A[pa0 + pak];
                a1 = A[pa1 + pak];
                a2 = A[pa2 + pak];
                a3 = A[pa3 + pak];
                b0 = alpha * B[pb0 + pbk];
                b1 = alpha * B[pb1 + pbk];
                b2 = alpha * B[pb2 + pbk];
                b3 = alpha * B[pb3 + pbk];
                c00 += b0 * a0;
                c10 += b0 * a1;
                c20 += b0 * a2;
                c30 += b0 * a3;
                c01 += b1 * a0;
                c11 += b1 * a1;
                c21 += b1 * a2;
                c31 += b1 * a3;
                c02 += b2 * a0;
                c12 += b2 * a1;
                c22 += b2 * a2;
                c32 += b2 * a3;
                c03 += b3 * a0;
                c13 += b3 * a1;
                c23 += b3 * a2;
                c33 += b3 * a3;
              }
              C[q0] = c00;
              C[q0 + s1] = c10;
              C[q0 + s2] = c20;
              C[q0 + s3] = c30;
              C[q1] = c01;
              C[q1 + s1] = c11;
              C[q1 + s2] = c21;
              C[q1 + s3] = c31;
              C[q2] = c02;
              C[q2 + s1] = c12;
              C[q2 + s2] = c22;
              C[q2 + s3] = c32;
              C[q3] = c03;
              C[q3 + s1] = c13;
              C[q3 + s2] = c23;
              C[q3 + s3] = c33;
            }
          }
        } else {
          for (j = jc; j < nb; j += 4) {
            pb0 = offsetB + j * bn + kc * bk;
            pb1 = pb0 + bn;
            pb2 = pb1 + bn;
            pb3 = pb2 + bn;
            for (l = 0, pbk = 0; l < kcLen; l++, pbk += bk) {
              PB2[4 * l] = alpha * B[pb0 + pbk];
              PB2[4 * l + 1] = alpha * B[pb1 + pbk];
              PB2[4 * l + 2] = alpha * B[pb2 + pbk];
              PB2[4 * l + 3] = alpha * B[pb3 + pbk];
            }
            for (i = ic; i < mb; i += 4) {
              pc = offsetC + i * strideC1 + j * strideC2;
              q0 = pc;
              q1 = pc + strideC2;
              q2 = q1 + strideC2;
              q3 = q2 + strideC2;
              if (!first) {
                c00 = C[q0];
                c10 = C[q0 + s1];
                c20 = C[q0 + s2];
                c30 = C[q0 + s3];
                c01 = C[q1];
                c11 = C[q1 + s1];
                c21 = C[q1 + s2];
                c31 = C[q1 + s3];
                c02 = C[q2];
                c12 = C[q2 + s1];
                c22 = C[q2 + s2];
                c32 = C[q2 + s3];
                c03 = C[q3];
                c13 = C[q3 + s1];
                c23 = C[q3 + s2];
                c33 = C[q3 + s3];
              } else if (beta === 0) {
                c00 = 0;
                c10 = 0;
                c20 = 0;
                c30 = 0;
                c01 = 0;
                c11 = 0;
                c21 = 0;
                c31 = 0;
                c02 = 0;
                c12 = 0;
                c22 = 0;
                c32 = 0;
                c03 = 0;
                c13 = 0;
                c23 = 0;
                c33 = 0;
              } else {
                c00 = beta * C[q0];
                c10 = beta * C[q0 + s1];
                c20 = beta * C[q0 + s2];
                c30 = beta * C[q0 + s3];
                c01 = beta * C[q1];
                c11 = beta * C[q1 + s1];
                c21 = beta * C[q1 + s2];
                c31 = beta * C[q1 + s3];
                c02 = beta * C[q2];
                c12 = beta * C[q2 + s1];
                c22 = beta * C[q2 + s2];
                c32 = beta * C[q2 + s3];
                c03 = beta * C[q3];
                c13 = beta * C[q3 + s1];
                c23 = beta * C[q3 + s2];
                c33 = beta * C[q3 + s3];
              }
              pa0 = offsetA + i * ar + kc * ak;
              pa1 = pa0 + ar;
              pa2 = pa1 + ar;
              pa3 = pa2 + ar;
              for (l = 0; l < kcLen; l++) {
                pak = l * ak;
                pbk = 4 * l;
                a0 = A[pa0 + pak];
                a1 = A[pa1 + pak];
                a2 = A[pa2 + pak];
                a3 = A[pa3 + pak];
                b0 = PB2[pbk];
                b1 = PB2[pbk + 1];
                b2 = PB2[pbk + 2];
                b3 = PB2[pbk + 3];
                c00 += b0 * a0;
                c10 += b0 * a1;
                c20 += b0 * a2;
                c30 += b0 * a3;
                c01 += b1 * a0;
                c11 += b1 * a1;
                c21 += b1 * a2;
                c31 += b1 * a3;
                c02 += b2 * a0;
                c12 += b2 * a1;
                c22 += b2 * a2;
                c32 += b2 * a3;
                c03 += b3 * a0;
                c13 += b3 * a1;
                c23 += b3 * a2;
                c33 += b3 * a3;
              }
              C[q0] = c00;
              C[q0 + s1] = c10;
              C[q0 + s2] = c20;
              C[q0 + s3] = c30;
              C[q1] = c01;
              C[q1 + s1] = c11;
              C[q1 + s2] = c21;
              C[q1 + s3] = c31;
              C[q2] = c02;
              C[q2 + s1] = c12;
              C[q2 + s2] = c22;
              C[q2 + s3] = c32;
              C[q3] = c03;
              C[q3 + s1] = c13;
              C[q3 + s2] = c23;
              C[q3 + s3] = c33;
            }
          }
        }
        for (jj = jc; jj < nb; jj++) {
          pb = offsetB + jj * bn + kc * bk;
          for (ii = mb; ii < icEnd; ii++) {
            pc = offsetC + ii * strideC1 + jj * strideC2;
            if (!first) {
              temp = C[pc];
            } else if (beta === 0) {
              temp = 0;
            } else {
              temp = beta * C[pc];
            }
            pa = offsetA + ii * ar + kc * ak;
            for (l = 0; l < kcLen; l++) {
              temp += alpha * B[pb + l * bk] * A[pa + l * ak];
            }
            C[pc] = temp;
          }
        }
      }
    }
    for (jj = nb; jj < jcEnd; jj++) {
      pb = offsetB + jj * bn;
      for (ii = 0; ii < M5; ii++) {
        pc = offsetC + ii * strideC1 + jj * strideC2;
        temp = beta === 0 ? 0 : beta * C[pc];
        pa = offsetA + ii * ar;
        for (l = 0; l < K; l++) {
          temp += alpha * B[pb + l * bk] * A[pa + l * ak];
        }
        C[pc] = temp;
      }
    }
  }
}
function dotForm2(M5, N, K, alpha, A, ar, ak, offsetA, B, bk, bn, offsetB, beta, C, strideC1, strideC2, offsetC) {
  let c00, c01, c02, c03, c10, c11, c12, c13, c20, c21, c22, c23, c30, c31;
  let c32, c33, a0, a1, a2, a3, b0, b1, b2, b3, pa0, pa1, pa2, pa3, pb0, pb1;
  let pb2, pb3, pc, pcc, pak, pbk, jc, kc, ic, j, i, l, jcEnd, kcEnd, icEnd;
  let kcLen, nb, mb, jj, ii, pa, pb, temp, ps, first, last;
  for (jc = 0; jc < N; jc += NC) {
    jcEnd = jc + NC;
    if (jcEnd > N) {
      jcEnd = N;
    }
    nb = jc + (jcEnd - jc - (jcEnd - jc) % 4);
    for (ic = 0; ic < M5; ic += MC) {
      icEnd = ic + MC;
      if (icEnd > M5) {
        icEnd = M5;
      }
      mb = ic + (icEnd - ic - (icEnd - ic) % 4);
      for (kc = 0; kc < K; kc += KC2) {
        kcEnd = kc + KC2;
        if (kcEnd > K) {
          kcEnd = K;
        }
        kcLen = kcEnd - kc;
        first = kc === 0;
        last = kcEnd === K;
        for (j = jc; j < nb; j += 4) {
          pb0 = offsetB + j * bn + kc * bk;
          pb1 = pb0 + bn;
          pb2 = pb1 + bn;
          pb3 = pb2 + bn;
          for (i = ic; i < mb; i += 4) {
            ps = i - ic + (j - jc) * MC;
            if (first) {
              c00 = 0;
              c10 = 0;
              c20 = 0;
              c30 = 0;
              c01 = 0;
              c11 = 0;
              c21 = 0;
              c31 = 0;
              c02 = 0;
              c12 = 0;
              c22 = 0;
              c32 = 0;
              c03 = 0;
              c13 = 0;
              c23 = 0;
              c33 = 0;
            } else {
              c00 = PS[ps];
              c10 = PS[ps + 1];
              c20 = PS[ps + 2];
              c30 = PS[ps + 3];
              c01 = PS[ps + MC];
              c11 = PS[ps + MC + 1];
              c21 = PS[ps + MC + 2];
              c31 = PS[ps + MC + 3];
              c02 = PS[ps + 2 * MC];
              c12 = PS[ps + 2 * MC + 1];
              c22 = PS[ps + 2 * MC + 2];
              c32 = PS[ps + 2 * MC + 3];
              c03 = PS[ps + 3 * MC];
              c13 = PS[ps + 3 * MC + 1];
              c23 = PS[ps + 3 * MC + 2];
              c33 = PS[ps + 3 * MC + 3];
            }
            pa0 = offsetA + i * ar + kc * ak;
            pa1 = pa0 + ar;
            pa2 = pa1 + ar;
            pa3 = pa2 + ar;
            for (l = 0; l < kcLen; l++) {
              pak = l * ak;
              pbk = l * bk;
              a0 = A[pa0 + pak];
              a1 = A[pa1 + pak];
              a2 = A[pa2 + pak];
              a3 = A[pa3 + pak];
              b0 = B[pb0 + pbk];
              b1 = B[pb1 + pbk];
              b2 = B[pb2 + pbk];
              b3 = B[pb3 + pbk];
              c00 += a0 * b0;
              c10 += a1 * b0;
              c20 += a2 * b0;
              c30 += a3 * b0;
              c01 += a0 * b1;
              c11 += a1 * b1;
              c21 += a2 * b1;
              c31 += a3 * b1;
              c02 += a0 * b2;
              c12 += a1 * b2;
              c22 += a2 * b2;
              c32 += a3 * b2;
              c03 += a0 * b3;
              c13 += a1 * b3;
              c23 += a2 * b3;
              c33 += a3 * b3;
            }
            if (!last) {
              PS[ps] = c00;
              PS[ps + 1] = c10;
              PS[ps + 2] = c20;
              PS[ps + 3] = c30;
              PS[ps + MC] = c01;
              PS[ps + MC + 1] = c11;
              PS[ps + MC + 2] = c21;
              PS[ps + MC + 3] = c31;
              PS[ps + 2 * MC] = c02;
              PS[ps + 2 * MC + 1] = c12;
              PS[ps + 2 * MC + 2] = c22;
              PS[ps + 2 * MC + 3] = c32;
              PS[ps + 3 * MC] = c03;
              PS[ps + 3 * MC + 1] = c13;
              PS[ps + 3 * MC + 2] = c23;
              PS[ps + 3 * MC + 3] = c33;
            } else if (beta === 0) {
              pc = offsetC + i * strideC1 + j * strideC2;
              pcc = pc;
              C[pcc] = alpha * c00;
              C[pcc + strideC1] = alpha * c10;
              C[pcc + 2 * strideC1] = alpha * c20;
              C[pcc + 3 * strideC1] = alpha * c30;
              pcc = pc + strideC2;
              C[pcc] = alpha * c01;
              C[pcc + strideC1] = alpha * c11;
              C[pcc + 2 * strideC1] = alpha * c21;
              C[pcc + 3 * strideC1] = alpha * c31;
              pcc = pc + 2 * strideC2;
              C[pcc] = alpha * c02;
              C[pcc + strideC1] = alpha * c12;
              C[pcc + 2 * strideC1] = alpha * c22;
              C[pcc + 3 * strideC1] = alpha * c32;
              pcc = pc + 3 * strideC2;
              C[pcc] = alpha * c03;
              C[pcc + strideC1] = alpha * c13;
              C[pcc + 2 * strideC1] = alpha * c23;
              C[pcc + 3 * strideC1] = alpha * c33;
            } else {
              pc = offsetC + i * strideC1 + j * strideC2;
              pcc = pc;
              C[pcc] = alpha * c00 + beta * C[pcc];
              C[pcc + strideC1] = alpha * c10 + beta * C[pcc + strideC1];
              C[pcc + 2 * strideC1] = alpha * c20 + beta * C[pcc + 2 * strideC1];
              C[pcc + 3 * strideC1] = alpha * c30 + beta * C[pcc + 3 * strideC1];
              pcc = pc + strideC2;
              C[pcc] = alpha * c01 + beta * C[pcc];
              C[pcc + strideC1] = alpha * c11 + beta * C[pcc + strideC1];
              C[pcc + 2 * strideC1] = alpha * c21 + beta * C[pcc + 2 * strideC1];
              C[pcc + 3 * strideC1] = alpha * c31 + beta * C[pcc + 3 * strideC1];
              pcc = pc + 2 * strideC2;
              C[pcc] = alpha * c02 + beta * C[pcc];
              C[pcc + strideC1] = alpha * c12 + beta * C[pcc + strideC1];
              C[pcc + 2 * strideC1] = alpha * c22 + beta * C[pcc + 2 * strideC1];
              C[pcc + 3 * strideC1] = alpha * c32 + beta * C[pcc + 3 * strideC1];
              pcc = pc + 3 * strideC2;
              C[pcc] = alpha * c03 + beta * C[pcc];
              C[pcc + strideC1] = alpha * c13 + beta * C[pcc + strideC1];
              C[pcc + 2 * strideC1] = alpha * c23 + beta * C[pcc + 2 * strideC1];
              C[pcc + 3 * strideC1] = alpha * c33 + beta * C[pcc + 3 * strideC1];
            }
          }
        }
      }
      for (jj = jc; jj < nb; jj++) {
        pb = offsetB + jj * bn;
        for (ii = mb; ii < icEnd; ii++) {
          temp = 0;
          pa = offsetA + ii * ar;
          for (l = 0; l < K; l++) {
            temp += A[pa + l * ak] * B[pb + l * bk];
          }
          pc = offsetC + ii * strideC1 + jj * strideC2;
          C[pc] = beta === 0 ? alpha * temp : alpha * temp + beta * C[pc];
        }
      }
    }
    for (jj = nb; jj < jcEnd; jj++) {
      pb = offsetB + jj * bn;
      for (ii = 0; ii < M5; ii++) {
        temp = 0;
        pa = offsetA + ii * ar;
        for (l = 0; l < K; l++) {
          temp += A[pa + l * ak] * B[pb + l * bk];
        }
        pc = offsetC + ii * strideC1 + jj * strideC2;
        C[pc] = beta === 0 ? alpha * temp : alpha * temp + beta * C[pc];
      }
    }
  }
}
function dgemm(transa, transb, M5, N, K, alpha, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB, beta, C, strideC1, strideC2, offsetC) {
  let pc, j, i;
  if (M5 === 0 || N === 0 || (alpha === 0 || K === 0) && beta === 1) {
    return C;
  }
  const nota = transa === "no-transpose";
  const notb = transb === "no-transpose";
  const ar = nota ? strideA1 : strideA2;
  const ak = nota ? strideA2 : strideA1;
  const bk = notb ? strideB1 : strideB2;
  const bn = notb ? strideB2 : strideB1;
  if (K === 0 && !nota && alpha !== 0) {
    for (j = 0; j < N; j++) {
      pc = offsetC + j * strideC2;
      for (i = 0; i < M5; i++) {
        C[pc] = beta === 0 ? alpha * 0 : alpha * 0 + beta * C[pc];
        pc += strideC1;
      }
    }
    return C;
  }
  if (alpha === 0 || K === 0) {
    for (j = 0; j < N; j++) {
      pc = offsetC + j * strideC2;
      if (beta === 0) {
        for (i = 0; i < M5; i++) {
          C[pc] = 0;
          pc += strideC1;
        }
      } else {
        for (i = 0; i < M5; i++) {
          C[pc] *= beta;
          pc += strideC1;
        }
      }
    }
    return C;
  }
  if (nota) {
    axpyForm2(M5, N, K, alpha, A, ar, ak, offsetA, B, bk, bn, offsetB, beta, C, strideC1, strideC2, offsetC);
  } else {
    dotForm2(M5, N, K, alpha, A, ar, ak, offsetA, B, bk, bn, offsetB, beta, C, strideC1, strideC2, offsetC);
  }
  return C;
}
var base_default86 = dgemm;

// ../../../../../blahpack/lib/blas/dtrmm/lib/base.js
var KS2 = 4096;
var PS2 = new Float64Array(4 * KS2);
var PRE = 128;
function scanTriangle2(nr, nounit, zeros, A, ea1, ea2, oa) {
  let s0 = 0;
  let s1 = 0;
  let s2 = 0;
  let s3 = 0;
  let r0 = 0;
  let r1 = 0;
  let r2 = 0;
  let r3 = 0;
  let a0;
  let a1;
  let a2;
  let a3;
  let n0;
  let n1;
  let pa;
  let p0;
  let st;
  let i;
  let k;
  if (nounit) {
    for (i = 0; i < nr; i++) {
      s0 += A[oa + i * (ea1 + ea2)];
    }
  }
  const bycol = Math.abs(ea1) <= Math.abs(ea2);
  st = bycol ? ea1 : ea2;
  for (k = 0; k < nr; k++) {
    if (bycol) {
      p0 = oa + k * ea2;
      n0 = k;
    } else {
      p0 = oa + k * ea1 + (k + 1) * ea2;
      n0 = nr - k - 1;
    }
    pa = p0;
    if (zeros) {
      for (n1 = 3; n1 < n0; n1 += 4) {
        a0 = A[pa];
        a1 = A[pa + st];
        a2 = A[pa + 2 * st];
        a3 = A[pa + 3 * st];
        s0 += a0;
        s1 += a1;
        s2 += a2;
        s3 += a3;
        r0 += 1 / a0;
        r1 += 1 / a1;
        r2 += 1 / a2;
        r3 += 1 / a3;
        pa += 4 * st;
      }
      for (n1 -= 3; n1 < n0; n1++) {
        a0 = A[pa];
        s0 += a0;
        r0 += 1 / a0;
        pa += st;
      }
    } else {
      for (n1 = 3; n1 < n0; n1 += 4) {
        s0 += A[pa];
        s1 += A[pa + st];
        s2 += A[pa + 2 * st];
        s3 += A[pa + 3 * st];
        pa += 4 * st;
      }
      for (n1 -= 3; n1 < n0; n1++) {
        s0 += A[pa];
        pa += st;
      }
    }
  }
  s0 += s1 + s2 + s3;
  if (s0 - s0 !== 0) {
    return 2;
  }
  r0 += r1 + r2 + r3;
  return r0 - r0 === 0 ? 0 : 1;
}
function stripScale(len, alpha, A, s1, s2, oa) {
  let pa;
  let q;
  let m;
  pa = oa;
  q = 0;
  for (m = 0; m < len; m++) {
    PS2[q] = alpha * A[pa];
    PS2[q + 1] = alpha * A[pa + s1];
    PS2[q + 2] = alpha * A[pa + 2 * s1];
    PS2[q + 3] = alpha * A[pa + 3 * s1];
    pa += s2;
    q += 4;
  }
}
function refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, oa, B, eb1, eb2, ob, i, j) {
  let temp;
  let sta;
  let stb;
  let pa;
  let pb;
  let a;
  let b;
  let l;
  let n;
  b = B[ob + i * eb1 + j * eb2];
  if (zmode === 1) {
    if (b === 0) {
      temp = flip ? -b : b;
    } else {
      temp = nounit ? A[oa + i * (ea1 + ea2)] * (sb * b) : sb * b;
    }
  } else {
    temp = (nounit ? sa * A[oa + i * (ea1 + ea2)] : su) * b;
  }
  if (eup) {
    l = i + 1;
    n = nr - i - 1;
    sta = ea2;
    stb = eb1;
  } else if (desc) {
    l = i - 1;
    n = i;
    sta = -ea2;
    stb = -eb1;
  } else {
    l = 0;
    n = i;
    sta = ea2;
    stb = eb1;
  }
  pa = oa + i * ea1 + l * ea2;
  pb = ob + l * eb1 + j * eb2;
  for (l = 0; l < n; l++) {
    if (zmode === 1) {
      b = B[pb];
      if (b !== 0) {
        temp += A[pa] * (sb * b);
      }
    } else {
      a = A[pa];
      if (a !== 0) {
        temp += sa * a * B[pb];
      }
    }
    pa += sta;
    pb += stb;
  }
  return temp;
}
function mixedColumn(nounit, upper, M5, alpha, flip, A, sa1, sa2, oa, B, sb1, ob, r0) {
  let temp;
  let pk;
  let x;
  let i;
  let k;
  for (k = upper ? 0 : M5 - 1; k >= 0 && k < M5; k += upper ? 1 : -1) {
    pk = ob + k * sb1;
    x = B[pk];
    if (x === 0) {
      if (k < r0 && flip) {
        B[pk] = -x;
      }
    } else {
      temp = k < r0 ? x : alpha * x;
      if (upper) {
        for (i = 0; i < k; i++) {
          B[ob + i * sb1] += temp * A[oa + i * sa1 + k * sa2];
        }
        B[pk] = nounit ? temp * A[oa + k * (sa1 + sa2)] : temp;
      } else {
        B[pk] = nounit ? temp * A[oa + k * (sa1 + sa2)] : temp;
        for (i = k + 1; i < M5; i++) {
          B[ob + i * sb1] += temp * A[oa + i * sa1 + k * sa2];
        }
      }
    }
  }
}
function hasNonFinite2(M5, N, X, sx1, sx2, ox) {
  let s0 = 0;
  let s1 = 0;
  let s2 = 0;
  let s3 = 0;
  let n0;
  let n1;
  let s;
  let t;
  let p;
  let i;
  let j;
  if (Math.abs(sx1) <= Math.abs(sx2)) {
    n0 = M5;
    n1 = N;
    s = sx1;
    t = sx2;
  } else {
    n0 = N;
    n1 = M5;
    s = sx2;
    t = sx1;
  }
  for (j = 0; j < n1; j++) {
    p = ox + j * t;
    for (i = 3; i < n0; i += 4) {
      s0 += 0 * X[p];
      s1 += 0 * X[p + s];
      s2 += 0 * X[p + 2 * s];
      s3 += 0 * X[p + 3 * s];
      p += 4 * s;
    }
    for (i -= 3; i < n0; i++) {
      s0 += 0 * X[p];
      p += s;
    }
  }
  s0 += s1 + s2 + s3;
  return s0 - s0 !== 0;
}
function referenceOrder2(side, uplo, transa, diag, M5, N, alpha, A, sa1, sa2, offsetA, B, sb1, sb2, offsetB) {
  const nounit = diag === "non-unit";
  const upper = uplo === "upper";
  let temp;
  let ia;
  let ib;
  let i;
  let j;
  let k;
  if (side === "left") {
    if (transa === "no-transpose") {
      if (upper) {
        for (j = 0; j < N; j++) {
          for (k = 0; k < M5; k++) {
            ib = offsetB + k * sb1 + j * sb2;
            if (B[ib] !== 0) {
              temp = alpha * B[ib];
              ia = offsetA + k * sa2;
              for (i = 0; i < k; i++) {
                B[offsetB + i * sb1 + j * sb2] += temp * A[ia];
                ia += sa1;
              }
              if (nounit) {
                B[ib] = temp * A[offsetA + k * sa1 + k * sa2];
              } else {
                B[ib] = temp;
              }
            }
          }
        }
      } else {
        for (j = 0; j < N; j++) {
          for (k = M5 - 1; k >= 0; k--) {
            ib = offsetB + k * sb1 + j * sb2;
            if (B[ib] !== 0) {
              temp = alpha * B[ib];
              B[ib] = temp;
              if (nounit) {
                B[ib] = temp * A[offsetA + k * sa1 + k * sa2];
              }
              ia = offsetA + (k + 1) * sa1 + k * sa2;
              for (i = k + 1; i < M5; i++) {
                B[offsetB + i * sb1 + j * sb2] += temp * A[ia];
                ia += sa1;
              }
            }
          }
        }
      }
    } else if (upper) {
      for (j = 0; j < N; j++) {
        for (i = M5 - 1; i >= 0; i--) {
          temp = B[offsetB + i * sb1 + j * sb2];
          if (nounit) {
            temp *= A[offsetA + i * sa1 + i * sa2];
          }
          ia = offsetA + i * sa2;
          for (k = 0; k < i; k++) {
            temp += A[ia] * B[offsetB + k * sb1 + j * sb2];
            ia += sa1;
          }
          B[offsetB + i * sb1 + j * sb2] = alpha * temp;
        }
      }
    } else {
      for (j = 0; j < N; j++) {
        for (i = 0; i < M5; i++) {
          temp = B[offsetB + i * sb1 + j * sb2];
          if (nounit) {
            temp *= A[offsetA + i * sa1 + i * sa2];
          }
          for (k = i + 1; k < M5; k++) {
            temp += A[offsetA + k * sa1 + i * sa2] * B[offsetB + k * sb1 + j * sb2];
          }
          B[offsetB + i * sb1 + j * sb2] = alpha * temp;
        }
      }
    }
  } else if (transa === "no-transpose") {
    if (upper) {
      for (j = N - 1; j >= 0; j--) {
        temp = alpha;
        if (nounit) {
          temp *= A[offsetA + j * sa1 + j * sa2];
        }
        ib = offsetB + j * sb2;
        for (i = 0; i < M5; i++) {
          B[ib] *= temp;
          ib += sb1;
        }
        for (k = 0; k < j; k++) {
          if (A[offsetA + k * sa1 + j * sa2] !== 0) {
            temp = alpha * A[offsetA + k * sa1 + j * sa2];
            for (i = 0; i < M5; i++) {
              B[offsetB + i * sb1 + j * sb2] += temp * B[offsetB + i * sb1 + k * sb2];
            }
          }
        }
      }
    } else {
      for (j = 0; j < N; j++) {
        temp = alpha;
        if (nounit) {
          temp *= A[offsetA + j * sa1 + j * sa2];
        }
        ib = offsetB + j * sb2;
        for (i = 0; i < M5; i++) {
          B[ib] *= temp;
          ib += sb1;
        }
        for (k = j + 1; k < N; k++) {
          if (A[offsetA + k * sa1 + j * sa2] !== 0) {
            temp = alpha * A[offsetA + k * sa1 + j * sa2];
            for (i = 0; i < M5; i++) {
              B[offsetB + i * sb1 + j * sb2] += temp * B[offsetB + i * sb1 + k * sb2];
            }
          }
        }
      }
    }
  } else if (upper) {
    for (k = 0; k < N; k++) {
      for (j = 0; j < k; j++) {
        if (A[offsetA + j * sa1 + k * sa2] !== 0) {
          temp = alpha * A[offsetA + j * sa1 + k * sa2];
          for (i = 0; i < M5; i++) {
            B[offsetB + i * sb1 + j * sb2] += temp * B[offsetB + i * sb1 + k * sb2];
          }
        }
      }
      temp = alpha;
      if (nounit) {
        temp *= A[offsetA + k * sa1 + k * sa2];
      }
      if (temp !== 1) {
        ib = offsetB + k * sb2;
        for (i = 0; i < M5; i++) {
          B[ib] *= temp;
          ib += sb1;
        }
      }
    }
  } else {
    for (k = N - 1; k >= 0; k--) {
      for (j = k + 1; j < N; j++) {
        if (A[offsetA + j * sa1 + k * sa2] !== 0) {
          temp = alpha * A[offsetA + j * sa1 + k * sa2];
          for (i = 0; i < M5; i++) {
            B[offsetB + i * sb1 + j * sb2] += temp * B[offsetB + i * sb1 + k * sb2];
          }
        }
      }
      temp = alpha;
      if (nounit) {
        temp *= A[offsetA + k * sa1 + k * sa2];
      }
      if (temp !== 1) {
        ib = offsetB + k * sb2;
        for (i = 0; i < M5; i++) {
          B[ib] *= temp;
          ib += sb1;
        }
      }
    }
  }
  return B;
}
function dtrmm(side, uplo, transa, diag, M5, N, alpha, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB) {
  let c00, c01, c02, c03, c10, c11, c12, c13, c20, c21, c22, c23, c30, c31;
  let c32, c33;
  let b00, b01, b02, b03, b10, b11, b12, b13, b20, b21, b22, b23, b30, b31;
  let b32, b33;
  let t01, t02, t03, t12, t13, t23, d0, d1, d2, d3, a0, a1, a2, a3, e0, e1;
  let e2, e3, pa0, pa1, pa2, pa3, pb0, pb1, pb2, pb3, temp, eup, ea1, ea2;
  let eb1, eb2, tmp, pd, pb, pw, pa, nr, nc, i0, i, j, l, sa, sc, sx, sta, stb, n4, len, X, px, xs1;
  let xs2, zmode, flip, zs, sb;
  if (M5 === 0 || N === 0) {
    return B;
  }
  if (alpha === 0) {
    for (j = 0; j < N; j++) {
      pb = offsetB + j * strideB2;
      for (i = 0; i < M5; i++) {
        B[pb] = 0;
        pb += strideB1;
      }
    }
    return B;
  }
  const nounit = diag === "non-unit";
  eup = uplo === "upper";
  if (side === "left") {
    nr = M5;
    nc = N;
    ea1 = strideA1;
    ea2 = strideA2;
    eb1 = strideB1;
    eb2 = strideB2;
  } else {
    nr = N;
    nc = M5;
    ea1 = strideA2;
    ea2 = strideA1;
    eb1 = strideB2;
    eb2 = strideB1;
    eup = !eup;
  }
  if (transa !== "no-transpose") {
    tmp = ea1;
    ea1 = ea2;
    ea2 = tmp;
    eup = !eup;
  }
  if (eup) {
    l = scanTriangle2(nr, nounit, side !== "left", A, ea1, ea2, offsetA);
  } else {
    l = scanTriangle2(nr, nounit, side !== "left", A, ea2, ea1, offsetA);
  }
  zs = l;
  if (alpha - alpha !== 0 || l === 2 || l === 1 && hasNonFinite2(M5, N, B, strideB1, strideB2, offsetB)) {
    return referenceOrder2(side, uplo, transa, diag, M5, N, alpha, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB);
  }
  const left = side === "left";
  const notrans = transa === "no-transpose";
  sa = 1;
  sc = 1;
  zmode = 0;
  sb = 1;
  flip = false;
  if (left && notrans) {
    zmode = 1;
    if (alpha !== 1 && nr < PRE) {
      sb = alpha;
    } else if (alpha !== 1) {
      flip = alpha < 0;
      for (j = 0; j < N; j++) {
        pb = offsetB + j * strideB2;
        for (i = 0; i < M5; i++) {
          temp = alpha * B[pb];
          if (temp === 0 && B[pb] !== 0) {
            break;
          }
          B[pb] = temp;
          pb += strideB1;
        }
        if (i < M5) {
          mixedColumn(nounit, eup, M5, alpha, flip, A, strideA1, strideA2, offsetA, B, strideB1, offsetB + j * strideB2, i);
          if (j + 1 < N) {
            referenceOrder2(side, uplo, transa, diag, M5, N - j - 1, alpha, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB + (j + 1) * strideB2);
          }
          nc = j;
          break;
        }
      }
    }
  } else if (left) {
    sc = alpha;
  } else {
    sa = alpha;
    zmode = zs === 1 ? 2 : 0;
  }
  const desc = left === notrans;
  const su = sa;
  const mb = nr - nr % 4;
  const nb4 = nc - nc % 4;
  if (eup) {
    for (i0 = 0; i0 < mb; i0 += 4) {
      pd = offsetA + i0 * ea1 + i0 * ea2;
      t01 = sa * A[pd + ea2];
      t02 = sa * A[pd + 2 * ea2];
      t03 = sa * A[pd + 3 * ea2];
      t12 = sa * A[pd + ea1 + 2 * ea2];
      t13 = sa * A[pd + ea1 + 3 * ea2];
      t23 = sa * A[pd + 2 * ea1 + 3 * ea2];
      if (nounit) {
        d0 = sa * A[pd];
        d1 = sa * A[pd + ea1 + ea2];
        d2 = sa * A[pd + 2 * (ea1 + ea2)];
        d3 = sa * A[pd + 3 * (ea1 + ea2)];
      } else {
        d0 = su;
        d1 = su;
        d2 = su;
        d3 = su;
      }
      len = nr - i0 - 4;
      X = A;
      px = pd + 4 * ea2;
      xs1 = ea1;
      xs2 = ea2;
      sx = 1;
      if (sa !== 1) {
        if (len <= KS2) {
          stripScale(len, sa, A, ea1, ea2, px);
          X = PS2;
          px = 0;
          xs1 = 1;
          xs2 = 4;
        } else {
          sx = sa;
        }
      }
      for (j = 0; j < nb4; j += 4) {
        pb = offsetB + i0 * eb1 + j * eb2;
        pw = pb;
        b00 = sb * B[pw];
        b10 = sb * B[pw + eb1];
        b20 = sb * B[pw + 2 * eb1];
        b30 = sb * B[pw + 3 * eb1];
        pw += eb2;
        b01 = sb * B[pw];
        b11 = sb * B[pw + eb1];
        b21 = sb * B[pw + 2 * eb1];
        b31 = sb * B[pw + 3 * eb1];
        pw += eb2;
        b02 = sb * B[pw];
        b12 = sb * B[pw + eb1];
        b22 = sb * B[pw + 2 * eb1];
        b32 = sb * B[pw + 3 * eb1];
        pw += eb2;
        b03 = sb * B[pw];
        b13 = sb * B[pw + eb1];
        b23 = sb * B[pw + 2 * eb1];
        b33 = sb * B[pw + 3 * eb1];
        c00 = d0 * b00;
        c00 += t01 * b10;
        c00 += t02 * b20;
        c00 += t03 * b30;
        c01 = d0 * b01;
        c01 += t01 * b11;
        c01 += t02 * b21;
        c01 += t03 * b31;
        c02 = d0 * b02;
        c02 += t01 * b12;
        c02 += t02 * b22;
        c02 += t03 * b32;
        c03 = d0 * b03;
        c03 += t01 * b13;
        c03 += t02 * b23;
        c03 += t03 * b33;
        c10 = d1 * b10;
        c10 += t12 * b20;
        c10 += t13 * b30;
        c11 = d1 * b11;
        c11 += t12 * b21;
        c11 += t13 * b31;
        c12 = d1 * b12;
        c12 += t12 * b22;
        c12 += t13 * b32;
        c13 = d1 * b13;
        c13 += t12 * b23;
        c13 += t13 * b33;
        c20 = d2 * b20;
        c20 += t23 * b30;
        c21 = d2 * b21;
        c21 += t23 * b31;
        c22 = d2 * b22;
        c22 += t23 * b32;
        c23 = d2 * b23;
        c23 += t23 * b33;
        c30 = d3 * b30;
        c31 = d3 * b31;
        c32 = d3 * b32;
        c33 = d3 * b33;
        pa0 = px;
        pa1 = pa0 + xs1;
        pa2 = pa1 + xs1;
        pa3 = pa2 + xs1;
        pb0 = offsetB + (i0 + 4) * eb1 + j * eb2;
        pb1 = pb0 + eb2;
        pb2 = pb1 + eb2;
        pb3 = pb2 + eb2;
        if (sx === 1 && sb === 1) {
          for (l = 0; l < len; l++) {
            a0 = X[pa0];
            a1 = X[pa1];
            a2 = X[pa2];
            a3 = X[pa3];
            e0 = B[pb0];
            e1 = B[pb1];
            e2 = B[pb2];
            e3 = B[pb3];
            c00 += a0 * e0;
            c10 += a1 * e0;
            c20 += a2 * e0;
            c30 += a3 * e0;
            c01 += a0 * e1;
            c11 += a1 * e1;
            c21 += a2 * e1;
            c31 += a3 * e1;
            c02 += a0 * e2;
            c12 += a1 * e2;
            c22 += a2 * e2;
            c32 += a3 * e2;
            c03 += a0 * e3;
            c13 += a1 * e3;
            c23 += a2 * e3;
            c33 += a3 * e3;
            pa0 += xs2;
            pa1 += xs2;
            pa2 += xs2;
            pa3 += xs2;
            pb0 += eb1;
            pb1 += eb1;
            pb2 += eb1;
            pb3 += eb1;
          }
        } else if (sx === 1) {
          for (l = 0; l < len; l++) {
            a0 = X[pa0];
            a1 = X[pa1];
            a2 = X[pa2];
            a3 = X[pa3];
            e0 = sb * B[pb0];
            e1 = sb * B[pb1];
            e2 = sb * B[pb2];
            e3 = sb * B[pb3];
            c00 += a0 * e0;
            c10 += a1 * e0;
            c20 += a2 * e0;
            c30 += a3 * e0;
            c01 += a0 * e1;
            c11 += a1 * e1;
            c21 += a2 * e1;
            c31 += a3 * e1;
            c02 += a0 * e2;
            c12 += a1 * e2;
            c22 += a2 * e2;
            c32 += a3 * e2;
            c03 += a0 * e3;
            c13 += a1 * e3;
            c23 += a2 * e3;
            c33 += a3 * e3;
            pa0 += xs2;
            pa1 += xs2;
            pa2 += xs2;
            pa3 += xs2;
            pb0 += eb1;
            pb1 += eb1;
            pb2 += eb1;
            pb3 += eb1;
          }
        } else {
          for (l = 0; l < len; l++) {
            a0 = sx * X[pa0];
            a1 = sx * X[pa1];
            a2 = sx * X[pa2];
            a3 = sx * X[pa3];
            e0 = B[pb0];
            e1 = B[pb1];
            e2 = B[pb2];
            e3 = B[pb3];
            c00 += a0 * e0;
            c10 += a1 * e0;
            c20 += a2 * e0;
            c30 += a3 * e0;
            c01 += a0 * e1;
            c11 += a1 * e1;
            c21 += a2 * e1;
            c31 += a3 * e1;
            c02 += a0 * e2;
            c12 += a1 * e2;
            c22 += a2 * e2;
            c32 += a3 * e2;
            c03 += a0 * e3;
            c13 += a1 * e3;
            c23 += a2 * e3;
            c33 += a3 * e3;
            pa0 += xs2;
            pa1 += xs2;
            pa2 += xs2;
            pa3 += xs2;
            pb0 += eb1;
            pb1 += eb1;
            pb2 += eb1;
            pb3 += eb1;
          }
        }
        if (zmode !== 0) {
          if (c00 === 0) {
            c00 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0, j);
          }
          if (c10 === 0) {
            c10 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 1, j);
          }
          if (c20 === 0) {
            c20 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 2, j);
          }
          if (c30 === 0) {
            c30 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 3, j);
          }
          if (c01 === 0) {
            c01 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0, j + 1);
          }
          if (c11 === 0) {
            c11 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 1, j + 1);
          }
          if (c21 === 0) {
            c21 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 2, j + 1);
          }
          if (c31 === 0) {
            c31 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 3, j + 1);
          }
          if (c02 === 0) {
            c02 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0, j + 2);
          }
          if (c12 === 0) {
            c12 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 1, j + 2);
          }
          if (c22 === 0) {
            c22 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 2, j + 2);
          }
          if (c32 === 0) {
            c32 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 3, j + 2);
          }
          if (c03 === 0) {
            c03 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0, j + 3);
          }
          if (c13 === 0) {
            c13 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 1, j + 3);
          }
          if (c23 === 0) {
            c23 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 2, j + 3);
          }
          if (c33 === 0) {
            c33 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 3, j + 3);
          }
        }
        pw = pb;
        B[pw] = sc * c00;
        B[pw + eb1] = sc * c10;
        B[pw + 2 * eb1] = sc * c20;
        B[pw + 3 * eb1] = sc * c30;
        pw += eb2;
        B[pw] = sc * c01;
        B[pw + eb1] = sc * c11;
        B[pw + 2 * eb1] = sc * c21;
        B[pw + 3 * eb1] = sc * c31;
        pw += eb2;
        B[pw] = sc * c02;
        B[pw + eb1] = sc * c12;
        B[pw + 2 * eb1] = sc * c22;
        B[pw + 3 * eb1] = sc * c32;
        pw += eb2;
        B[pw] = sc * c03;
        B[pw + eb1] = sc * c13;
        B[pw + 2 * eb1] = sc * c23;
        B[pw + 3 * eb1] = sc * c33;
      }
      for (j = nb4; j < nc; j++) {
        pb = offsetB + i0 * eb1 + j * eb2;
        b00 = sb * B[pb];
        b10 = sb * B[pb + eb1];
        b20 = sb * B[pb + 2 * eb1];
        b30 = sb * B[pb + 3 * eb1];
        c00 = d0 * b00;
        c00 += t01 * b10;
        c00 += t02 * b20;
        c00 += t03 * b30;
        c10 = d1 * b10;
        c10 += t12 * b20;
        c10 += t13 * b30;
        c20 = d2 * b20;
        c20 += t23 * b30;
        c30 = d3 * b30;
        pa0 = px;
        pa1 = pa0 + xs1;
        pa2 = pa1 + xs1;
        pa3 = pa2 + xs1;
        pb0 = offsetB + (i0 + 4) * eb1 + j * eb2;
        for (l = 0; l < len; l++) {
          e0 = sb * B[pb0];
          c00 += sx * X[pa0] * e0;
          c10 += sx * X[pa1] * e0;
          c20 += sx * X[pa2] * e0;
          c30 += sx * X[pa3] * e0;
          pa0 += xs2;
          pa1 += xs2;
          pa2 += xs2;
          pa3 += xs2;
          pb0 += eb1;
        }
        if (zmode !== 0) {
          if (c00 === 0) {
            c00 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0, j);
          }
          if (c10 === 0) {
            c10 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 1, j);
          }
          if (c20 === 0) {
            c20 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 2, j);
          }
          if (c30 === 0) {
            c30 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 3, j);
          }
        }
        B[pb] = sc * c00;
        B[pb + eb1] = sc * c10;
        B[pb + 2 * eb1] = sc * c20;
        B[pb + 3 * eb1] = sc * c30;
      }
    }
    for (i = mb; i < nr; i++) {
      d0 = nounit ? sa * A[offsetA + i * (ea1 + ea2)] : su;
      for (j = 0; j < nc; j++) {
        pb = offsetB + i * eb1 + j * eb2;
        temp = d0 * (sb * B[pb]);
        pa = offsetA + i * ea1 + (i + 1) * ea2;
        pb0 = pb + eb1;
        for (l = i + 1; l < nr; l++) {
          temp += sa * A[pa] * (sb * B[pb0]);
          pa += ea2;
          pb0 += eb1;
        }
        if (zmode !== 0 && temp === 0) {
          temp = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i, j);
        }
        B[pb] = sc * temp;
      }
    }
    return B;
  }
  sta = desc ? -ea2 : ea2;
  stb = desc ? -eb1 : eb1;
  for (i = nr - 1; i >= mb; i--) {
    d0 = nounit ? sa * A[offsetA + i * (ea1 + ea2)] : su;
    for (j = 0; j < nc; j++) {
      pb = offsetB + i * eb1 + j * eb2;
      temp = d0 * (sb * B[pb]);
      if (desc) {
        pa = offsetA + i * ea1 + (i - 1) * ea2;
        pb0 = offsetB + (i - 1) * eb1 + j * eb2;
      } else {
        pa = offsetA + i * ea1;
        pb0 = offsetB + j * eb2;
      }
      for (l = 0; l < i; l++) {
        temp += sa * A[pa] * (sb * B[pb0]);
        pa += sta;
        pb0 += stb;
      }
      if (zmode !== 0 && temp === 0) {
        temp = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i, j);
      }
      B[pb] = sc * temp;
    }
  }
  for (i0 = mb - 4; i0 >= 0; i0 -= 4) {
    pd = offsetA + i0 * ea1 + i0 * ea2;
    t01 = sa * A[pd + ea1];
    t02 = sa * A[pd + 2 * ea1];
    t03 = sa * A[pd + 3 * ea1];
    t12 = sa * A[pd + 2 * ea1 + ea2];
    t13 = sa * A[pd + 3 * ea1 + ea2];
    t23 = sa * A[pd + 3 * ea1 + 2 * ea2];
    if (nounit) {
      d0 = sa * A[pd];
      d1 = sa * A[pd + ea1 + ea2];
      d2 = sa * A[pd + 2 * (ea1 + ea2)];
      d3 = sa * A[pd + 3 * (ea1 + ea2)];
    } else {
      d0 = su;
      d1 = su;
      d2 = su;
      d3 = su;
    }
    n4 = desc ? i0 - 1 : 0;
    len = i0;
    X = A;
    px = offsetA + i0 * ea1 + n4 * ea2;
    xs1 = ea1;
    xs2 = sta;
    sx = 1;
    if (sa !== 1) {
      if (len <= KS2) {
        stripScale(len, sa, A, ea1, sta, px);
        X = PS2;
        px = 0;
        xs1 = 1;
        xs2 = 4;
      } else {
        sx = sa;
      }
    }
    for (j = 0; j < nb4; j += 4) {
      pb = offsetB + i0 * eb1 + j * eb2;
      pw = pb;
      b00 = sb * B[pw];
      b10 = sb * B[pw + eb1];
      b20 = sb * B[pw + 2 * eb1];
      b30 = sb * B[pw + 3 * eb1];
      pw += eb2;
      b01 = sb * B[pw];
      b11 = sb * B[pw + eb1];
      b21 = sb * B[pw + 2 * eb1];
      b31 = sb * B[pw + 3 * eb1];
      pw += eb2;
      b02 = sb * B[pw];
      b12 = sb * B[pw + eb1];
      b22 = sb * B[pw + 2 * eb1];
      b32 = sb * B[pw + 3 * eb1];
      pw += eb2;
      b03 = sb * B[pw];
      b13 = sb * B[pw + eb1];
      b23 = sb * B[pw + 2 * eb1];
      b33 = sb * B[pw + 3 * eb1];
      c00 = d0 * b00;
      c01 = d0 * b01;
      c02 = d0 * b02;
      c03 = d0 * b03;
      c10 = d1 * b10;
      c11 = d1 * b11;
      c12 = d1 * b12;
      c13 = d1 * b13;
      c20 = d2 * b20;
      c21 = d2 * b21;
      c22 = d2 * b22;
      c23 = d2 * b23;
      c30 = d3 * b30;
      c31 = d3 * b31;
      c32 = d3 * b32;
      c33 = d3 * b33;
      if (desc) {
        c10 += t01 * b00;
        c11 += t01 * b01;
        c12 += t01 * b02;
        c13 += t01 * b03;
        c20 += t12 * b10;
        c21 += t12 * b11;
        c22 += t12 * b12;
        c23 += t12 * b13;
        c20 += t02 * b00;
        c21 += t02 * b01;
        c22 += t02 * b02;
        c23 += t02 * b03;
        c30 += t23 * b20;
        c31 += t23 * b21;
        c32 += t23 * b22;
        c33 += t23 * b23;
        c30 += t13 * b10;
        c31 += t13 * b11;
        c32 += t13 * b12;
        c33 += t13 * b13;
        c30 += t03 * b00;
        c31 += t03 * b01;
        c32 += t03 * b02;
        c33 += t03 * b03;
      }
      pa0 = px;
      pa1 = pa0 + xs1;
      pa2 = pa1 + xs1;
      pa3 = pa2 + xs1;
      pb0 = offsetB + n4 * eb1 + j * eb2;
      pb1 = pb0 + eb2;
      pb2 = pb1 + eb2;
      pb3 = pb2 + eb2;
      if (sx === 1 && sb === 1) {
        for (l = 0; l < len; l++) {
          a0 = X[pa0];
          a1 = X[pa1];
          a2 = X[pa2];
          a3 = X[pa3];
          e0 = B[pb0];
          e1 = B[pb1];
          e2 = B[pb2];
          e3 = B[pb3];
          c00 += a0 * e0;
          c10 += a1 * e0;
          c20 += a2 * e0;
          c30 += a3 * e0;
          c01 += a0 * e1;
          c11 += a1 * e1;
          c21 += a2 * e1;
          c31 += a3 * e1;
          c02 += a0 * e2;
          c12 += a1 * e2;
          c22 += a2 * e2;
          c32 += a3 * e2;
          c03 += a0 * e3;
          c13 += a1 * e3;
          c23 += a2 * e3;
          c33 += a3 * e3;
          pa0 += xs2;
          pa1 += xs2;
          pa2 += xs2;
          pa3 += xs2;
          pb0 += stb;
          pb1 += stb;
          pb2 += stb;
          pb3 += stb;
        }
      } else if (sx === 1) {
        for (l = 0; l < len; l++) {
          a0 = X[pa0];
          a1 = X[pa1];
          a2 = X[pa2];
          a3 = X[pa3];
          e0 = sb * B[pb0];
          e1 = sb * B[pb1];
          e2 = sb * B[pb2];
          e3 = sb * B[pb3];
          c00 += a0 * e0;
          c10 += a1 * e0;
          c20 += a2 * e0;
          c30 += a3 * e0;
          c01 += a0 * e1;
          c11 += a1 * e1;
          c21 += a2 * e1;
          c31 += a3 * e1;
          c02 += a0 * e2;
          c12 += a1 * e2;
          c22 += a2 * e2;
          c32 += a3 * e2;
          c03 += a0 * e3;
          c13 += a1 * e3;
          c23 += a2 * e3;
          c33 += a3 * e3;
          pa0 += xs2;
          pa1 += xs2;
          pa2 += xs2;
          pa3 += xs2;
          pb0 += stb;
          pb1 += stb;
          pb2 += stb;
          pb3 += stb;
        }
      } else {
        for (l = 0; l < len; l++) {
          a0 = sx * X[pa0];
          a1 = sx * X[pa1];
          a2 = sx * X[pa2];
          a3 = sx * X[pa3];
          e0 = B[pb0];
          e1 = B[pb1];
          e2 = B[pb2];
          e3 = B[pb3];
          c00 += a0 * e0;
          c10 += a1 * e0;
          c20 += a2 * e0;
          c30 += a3 * e0;
          c01 += a0 * e1;
          c11 += a1 * e1;
          c21 += a2 * e1;
          c31 += a3 * e1;
          c02 += a0 * e2;
          c12 += a1 * e2;
          c22 += a2 * e2;
          c32 += a3 * e2;
          c03 += a0 * e3;
          c13 += a1 * e3;
          c23 += a2 * e3;
          c33 += a3 * e3;
          pa0 += xs2;
          pa1 += xs2;
          pa2 += xs2;
          pa3 += xs2;
          pb0 += stb;
          pb1 += stb;
          pb2 += stb;
          pb3 += stb;
        }
      }
      if (!desc) {
        c10 += t01 * b00;
        c11 += t01 * b01;
        c12 += t01 * b02;
        c13 += t01 * b03;
        c20 += t02 * b00;
        c21 += t02 * b01;
        c22 += t02 * b02;
        c23 += t02 * b03;
        c20 += t12 * b10;
        c21 += t12 * b11;
        c22 += t12 * b12;
        c23 += t12 * b13;
        c30 += t03 * b00;
        c31 += t03 * b01;
        c32 += t03 * b02;
        c33 += t03 * b03;
        c30 += t13 * b10;
        c31 += t13 * b11;
        c32 += t13 * b12;
        c33 += t13 * b13;
        c30 += t23 * b20;
        c31 += t23 * b21;
        c32 += t23 * b22;
        c33 += t23 * b23;
      }
      if (zmode !== 0) {
        if (c00 === 0) {
          c00 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0, j);
        }
        if (c10 === 0) {
          c10 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 1, j);
        }
        if (c20 === 0) {
          c20 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 2, j);
        }
        if (c30 === 0) {
          c30 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 3, j);
        }
        if (c01 === 0) {
          c01 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0, j + 1);
        }
        if (c11 === 0) {
          c11 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 1, j + 1);
        }
        if (c21 === 0) {
          c21 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 2, j + 1);
        }
        if (c31 === 0) {
          c31 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 3, j + 1);
        }
        if (c02 === 0) {
          c02 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0, j + 2);
        }
        if (c12 === 0) {
          c12 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 1, j + 2);
        }
        if (c22 === 0) {
          c22 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 2, j + 2);
        }
        if (c32 === 0) {
          c32 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 3, j + 2);
        }
        if (c03 === 0) {
          c03 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0, j + 3);
        }
        if (c13 === 0) {
          c13 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 1, j + 3);
        }
        if (c23 === 0) {
          c23 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 2, j + 3);
        }
        if (c33 === 0) {
          c33 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 3, j + 3);
        }
      }
      pw = pb;
      B[pw] = sc * c00;
      B[pw + eb1] = sc * c10;
      B[pw + 2 * eb1] = sc * c20;
      B[pw + 3 * eb1] = sc * c30;
      pw += eb2;
      B[pw] = sc * c01;
      B[pw + eb1] = sc * c11;
      B[pw + 2 * eb1] = sc * c21;
      B[pw + 3 * eb1] = sc * c31;
      pw += eb2;
      B[pw] = sc * c02;
      B[pw + eb1] = sc * c12;
      B[pw + 2 * eb1] = sc * c22;
      B[pw + 3 * eb1] = sc * c32;
      pw += eb2;
      B[pw] = sc * c03;
      B[pw + eb1] = sc * c13;
      B[pw + 2 * eb1] = sc * c23;
      B[pw + 3 * eb1] = sc * c33;
    }
    for (j = nb4; j < nc; j++) {
      pb = offsetB + i0 * eb1 + j * eb2;
      b00 = sb * B[pb];
      b10 = sb * B[pb + eb1];
      b20 = sb * B[pb + 2 * eb1];
      b30 = sb * B[pb + 3 * eb1];
      c00 = d0 * b00;
      c10 = d1 * b10;
      c20 = d2 * b20;
      c30 = d3 * b30;
      if (desc) {
        c10 += t01 * b00;
        c20 += t12 * b10;
        c20 += t02 * b00;
        c30 += t23 * b20;
        c30 += t13 * b10;
        c30 += t03 * b00;
      }
      pa0 = px;
      pa1 = pa0 + xs1;
      pa2 = pa1 + xs1;
      pa3 = pa2 + xs1;
      pb0 = offsetB + n4 * eb1 + j * eb2;
      for (l = 0; l < len; l++) {
        e0 = sb * B[pb0];
        c00 += sx * X[pa0] * e0;
        c10 += sx * X[pa1] * e0;
        c20 += sx * X[pa2] * e0;
        c30 += sx * X[pa3] * e0;
        pa0 += xs2;
        pa1 += xs2;
        pa2 += xs2;
        pa3 += xs2;
        pb0 += stb;
      }
      if (!desc) {
        c10 += t01 * b00;
        c20 += t02 * b00;
        c20 += t12 * b10;
        c30 += t03 * b00;
        c30 += t13 * b10;
        c30 += t23 * b20;
      }
      if (zmode !== 0) {
        if (c00 === 0) {
          c00 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0, j);
        }
        if (c10 === 0) {
          c10 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 1, j);
        }
        if (c20 === 0) {
          c20 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 2, j);
        }
        if (c30 === 0) {
          c30 = refEntry(zmode, sb, flip, sa, su, nounit, eup, desc, nr, A, ea1, ea2, offsetA, B, eb1, eb2, offsetB, i0 + 3, j);
        }
      }
      B[pb] = sc * c00;
      B[pb + eb1] = sc * c10;
      B[pb + 2 * eb1] = sc * c20;
      B[pb + 3 * eb1] = sc * c30;
    }
  }
  return B;
}
var base_default87 = dtrmm;

// ../../../../../blahpack/lib/lapack/dlarfb/lib/base.js
function dlarfb(side, trans, direct, storev, M5, N, K, V, strideV1, strideV2, offsetV, T, strideT1, strideT2, offsetT, C, strideC1, strideC2, offsetC, WORK, strideWork1, strideWork2, offsetWork) {
  let i, j;
  let transt;
  if (M5 <= 0 || N <= 0) {
    return C;
  }
  if (trans === "no-transpose") {
    transt = "transpose";
  } else {
    transt = "no-transpose";
  }
  if (storev === "columnwise") {
    if (direct === "forward") {
      if (side === "left") {
        for (j = 0; j < K; j++) {
          base_default52(N, C, strideC2, offsetC + j * strideC1, WORK, strideWork1, offsetWork + j * strideWork2);
        }
        base_default87("right", "lower", "no-transpose", "unit", N, K, 1, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
        if (M5 > K) {
          base_default86("transpose", "no-transpose", N, K, M5 - K, 1, C, strideC1, strideC2, offsetC + K * strideC1, V, strideV1, strideV2, offsetV + K * strideV1, 1, WORK, strideWork1, strideWork2, offsetWork);
        }
        base_default87("right", "upper", transt, "non-unit", N, K, 1, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
        if (M5 > K) {
          base_default86("no-transpose", "transpose", M5 - K, N, K, -1, V, strideV1, strideV2, offsetV + K * strideV1, WORK, strideWork1, strideWork2, offsetWork, 1, C, strideC1, strideC2, offsetC + K * strideC1);
        }
        base_default87("right", "lower", "transpose", "unit", N, K, 1, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
        for (j = 0; j < K; j++) {
          for (i = 0; i < N; i++) {
            C[offsetC + j * strideC1 + i * strideC2] -= WORK[offsetWork + i * strideWork1 + j * strideWork2];
          }
        }
      } else if (side === "right") {
        for (j = 0; j < K; j++) {
          base_default52(M5, C, strideC1, offsetC + j * strideC2, WORK, strideWork1, offsetWork + j * strideWork2);
        }
        base_default87("right", "lower", "no-transpose", "unit", M5, K, 1, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
        if (N > K) {
          base_default86("no-transpose", "no-transpose", M5, K, N - K, 1, C, strideC1, strideC2, offsetC + K * strideC2, V, strideV1, strideV2, offsetV + K * strideV1, 1, WORK, strideWork1, strideWork2, offsetWork);
        }
        base_default87("right", "upper", trans, "non-unit", M5, K, 1, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
        if (N > K) {
          base_default86("no-transpose", "transpose", M5, N - K, K, -1, WORK, strideWork1, strideWork2, offsetWork, V, strideV1, strideV2, offsetV + K * strideV1, 1, C, strideC1, strideC2, offsetC + K * strideC2);
        }
        base_default87("right", "lower", "transpose", "unit", M5, K, 1, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
        for (j = 0; j < K; j++) {
          for (i = 0; i < M5; i++) {
            C[offsetC + i * strideC1 + j * strideC2] -= WORK[offsetWork + i * strideWork1 + j * strideWork2];
          }
        }
      }
    } else if (side === "left") {
      for (j = 0; j < K; j++) {
        base_default52(N, C, strideC2, offsetC + (M5 - K + j) * strideC1, WORK, strideWork1, offsetWork + j * strideWork2);
      }
      base_default87("right", "upper", "no-transpose", "unit", N, K, 1, V, strideV1, strideV2, offsetV + (M5 - K) * strideV1, WORK, strideWork1, strideWork2, offsetWork);
      if (M5 > K) {
        base_default86("transpose", "no-transpose", N, K, M5 - K, 1, C, strideC1, strideC2, offsetC, V, strideV1, strideV2, offsetV, 1, WORK, strideWork1, strideWork2, offsetWork);
      }
      base_default87("right", "lower", transt, "non-unit", N, K, 1, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
      if (M5 > K) {
        base_default86("no-transpose", "transpose", M5 - K, N, K, -1, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork, 1, C, strideC1, strideC2, offsetC);
      }
      base_default87("right", "upper", "transpose", "unit", N, K, 1, V, strideV1, strideV2, offsetV + (M5 - K) * strideV1, WORK, strideWork1, strideWork2, offsetWork);
      for (j = 0; j < K; j++) {
        for (i = 0; i < N; i++) {
          C[offsetC + (M5 - K + j) * strideC1 + i * strideC2] -= WORK[offsetWork + i * strideWork1 + j * strideWork2];
        }
      }
    } else if (side === "right") {
      for (j = 0; j < K; j++) {
        base_default52(M5, C, strideC1, offsetC + (N - K + j) * strideC2, WORK, strideWork1, offsetWork + j * strideWork2);
      }
      base_default87("right", "upper", "no-transpose", "unit", M5, K, 1, V, strideV1, strideV2, offsetV + (N - K) * strideV1, WORK, strideWork1, strideWork2, offsetWork);
      if (N > K) {
        base_default86("no-transpose", "no-transpose", M5, K, N - K, 1, C, strideC1, strideC2, offsetC, V, strideV1, strideV2, offsetV, 1, WORK, strideWork1, strideWork2, offsetWork);
      }
      base_default87("right", "lower", trans, "non-unit", M5, K, 1, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
      if (N > K) {
        base_default86("no-transpose", "transpose", M5, N - K, K, -1, WORK, strideWork1, strideWork2, offsetWork, V, strideV1, strideV2, offsetV, 1, C, strideC1, strideC2, offsetC);
      }
      base_default87("right", "upper", "transpose", "unit", M5, K, 1, V, strideV1, strideV2, offsetV + (N - K) * strideV1, WORK, strideWork1, strideWork2, offsetWork);
      for (j = 0; j < K; j++) {
        for (i = 0; i < M5; i++) {
          C[offsetC + i * strideC1 + (N - K + j) * strideC2] -= WORK[offsetWork + i * strideWork1 + j * strideWork2];
        }
      }
    }
  } else if (direct === "forward") {
    if (side === "left") {
      for (j = 0; j < K; j++) {
        base_default52(N, C, strideC2, offsetC + j * strideC1, WORK, strideWork1, offsetWork + j * strideWork2);
      }
      base_default87("right", "upper", "transpose", "unit", N, K, 1, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
      if (M5 > K) {
        base_default86("transpose", "transpose", N, K, M5 - K, 1, C, strideC1, strideC2, offsetC + K * strideC1, V, strideV1, strideV2, offsetV + K * strideV2, 1, WORK, strideWork1, strideWork2, offsetWork);
      }
      base_default87("right", "upper", transt, "non-unit", N, K, 1, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
      if (M5 > K) {
        base_default86("transpose", "transpose", M5 - K, N, K, -1, V, strideV1, strideV2, offsetV + K * strideV2, WORK, strideWork1, strideWork2, offsetWork, 1, C, strideC1, strideC2, offsetC + K * strideC1);
      }
      base_default87("right", "upper", "no-transpose", "unit", N, K, 1, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
      for (j = 0; j < K; j++) {
        for (i = 0; i < N; i++) {
          C[offsetC + j * strideC1 + i * strideC2] -= WORK[offsetWork + i * strideWork1 + j * strideWork2];
        }
      }
    } else if (side === "right") {
      for (j = 0; j < K; j++) {
        base_default52(M5, C, strideC1, offsetC + j * strideC2, WORK, strideWork1, offsetWork + j * strideWork2);
      }
      base_default87("right", "upper", "transpose", "unit", M5, K, 1, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
      if (N > K) {
        base_default86("no-transpose", "transpose", M5, K, N - K, 1, C, strideC1, strideC2, offsetC + K * strideC2, V, strideV1, strideV2, offsetV + K * strideV2, 1, WORK, strideWork1, strideWork2, offsetWork);
      }
      base_default87("right", "upper", trans, "non-unit", M5, K, 1, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
      if (N > K) {
        base_default86("no-transpose", "no-transpose", M5, N - K, K, -1, WORK, strideWork1, strideWork2, offsetWork, V, strideV1, strideV2, offsetV + K * strideV2, 1, C, strideC1, strideC2, offsetC + K * strideC2);
      }
      base_default87("right", "upper", "no-transpose", "unit", M5, K, 1, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork);
      for (j = 0; j < K; j++) {
        for (i = 0; i < M5; i++) {
          C[offsetC + i * strideC1 + j * strideC2] -= WORK[offsetWork + i * strideWork1 + j * strideWork2];
        }
      }
    }
  } else if (side === "left") {
    for (j = 0; j < K; j++) {
      base_default52(N, C, strideC2, offsetC + (M5 - K + j) * strideC1, WORK, strideWork1, offsetWork + j * strideWork2);
    }
    base_default87("right", "lower", "transpose", "unit", N, K, 1, V, strideV1, strideV2, offsetV + (M5 - K) * strideV2, WORK, strideWork1, strideWork2, offsetWork);
    if (M5 > K) {
      base_default86("transpose", "transpose", N, K, M5 - K, 1, C, strideC1, strideC2, offsetC, V, strideV1, strideV2, offsetV, 1, WORK, strideWork1, strideWork2, offsetWork);
    }
    base_default87("right", "lower", transt, "non-unit", N, K, 1, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
    if (M5 > K) {
      base_default86("transpose", "transpose", M5 - K, N, K, -1, V, strideV1, strideV2, offsetV, WORK, strideWork1, strideWork2, offsetWork, 1, C, strideC1, strideC2, offsetC);
    }
    base_default87("right", "lower", "no-transpose", "unit", N, K, 1, V, strideV1, strideV2, offsetV + (M5 - K) * strideV2, WORK, strideWork1, strideWork2, offsetWork);
    for (j = 0; j < K; j++) {
      for (i = 0; i < N; i++) {
        C[offsetC + (M5 - K + j) * strideC1 + i * strideC2] -= WORK[offsetWork + i * strideWork1 + j * strideWork2];
      }
    }
  } else if (side === "right") {
    for (j = 0; j < K; j++) {
      base_default52(M5, C, strideC1, offsetC + (N - K + j) * strideC2, WORK, strideWork1, offsetWork + j * strideWork2);
    }
    base_default87("right", "lower", "transpose", "unit", M5, K, 1, V, strideV1, strideV2, offsetV + (N - K) * strideV2, WORK, strideWork1, strideWork2, offsetWork);
    if (N > K) {
      base_default86("no-transpose", "transpose", M5, K, N - K, 1, C, strideC1, strideC2, offsetC, V, strideV1, strideV2, offsetV, 1, WORK, strideWork1, strideWork2, offsetWork);
    }
    base_default87("right", "lower", trans, "non-unit", M5, K, 1, T, strideT1, strideT2, offsetT, WORK, strideWork1, strideWork2, offsetWork);
    if (N > K) {
      base_default86("no-transpose", "no-transpose", M5, N - K, K, -1, WORK, strideWork1, strideWork2, offsetWork, V, strideV1, strideV2, offsetV, 1, C, strideC1, strideC2, offsetC);
    }
    base_default87("right", "lower", "no-transpose", "unit", M5, K, 1, V, strideV1, strideV2, offsetV + (N - K) * strideV2, WORK, strideWork1, strideWork2, offsetWork);
    for (j = 0; j < K; j++) {
      for (i = 0; i < M5; i++) {
        C[offsetC + i * strideC1 + (N - K + j) * strideC2] -= WORK[offsetWork + i * strideWork1 + j * strideWork2];
      }
    }
  }
  return C;
}
var base_default88 = dlarfb;

// ../../../../../blahpack/lib/lapack/dlacpy/lib/base.js
function dlacpy(uplo, M5, N, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB) {
  let da0, db0, i, j;
  if (uplo === "upper") {
    for (j = 0; j < N; j++) {
      da0 = offsetA + j * strideA2;
      db0 = offsetB + j * strideB2;
      for (i = 0; i <= j && i < M5; i++) {
        B[db0 + i * strideB1] = A[da0 + i * strideA1];
      }
    }
  } else if (uplo === "lower") {
    for (j = 0; j < N; j++) {
      da0 = offsetA + j * strideA2;
      db0 = offsetB + j * strideB2;
      for (i = j; i < M5; i++) {
        B[db0 + i * strideB1] = A[da0 + i * strideA1];
      }
    }
  } else {
    for (j = 0; j < N; j++) {
      da0 = offsetA + j * strideA2;
      db0 = offsetB + j * strideB2;
      for (i = 0; i < M5; i++) {
        B[db0 + i * strideB1] = A[da0 + i * strideA1];
      }
    }
  }
  return B;
}
var base_default89 = dlacpy;

// ../../../../../blahpack/lib/lapack/dlarft/lib/base.js
function dlarft(direct, storev, N, K, V, strideV1, strideV2, offsetV, TAU, strideTAU, offsetTAU, T, strideT1, strideT2, offsetT) {
  let dirf, colv, KL, L, i, j;
  if (N === 0 || K === 0) {
    return T;
  }
  if (N === 1 || K === 1) {
    T[offsetT] = TAU[offsetTAU];
    return T;
  }
  L = Math.floor(K / 2);
  KL = K - L;
  dirf = direct === "forward";
  colv = storev === "columnwise";
  if (dirf && colv) {
    dlarft(direct, storev, N, L, V, strideV1, strideV2, offsetV, TAU, strideTAU, offsetTAU, T, strideT1, strideT2, offsetT);
    dlarft(direct, storev, N - L, KL, V, strideV1, strideV2, offsetV + L * strideV1 + L * strideV2, TAU, strideTAU, offsetTAU + L * strideTAU, T, strideT1, strideT2, offsetT + L * strideT1 + L * strideT2);
    for (j = 0; j < L; j++) {
      for (i = 0; i < KL; i++) {
        T[offsetT + j * strideT1 + (L + i) * strideT2] = V[offsetV + (L + i) * strideV1 + j * strideV2];
      }
    }
    base_default87("right", "lower", "no-transpose", "unit", L, KL, 1, V, strideV1, strideV2, offsetV + L * strideV1 + L * strideV2, T, strideT1, strideT2, offsetT + L * strideT2);
    base_default86("transpose", "no-transpose", L, KL, N - K, 1, V, strideV1, strideV2, offsetV + K * strideV1, V, strideV1, strideV2, offsetV + K * strideV1 + L * strideV2, 1, T, strideT1, strideT2, offsetT + L * strideT2);
    base_default87("left", "upper", "no-transpose", "non-unit", L, KL, -1, T, strideT1, strideT2, offsetT, T, strideT1, strideT2, offsetT + L * strideT2);
    base_default87("right", "upper", "no-transpose", "non-unit", L, KL, 1, T, strideT1, strideT2, offsetT + L * strideT1 + L * strideT2, T, strideT1, strideT2, offsetT + L * strideT2);
  } else if (dirf) {
    dlarft(direct, storev, N, L, V, strideV1, strideV2, offsetV, TAU, strideTAU, offsetTAU, T, strideT1, strideT2, offsetT);
    dlarft(direct, storev, N - L, KL, V, strideV1, strideV2, offsetV + L * strideV1 + L * strideV2, TAU, strideTAU, offsetTAU + L * strideTAU, T, strideT1, strideT2, offsetT + L * strideT1 + L * strideT2);
    base_default89("all", L, KL, V, strideV1, strideV2, offsetV + L * strideV2, T, strideT1, strideT2, offsetT + L * strideT2);
    base_default87("right", "upper", "transpose", "unit", L, KL, 1, V, strideV1, strideV2, offsetV + L * strideV1 + L * strideV2, T, strideT1, strideT2, offsetT + L * strideT2);
    base_default86("no-transpose", "transpose", L, KL, N - K, 1, V, strideV1, strideV2, offsetV + K * strideV2, V, strideV1, strideV2, offsetV + L * strideV1 + K * strideV2, 1, T, strideT1, strideT2, offsetT + L * strideT2);
    base_default87("left", "upper", "no-transpose", "non-unit", L, KL, -1, T, strideT1, strideT2, offsetT, T, strideT1, strideT2, offsetT + L * strideT2);
    base_default87("right", "upper", "no-transpose", "non-unit", L, KL, 1, T, strideT1, strideT2, offsetT + L * strideT1 + L * strideT2, T, strideT1, strideT2, offsetT + L * strideT2);
  } else if (colv) {
    dlarft(direct, storev, N - L, KL, V, strideV1, strideV2, offsetV, TAU, strideTAU, offsetTAU, T, strideT1, strideT2, offsetT);
    dlarft(direct, storev, N, L, V, strideV1, strideV2, offsetV + KL * strideV2, TAU, strideTAU, offsetTAU + KL * strideTAU, T, strideT1, strideT2, offsetT + KL * strideT1 + KL * strideT2);
    for (j = 0; j < KL; j++) {
      for (i = 0; i < L; i++) {
        T[offsetT + (KL + i) * strideT1 + j * strideT2] = V[offsetV + (N - K + j) * strideV1 + (KL + i) * strideV2];
      }
    }
    base_default87("right", "upper", "no-transpose", "unit", L, KL, 1, V, strideV1, strideV2, offsetV + (N - K) * strideV1, T, strideT1, strideT2, offsetT + KL * strideT1);
    base_default86("transpose", "no-transpose", L, KL, N - K, 1, V, strideV1, strideV2, offsetV + KL * strideV2, V, strideV1, strideV2, offsetV, 1, T, strideT1, strideT2, offsetT + KL * strideT1);
    base_default87("left", "lower", "no-transpose", "non-unit", L, KL, -1, T, strideT1, strideT2, offsetT + KL * strideT1 + KL * strideT2, T, strideT1, strideT2, offsetT + KL * strideT1);
    base_default87("right", "lower", "no-transpose", "non-unit", L, KL, 1, T, strideT1, strideT2, offsetT, T, strideT1, strideT2, offsetT + KL * strideT1);
  } else {
    dlarft(direct, storev, N - L, KL, V, strideV1, strideV2, offsetV, TAU, strideTAU, offsetTAU, T, strideT1, strideT2, offsetT);
    dlarft(direct, storev, N, L, V, strideV1, strideV2, offsetV + KL * strideV1, TAU, strideTAU, offsetTAU + KL * strideTAU, T, strideT1, strideT2, offsetT + KL * strideT1 + KL * strideT2);
    base_default89("all", L, KL, V, strideV1, strideV2, offsetV + KL * strideV1 + (N - K) * strideV2, T, strideT1, strideT2, offsetT + KL * strideT1);
    base_default87("right", "lower", "transpose", "unit", L, KL, 1, V, strideV1, strideV2, offsetV + (N - K) * strideV2, T, strideT1, strideT2, offsetT + KL * strideT1);
    base_default86("no-transpose", "transpose", L, KL, N - K, 1, V, strideV1, strideV2, offsetV + KL * strideV1, V, strideV1, strideV2, offsetV, 1, T, strideT1, strideT2, offsetT + KL * strideT1);
    base_default87("left", "lower", "no-transpose", "non-unit", L, KL, -1, T, strideT1, strideT2, offsetT + KL * strideT1 + KL * strideT2, T, strideT1, strideT2, offsetT + KL * strideT1);
    base_default87("right", "lower", "no-transpose", "non-unit", L, KL, 1, T, strideT1, strideT2, offsetT, T, strideT1, strideT2, offsetT + KL * strideT1);
  }
  return T;
}
var base_default90 = dlarft;

// ../../../../../blahpack/lib/lapack/dgeqrf/lib/base.js
function dgeqrf(M5, N, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork) {
  let nx, ldwork, nbmin, iws, nb, ib, i;
  const K = Math.min(M5, N);
  if (K === 0) {
    return 0;
  }
  const lwork = Math.floor((WORK.length - offsetWork) / Math.abs(strideWork));
  nb = base_default34(1, "DGEQRF", " ", M5, N, -1, -1);
  nbmin = 2;
  nx = 0;
  iws = N;
  ldwork = N;
  if (nb > 1 && nb < K) {
    nx = Math.max(0, base_default34(3, "DGEQRF", " ", M5, N, -1, -1));
    if (nx < K) {
      iws = ldwork * nb;
      if (lwork < iws) {
        nb = Math.floor(lwork / ldwork);
        nbmin = Math.max(2, base_default34(2, "DGEQRF", " ", M5, N, -1, -1));
      }
    }
  }
  if (nb >= nbmin && nb < K && nx < K) {
    i = 0;
    while (i <= K - 1 - nx) {
      ib = Math.min(K - i, nb);
      base_default85(M5 - i, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, WORK, strideWork, offsetWork);
      if (i + ib < N) {
        base_default90("forward", "columnwise", M5 - i, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, WORK, strideWork, strideWork * ldwork, offsetWork);
        base_default88("left", "transpose", "forward", "columnwise", M5 - i, N - i - ib, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, WORK, strideWork, strideWork * ldwork, offsetWork, A, strideA1, strideA2, offsetA + i * strideA1 + (i + ib) * strideA2, WORK, strideWork, strideWork * ldwork, offsetWork + ib * strideWork);
      }
      i += nb;
    }
  } else {
    i = 0;
  }
  if (i <= K - 1) {
    base_default85(M5 - i, N - i, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, WORK, strideWork, offsetWork);
  }
  return 0;
}
var base_default91 = dgeqrf;

// ../../../../../blahpack/lib/lapack/dgelq2/lib/base.js
function dgelq2(M5, N, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork) {
  let aii, i;
  const K = Math.min(M5, N);
  for (i = 0; i < K; i++) {
    aii = offsetA + i * strideA1 + i * strideA2;
    base_default79(N - i, A, aii, A, strideA2, offsetA + i * strideA1 + Math.min(i + 1, N - 1) * strideA2, TAU, offsetTAU + i * strideTAU);
    if (i < M5 - 1) {
      base_default84(
        "right",
        M5 - i - 1,
        // number of rows of sub-matrix
        N - i,
        // number of columns of sub-matrix
        A,
        strideA2,
        aii,
        // v = row i from col i onward, stride along columns
        TAU[offsetTAU + i * strideTAU],
        // tau is a plain scalar
        A,
        strideA1,
        strideA2,
        offsetA + (i + 1) * strideA1 + i * strideA2,
        // C = A(i+1, i)
        WORK,
        strideWork,
        offsetWork
      );
    }
  }
  return 0;
}
var base_default92 = dgelq2;

// ../../../../../blahpack/lib/lapack/dgelqf/lib/base.js
function dgelqf(M5, N, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, WORK, strideWork, offsetWork) {
  let nx, ldwork, nbmin, iws, nb, ib, i;
  const K = Math.min(M5, N);
  if (K === 0) {
    return 0;
  }
  const lwork = Math.floor((WORK.length - offsetWork) / Math.abs(strideWork));
  nb = base_default34(1, "DGELQF", " ", M5, N, -1, -1);
  nbmin = 2;
  nx = 0;
  iws = M5;
  ldwork = M5;
  if (nb > 1 && nb < K) {
    nx = Math.max(0, base_default34(3, "DGELQF", " ", M5, N, -1, -1));
    if (nx < K) {
      iws = ldwork * nb;
      if (lwork < iws) {
        nb = Math.floor(lwork / ldwork);
        nbmin = Math.max(2, base_default34(2, "DGELQF", " ", M5, N, -1, -1));
      }
    }
  }
  if (nb >= nbmin && nb < K && nx < K) {
    i = 0;
    while (i <= K - 1 - nx) {
      ib = Math.min(K - i, nb);
      base_default92(ib, N - i, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, WORK, strideWork, offsetWork);
      if (i + ib < M5) {
        base_default90("forward", "rowwise", N - i, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, WORK, strideWork, strideWork * ldwork, offsetWork);
        base_default88("right", "no-transpose", "forward", "rowwise", M5 - i - ib, N - i, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, WORK, strideWork, strideWork * ldwork, offsetWork, A, strideA1, strideA2, offsetA + (i + ib) * strideA1 + i * strideA2, WORK, strideWork, strideWork * ldwork, offsetWork + ib * strideWork);
      }
      i += nb;
    }
  } else {
    i = 0;
  }
  if (i <= K - 1) {
    base_default92(M5 - i, N - i, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, WORK, strideWork, offsetWork);
  }
  return 0;
}
var base_default93 = dgelqf;

// ../../../../../blahpack/lib/lapack/dorm2r/lib/base.js
function dorm2r(side, trans, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork) {
  let mi = NaN, ni = NaN, ic = NaN, jc = NaN, i1, i2, i3, i;
  if (M5 === 0 || N === 0 || K === 0) {
    return 0;
  }
  const left = side === "left";
  const notran = trans === "no-transpose";
  if (left && !notran || !left && notran) {
    i1 = 0;
    i2 = K;
    i3 = 1;
  } else {
    i1 = K - 1;
    i2 = -1;
    i3 = -1;
  }
  if (left) {
    ni = N;
    jc = 0;
  } else {
    mi = M5;
    ic = 0;
  }
  for (i = i1; i !== i2; i += i3) {
    if (left) {
      mi = M5 - i;
      ic = i;
    } else {
      ni = N - i;
      jc = i;
    }
    base_default84(side, mi, ni, A, strideA1, offsetA + i * strideA1 + i * strideA2, TAU[offsetTAU + i * strideTAU], C, strideC1, strideC2, offsetC + ic * strideC1 + jc * strideC2, WORK, strideWork, offsetWork);
  }
  return 0;
}
var base_default94 = dorm2r;

// ../../../../../blahpack/lib/lapack/dormqr/lib/base.js
var NBMAX3 = 64;
var LDT3 = NBMAX3 + 1;
var TSIZE3 = LDT3 * NBMAX3;
function dormqr(side, trans, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork) {
  let nw, nq, mi = NaN, ni = NaN, ic = NaN, jc = NaN, ib, i1, i2, i3, i;
  const left = side === "left";
  const notran = trans === "no-transpose";
  if (left) {
    nq = M5;
    nw = Math.max(1, N);
  } else {
    nq = N;
    nw = Math.max(1, M5);
  }
  if (M5 === 0 || N === 0 || K === 0) {
    return 0;
  }
  const lwork = Math.floor((WORK.length - offsetWork) / Math.abs(strideWork));
  const opts = side.charAt(0).toUpperCase() + trans.charAt(0).toUpperCase();
  let nb = Math.min(NBMAX3, base_default34(1, "DORMQR", opts, M5, N, K, -1));
  const lwkopt = nw * nb + TSIZE3;
  let nbmin = 2;
  const ldwork = nw;
  if (nb > 1 && nb < K && lwork < lwkopt) {
    nb = Math.trunc((lwork - TSIZE3) / ldwork);
    nbmin = Math.max(2, base_default34(2, "DORMQR", opts, M5, N, K, -1));
  }
  if (nb < nbmin || nb >= K) {
    base_default94(side, trans, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork);
    return 0;
  }
  const T = WORK;
  const offsetT = offsetWork + nw * nb;
  const ldt = LDT3;
  if (left && !notran || !left && notran) {
    i1 = 0;
    i2 = K;
    i3 = nb;
  } else {
    i1 = Math.floor((K - 1) / nb) * nb;
    i2 = -1;
    i3 = -nb;
  }
  if (left) {
    ni = N;
    jc = 0;
  } else {
    mi = M5;
    ic = 0;
  }
  for (i = i1; i3 > 0 ? i < i2 : i > i2; i += i3) {
    ib = Math.min(nb, K - i);
    base_default90("forward", "columnwise", nq - i, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, T, 1, ldt, offsetT);
    if (left) {
      mi = M5 - i;
      ic = i;
    } else {
      ni = N - i;
      jc = i;
    }
    base_default88(side, trans, "forward", "columnwise", mi, ni, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, T, 1, ldt, offsetT, C, strideC1, strideC2, offsetC + ic * strideC1 + jc * strideC2, WORK, 1, ldwork, offsetWork);
  }
  return 0;
}
var base_default95 = dormqr;

// ../../../../../blahpack/lib/lapack/dorml2/lib/base.js
function dorml2(side, trans, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork) {
  let mi = NaN, ni = NaN, ic = NaN, jc = NaN, i1, i2, i3, i;
  if (M5 === 0 || N === 0 || K === 0) {
    return 0;
  }
  const left = side === "left";
  const notran = trans === "no-transpose";
  if (left && notran || !left && !notran) {
    i1 = 0;
    i2 = K;
    i3 = 1;
  } else {
    i1 = K - 1;
    i2 = -1;
    i3 = -1;
  }
  if (left) {
    ni = N;
    jc = 0;
  } else {
    mi = M5;
    ic = 0;
  }
  for (i = i1; i3 > 0 ? i < i2 : i > i2; i += i3) {
    if (left) {
      mi = M5 - i;
      ic = i;
    } else {
      ni = N - i;
      jc = i;
    }
    base_default84(side, mi, ni, A, strideA2, offsetA + i * strideA1 + i * strideA2, TAU[offsetTAU + i * strideTAU], C, strideC1, strideC2, offsetC + ic * strideC1 + jc * strideC2, WORK, strideWork, offsetWork);
  }
  return 0;
}
var base_default96 = dorml2;

// ../../../../../blahpack/lib/lapack/dormlq/lib/base.js
var NBMAX4 = 64;
var LDT4 = NBMAX4 + 1;
var TSIZE4 = LDT4 * NBMAX4;
function dormlq(side, trans, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork) {
  let nw, nb, nq, mi = NaN, ni = NaN, ic = NaN, jc = NaN, ib, i1, i2, i3, i;
  let transt;
  if (M5 === 0 || N === 0 || K === 0) {
    return 0;
  }
  const left = side === "left";
  const notran = trans === "no-transpose";
  if (left) {
    nq = M5;
    nw = Math.max(1, N);
  } else {
    nq = N;
    nw = Math.max(1, M5);
  }
  const lwork = Math.floor((WORK.length - offsetWork) / Math.abs(strideWork));
  const opts = side.charAt(0).toUpperCase() + trans.charAt(0).toUpperCase();
  nb = Math.min(NBMAX4, base_default34(1, "DORMLQ", opts, M5, N, K, -1));
  const lwkopt = nw * nb + TSIZE4;
  let nbmin = 2;
  const ldwork = nw;
  if (nb > 1 && nb < K && lwork < lwkopt) {
    nb = Math.trunc((lwork - TSIZE4) / ldwork);
    nbmin = Math.max(2, base_default34(2, "DORMLQ", opts, M5, N, K, -1));
  }
  if (nb < nbmin || nb >= K) {
    return base_default96(side, trans, M5, N, K, A, strideA1, strideA2, offsetA, TAU, strideTAU, offsetTAU, C, strideC1, strideC2, offsetC, WORK, strideWork, offsetWork);
  }
  const T = WORK;
  const offsetT = offsetWork + nw * nb;
  const ldt = LDT4;
  if (left && notran || !left && !notran) {
    i1 = 0;
    i2 = K;
    i3 = nb;
  } else {
    i1 = Math.floor((K - 1) / nb) * nb;
    i2 = -1;
    i3 = -nb;
  }
  if (left) {
    ni = N;
    jc = 0;
  } else {
    mi = M5;
    ic = 0;
  }
  if (notran) {
    transt = "transpose";
  } else {
    transt = "no-transpose";
  }
  for (i = i1; i3 > 0 ? i < i2 : i > i2; i += i3) {
    ib = Math.min(nb, K - i);
    base_default90("forward", "rowwise", nq - i, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, TAU, strideTAU, offsetTAU + i * strideTAU, T, 1, ldt, offsetT);
    if (left) {
      mi = M5 - i;
      ic = i;
    } else {
      ni = N - i;
      jc = i;
    }
    base_default88(side, transt, "forward", "rowwise", mi, ni, ib, A, strideA1, strideA2, offsetA + i * strideA1 + i * strideA2, T, 1, ldt, offsetT, C, strideC1, strideC2, offsetC + ic * strideC1 + jc * strideC2, WORK, 1, ldwork, offsetWork);
  }
  return 0;
}
var base_default97 = dormlq;

// ../../../../../blahpack/lib/lapack/dlassq/lib/base.js
var TSML4 = Math.pow(2, -511);
var TBIG4 = Math.pow(2, 486);
var SSML4 = Math.pow(2, 537);
var SBIG4 = Math.pow(2, -538);
function dlassq(N, x, strideX, offsetX, scale2, sumsq) {
  let notbig, abig, amed, asml, ymax, ymin, ax, ix, i;
  if (scale2[0] !== scale2[0] || sumsq[0] !== sumsq[0]) {
    return;
  }
  if (sumsq[0] === 0) {
    scale2[0] = 1;
  }
  if (scale2[0] === 0) {
    scale2[0] = 1;
    sumsq[0] = 0;
  }
  if (N <= 0) {
    return;
  }
  notbig = true;
  asml = 0;
  amed = 0;
  abig = 0;
  ix = offsetX;
  for (i = 0; i < N; i++) {
    ax = Math.abs(x[ix]);
    if (ax > TBIG4) {
      abig += ax * SBIG4 * (ax * SBIG4);
      notbig = false;
    } else if (ax < TSML4) {
      if (notbig) {
        asml += ax * SSML4 * (ax * SSML4);
      }
    } else {
      amed += ax * ax;
    }
    ix += strideX;
  }
  if (sumsq[0] > 0) {
    ax = scale2[0] * Math.sqrt(sumsq[0]);
    if (ax > TBIG4) {
      if (scale2[0] > 1) {
        scale2[0] *= SBIG4;
        abig += scale2[0] * (scale2[0] * sumsq[0]);
      } else {
        abig += scale2[0] * (scale2[0] * (SBIG4 * (SBIG4 * sumsq[0])));
      }
    } else if (ax < TSML4) {
      if (notbig) {
        if (scale2[0] < 1) {
          scale2[0] *= SSML4;
          asml += scale2[0] * (scale2[0] * sumsq[0]);
        } else {
          asml += scale2[0] * (scale2[0] * (SSML4 * (SSML4 * sumsq[0])));
        }
      }
    } else {
      amed += scale2[0] * (scale2[0] * sumsq[0]);
    }
  }
  if (abig > 0) {
    if (amed > 0 || amed !== amed) {
      abig += amed * SBIG4 * SBIG4;
    }
    scale2[0] = 1 / SBIG4;
    sumsq[0] = abig;
  } else if (asml > 0) {
    if (amed > 0 || amed !== amed) {
      amed = Math.sqrt(amed);
      asml = Math.sqrt(asml) / SSML4;
      if (asml > amed) {
        ymin = amed;
        ymax = asml;
      } else {
        ymin = asml;
        ymax = amed;
      }
      scale2[0] = 1;
      sumsq[0] = ymax * ymax * (1 + ymin / ymax * (ymin / ymax));
    } else {
      scale2[0] = 1 / SSML4;
      sumsq[0] = asml;
    }
  } else {
    scale2[0] = 1;
    sumsq[0] = amed;
  }
}
var base_default98 = dlassq;

// ../../../../../blahpack/lib/lapack/dlange/lib/base.js
function dlange(norm, M5, N, A, strideA1, strideA2, offsetA, WORK, strideWork, offsetWork) {
  const scaleOut = new Float64Array(1);
  const sumsq = new Float64Array(1);
  let value, scale2, temp, sum, ai, wi, i, j;
  if (M5 === 0 || N === 0) {
    return 0;
  }
  if (norm === "max") {
    value = 0;
    for (j = 0; j < N; j++) {
      ai = offsetA + j * strideA2;
      for (i = 0; i < M5; i++) {
        temp = Math.abs(A[ai]);
        if (value < temp || temp !== temp) {
          value = temp;
        }
        ai += strideA1;
      }
    }
  } else if (norm === "one-norm") {
    value = 0;
    for (j = 0; j < N; j++) {
      sum = 0;
      ai = offsetA + j * strideA2;
      for (i = 0; i < M5; i++) {
        sum += Math.abs(A[ai]);
        ai += strideA1;
      }
      if (value < sum || sum !== sum) {
        value = sum;
      }
    }
  } else if (norm === "inf-norm") {
    for (i = 0; i < M5; i++) {
      wi = offsetWork + i * strideWork;
      WORK[wi] = 0;
    }
    for (j = 0; j < N; j++) {
      ai = offsetA + j * strideA2;
      wi = offsetWork;
      for (i = 0; i < M5; i++) {
        WORK[wi] += Math.abs(A[ai]);
        ai += strideA1;
        wi += strideWork;
      }
    }
    value = 0;
    for (i = 0; i < M5; i++) {
      wi = offsetWork + i * strideWork;
      temp = WORK[wi];
      if (value < temp || temp !== temp) {
        value = temp;
      }
    }
  } else if (norm === "frobenius") {
    scale2 = 0;
    sum = 1;
    for (j = 0; j < N; j++) {
      scaleOut[0] = scale2;
      sumsq[0] = sum;
      base_default98(M5, A, strideA1, offsetA + j * strideA2, scaleOut, sumsq);
      scale2 = scaleOut[0];
      sum = sumsq[0];
    }
    value = scale2 * Math.sqrt(sum);
  } else {
    value = 0;
  }
  return value;
}
var base_default99 = dlange;

// ../../../../../blahpack/lib/lapack/dlaset/lib/base.js
function dlaset(uplo, M5, N, alpha, beta, A, strideA1, strideA2, offsetA) {
  let idx, i, j;
  const mn = Math.min(M5, N);
  if (uplo === "upper") {
    for (j = 1; j < N; j++) {
      idx = offsetA + j * strideA2;
      for (i = 0; i < Math.min(j, M5); i++) {
        A[idx] = alpha;
        idx += strideA1;
      }
    }
  } else if (uplo === "lower") {
    for (j = 0; j < mn; j++) {
      idx = offsetA + (j + 1) * strideA1 + j * strideA2;
      for (i = j + 1; i < M5; i++) {
        A[idx] = alpha;
        idx += strideA1;
      }
    }
  } else {
    for (j = 0; j < N; j++) {
      idx = offsetA + j * strideA2;
      for (i = 0; i < M5; i++) {
        A[idx] = alpha;
        idx += strideA1;
      }
    }
  }
  idx = offsetA;
  for (i = 0; i < mn; i++) {
    A[idx] = beta;
    idx += strideA1 + strideA2;
  }
  return A;
}
var base_default100 = dlaset;

// ../../../../../blahpack/lib/blas/dtrsm/lib/base.js
function badDiagonal(MM, A, ea1, ea2, oa) {
  let pa = oa;
  let a;
  let i;
  for (i = 0; i < MM; i++) {
    a = A[pa];
    if (a === 0 || a - a !== 0) {
      return true;
    }
    pa += ea1 + ea2;
  }
  return false;
}
function triangleState(MM, A, ea1, ea2, oa) {
  let zero = 0;
  let pa;
  let a;
  let i;
  let k;
  for (k = 1; k < MM; k++) {
    pa = oa + k * ea2;
    for (i = 0; i < k; i++) {
      a = A[pa];
      if (a === 0) {
        zero = 1;
      } else if (a - a !== 0) {
        return 2;
      }
      pa += ea1;
    }
  }
  return zero;
}
function strictMayHaveZero(MM, A, ea1, ea2, oa) {
  let s0 = 0;
  let s1 = 0;
  let s2 = 0;
  let s3 = 0;
  let pa;
  let st;
  let i;
  let k;
  if (Math.abs(ea1) <= Math.abs(ea2)) {
    st = ea1;
    for (k = 1; k < MM; k++) {
      pa = oa + k * ea2;
      for (i = 3; i < k; i += 4) {
        s0 += 0 / A[pa];
        s1 += 0 / A[pa + st];
        s2 += 0 / A[pa + 2 * st];
        s3 += 0 / A[pa + 3 * st];
        pa += 4 * st;
      }
      for (i -= 3; i < k; i++) {
        s0 += 0 / A[pa];
        pa += st;
      }
    }
  } else {
    st = ea2;
    for (i = MM - 2; i >= 0; i--) {
      pa = oa + i * ea1 + (i + 1) * ea2;
      for (k = i + 4; k < MM; k += 4) {
        s0 += 0 / A[pa];
        s1 += 0 / A[pa + st];
        s2 += 0 / A[pa + 2 * st];
        s3 += 0 / A[pa + 3 * st];
        pa += 4 * st;
      }
      for (k -= 3; k < MM; k++) {
        s0 += 0 / A[pa];
        pa += st;
      }
    }
  }
  s0 += s1 + s2 + s3;
  return s0 - s0 !== 0;
}
function hasNonFinite3(M5, N, X, sx1, sx2, ox) {
  let s0 = 0;
  let s1 = 0;
  let s2 = 0;
  let s3 = 0;
  let n0;
  let n1;
  let s;
  let t;
  let p;
  let i;
  let j;
  if (Math.abs(sx1) <= Math.abs(sx2)) {
    n0 = M5;
    n1 = N;
    s = sx1;
    t = sx2;
  } else {
    n0 = N;
    n1 = M5;
    s = sx2;
    t = sx1;
  }
  for (j = 0; j < n1; j++) {
    p = ox + j * t;
    for (i = 3; i < n0; i += 4) {
      s0 += 0 * X[p];
      s1 += 0 * X[p + s];
      s2 += 0 * X[p + 2 * s];
      s3 += 0 * X[p + 3 * s];
      p += 4 * s;
    }
    for (i -= 3; i < n0; i++) {
      s0 += 0 * X[p];
      p += s;
    }
  }
  s0 += s1 + s2 + s3;
  return s0 - s0 !== 0;
}
function scale(M5, N, alpha, X, sx1, sx2, ox) {
  let n0;
  let n1;
  let s;
  let t;
  let p;
  let i;
  let j;
  if (Math.abs(sx1) <= Math.abs(sx2)) {
    n0 = M5;
    n1 = N;
    s = sx1;
    t = sx2;
  } else {
    n0 = N;
    n1 = M5;
    s = sx2;
    t = sx1;
  }
  for (j = 0; j < n1; j++) {
    p = ox + j * t;
    for (i = 0; i < n0; i++) {
      X[p] = alpha * X[p];
      p += s;
    }
  }
}
function copyBlock(save, MM, w, X, sx1, sx2, ox, buf) {
  let px;
  let i;
  let j;
  for (j = 0; j < w; j++) {
    px = ox + j * sx2;
    for (i = 0; i < MM; i++) {
      if (save) {
        buf[j * MM + i] = X[px];
      } else {
        X[px] = buf[j * MM + i];
      }
      px += sx1;
    }
  }
}
function referenceOrder3(side, uplo, transa, diag, M5, N, alpha, A, sa1, sa2, offsetA, B, sb1, sb2, offsetB) {
  const nounit = diag === "non-unit";
  const upper = uplo === "upper";
  let temp;
  let ia;
  let ib;
  let i;
  let j;
  let k;
  if (side === "left") {
    if (transa === "no-transpose") {
      if (upper) {
        for (j = 0; j < N; j++) {
          if (alpha !== 1) {
            ib = offsetB + j * sb2;
            for (i = 0; i < M5; i++) {
              B[ib] *= alpha;
              ib += sb1;
            }
          }
          for (k = M5 - 1; k >= 0; k--) {
            ib = offsetB + k * sb1 + j * sb2;
            if (B[ib] !== 0) {
              if (nounit) {
                B[ib] /= A[offsetA + k * sa1 + k * sa2];
              }
              ia = offsetA + k * sa2;
              for (i = 0; i < k; i++) {
                B[offsetB + i * sb1 + j * sb2] -= B[ib] * A[ia];
                ia += sa1;
              }
            }
          }
        }
      } else {
        for (j = 0; j < N; j++) {
          if (alpha !== 1) {
            ib = offsetB + j * sb2;
            for (i = 0; i < M5; i++) {
              B[ib] *= alpha;
              ib += sb1;
            }
          }
          for (k = 0; k < M5; k++) {
            ib = offsetB + k * sb1 + j * sb2;
            if (B[ib] !== 0) {
              if (nounit) {
                B[ib] /= A[offsetA + k * sa1 + k * sa2];
              }
              for (i = k + 1; i < M5; i++) {
                B[offsetB + i * sb1 + j * sb2] -= B[ib] * A[offsetA + i * sa1 + k * sa2];
              }
            }
          }
        }
      }
    } else if (upper) {
      for (j = 0; j < N; j++) {
        for (i = 0; i < M5; i++) {
          temp = alpha * B[offsetB + i * sb1 + j * sb2];
          ia = offsetA + i * sa2;
          for (k = 0; k < i; k++) {
            temp -= A[ia] * B[offsetB + k * sb1 + j * sb2];
            ia += sa1;
          }
          if (nounit) {
            temp /= A[offsetA + i * sa1 + i * sa2];
          }
          B[offsetB + i * sb1 + j * sb2] = temp;
        }
      }
    } else {
      for (j = 0; j < N; j++) {
        for (i = M5 - 1; i >= 0; i--) {
          temp = alpha * B[offsetB + i * sb1 + j * sb2];
          for (k = i + 1; k < M5; k++) {
            temp -= A[offsetA + k * sa1 + i * sa2] * B[offsetB + k * sb1 + j * sb2];
          }
          if (nounit) {
            temp /= A[offsetA + i * sa1 + i * sa2];
          }
          B[offsetB + i * sb1 + j * sb2] = temp;
        }
      }
    }
  } else if (transa === "no-transpose") {
    if (upper) {
      for (j = 0; j < N; j++) {
        if (alpha !== 1) {
          ib = offsetB + j * sb2;
          for (i = 0; i < M5; i++) {
            B[ib] *= alpha;
            ib += sb1;
          }
        }
        for (k = 0; k < j; k++) {
          if (A[offsetA + k * sa1 + j * sa2] !== 0) {
            for (i = 0; i < M5; i++) {
              B[offsetB + i * sb1 + j * sb2] -= A[offsetA + k * sa1 + j * sa2] * B[offsetB + i * sb1 + k * sb2];
            }
          }
        }
        if (nounit) {
          temp = 1 / A[offsetA + j * sa1 + j * sa2];
          ib = offsetB + j * sb2;
          for (i = 0; i < M5; i++) {
            B[ib] *= temp;
            ib += sb1;
          }
        }
      }
    } else {
      for (j = N - 1; j >= 0; j--) {
        if (alpha !== 1) {
          ib = offsetB + j * sb2;
          for (i = 0; i < M5; i++) {
            B[ib] *= alpha;
            ib += sb1;
          }
        }
        for (k = j + 1; k < N; k++) {
          if (A[offsetA + k * sa1 + j * sa2] !== 0) {
            for (i = 0; i < M5; i++) {
              B[offsetB + i * sb1 + j * sb2] -= A[offsetA + k * sa1 + j * sa2] * B[offsetB + i * sb1 + k * sb2];
            }
          }
        }
        if (nounit) {
          temp = 1 / A[offsetA + j * sa1 + j * sa2];
          ib = offsetB + j * sb2;
          for (i = 0; i < M5; i++) {
            B[ib] *= temp;
            ib += sb1;
          }
        }
      }
    }
  } else if (upper) {
    for (k = N - 1; k >= 0; k--) {
      if (nounit) {
        temp = 1 / A[offsetA + k * sa1 + k * sa2];
        ib = offsetB + k * sb2;
        for (i = 0; i < M5; i++) {
          B[ib] *= temp;
          ib += sb1;
        }
      }
      for (j = 0; j < k; j++) {
        if (A[offsetA + j * sa1 + k * sa2] !== 0) {
          temp = A[offsetA + j * sa1 + k * sa2];
          for (i = 0; i < M5; i++) {
            B[offsetB + i * sb1 + j * sb2] -= temp * B[offsetB + i * sb1 + k * sb2];
          }
        }
      }
      if (alpha !== 1) {
        ib = offsetB + k * sb2;
        for (i = 0; i < M5; i++) {
          B[ib] *= alpha;
          ib += sb1;
        }
      }
    }
  } else {
    for (k = 0; k < N; k++) {
      if (nounit) {
        temp = 1 / A[offsetA + k * sa1 + k * sa2];
        ib = offsetB + k * sb2;
        for (i = 0; i < M5; i++) {
          B[ib] *= temp;
          ib += sb1;
        }
      }
      for (j = k + 1; j < N; j++) {
        if (A[offsetA + j * sa1 + k * sa2] !== 0) {
          temp = A[offsetA + j * sa1 + k * sa2];
          for (i = 0; i < M5; i++) {
            B[offsetB + i * sb1 + j * sb2] -= temp * B[offsetB + i * sb1 + k * sb2];
          }
        }
      }
      if (alpha !== 1) {
        ib = offsetB + k * sb2;
        for (i = 0; i < M5; i++) {
          B[ib] *= alpha;
          ib += sb1;
        }
      }
    }
  }
  return B;
}
function refRows(lo, hi, MM, A, oa, ea1, ea2, nounit, B, pc, eb1, sb, asc, zskip) {
  let sa;
  let sx;
  let pa;
  let pb;
  let a;
  let x;
  let t;
  let i;
  let l;
  for (i = hi - 1; i >= lo; i--) {
    t = sb * B[pc + i * eb1];
    if (asc) {
      pa = oa + i * ea1 + (i + 1) * ea2;
      pb = pc + (i + 1) * eb1;
      sa = ea2;
      sx = eb1;
    } else {
      pa = oa + i * ea1 + (MM - 1) * ea2;
      pb = pc + (MM - 1) * eb1;
      sa = -ea2;
      sx = -eb1;
    }
    for (l = i + 1; l < MM; l++) {
      a = A[pa];
      x = B[pb];
      if ((zskip !== 1 || x !== 0) && (zskip !== 2 || a !== 0)) {
        t -= a * x;
      }
      pa += sa;
      pb += sx;
    }
    if (nounit) {
      a = A[oa + i * (ea1 + ea2)];
      if (zskip === 2) {
        t = 1 / a * t;
      } else if (zskip === 0 || t !== 0) {
        x = t / a;
        if (zskip === 1 && x === 0) {
          B[pc + i * eb1] = x;
          return i;
        }
        t = x;
      }
    }
    B[pc + i * eb1] = t;
  }
  return -1;
}
function finishLeft(fin, u, MM, A, oa, ea1, ea2, nounit, B, pc, eb1, sb) {
  let pa;
  let pb;
  let x;
  let t;
  let r;
  let l;
  let k;
  for (r = 0; r < fin; r++) {
    t = sb * B[pc + r * eb1];
    pa = oa + r * ea1 + (MM - 1) * ea2;
    pb = pc + (MM - 1) * eb1;
    for (l = MM - 1; l >= fin; l--) {
      x = B[pb];
      if (x !== 0 || l === u) {
        t -= A[pa] * x;
      }
      pa -= ea2;
      pb -= eb1;
    }
    B[pc + r * eb1] = t;
  }
  for (k = fin - 1; k >= 0; k--) {
    pb = pc + k * eb1;
    t = B[pb];
    if (t !== 0) {
      if (nounit) {
        t /= A[oa + k * (ea1 + ea2)];
        B[pb] = t;
      }
      pa = oa + k * ea2;
      pb = pc;
      for (r = 0; r < k; r++) {
        B[pb] -= A[pa] * t;
        pa += ea1;
        pb += eb1;
      }
    }
  }
}
var SAVE = new Float64Array(64);
function dtrsm(side, uplo, transa, diag, M5, N, alpha, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB) {
  let c00, c01, c02, c03, c10, c11, c12, c13, c20, c21, c22, c23, c30, c31;
  let c32, c33, eupper, ea1, ea2, eb1, eb2, oa, ob, MM, NN, u01, u02, u03;
  let u12, u13, u23, d0 = NaN, d1 = NaN, d2 = NaN, d3 = NaN, a0, a1, a2, a3, b0, b1;
  let b2, b3, pa0, pa1, pa2, pa3, pb0, pb1, pb2, pb3, t0, t1, t2, t3, pa, pb;
  let x00, x01, x02, x03, x10, x11, x12, x13, x20, x21, x22, x23, x30, x31, x32, x33;
  let r0 = NaN, r1 = NaN, r2 = NaN, r3 = NaN, pk, pl, kl, i0, i, j, l, w, pc, sa, sx, azero, verified, uf, c;
  if (M5 === 0 || N === 0) {
    return B;
  }
  if (alpha === 0) {
    for (j = 0; j < N; j++) {
      pb = offsetB + j * strideB2;
      for (i = 0; i < M5; i++) {
        B[pb] = 0;
        pb += strideB1;
      }
    }
    return B;
  }
  const nounit = diag === "non-unit";
  if (side === "left") {
    MM = M5;
    NN = N;
    eb1 = strideB1;
    eb2 = strideB2;
    if (transa === "no-transpose") {
      ea1 = strideA1;
      ea2 = strideA2;
      eupper = uplo === "upper";
    } else {
      ea1 = strideA2;
      ea2 = strideA1;
      eupper = uplo !== "upper";
    }
  } else {
    MM = N;
    NN = M5;
    eb1 = strideB2;
    eb2 = strideB1;
    if (transa === "no-transpose") {
      ea1 = strideA2;
      ea2 = strideA1;
      eupper = uplo !== "upper";
    } else {
      ea1 = strideA1;
      ea2 = strideA2;
      eupper = uplo === "upper";
    }
  }
  oa = offsetA;
  ob = offsetB;
  const rem = MM % 4;
  const nb = NN - NN % 4;
  if (!eupper) {
    oa += (MM - 1) * (ea1 + ea2);
    ea1 = -ea1;
    ea2 = -ea2;
    ob += (MM - 1) * eb1;
    eb1 = -eb1;
  }
  if (alpha - alpha !== 0 || nounit && badDiagonal(MM, A, ea1, ea2, oa)) {
    return referenceOrder3(side, uplo, transa, diag, M5, N, alpha, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB);
  }
  verified = true;
  if (MM < 16) {
    kl = triangleState(MM, A, ea1, ea2, oa);
    if (kl === 2 || kl === 1 && side !== "left" && hasNonFinite3(M5, N, B, strideB1, strideB2, offsetB)) {
      return referenceOrder3(side, uplo, transa, diag, M5, N, alpha, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB);
    }
    azero = kl === 1;
  } else {
    azero = side !== "left" && strictMayHaveZero(MM, A, ea1, ea2, oa);
    if (azero && hasNonFinite3(M5, N, B, strideB1, strideB2, offsetB)) {
      return referenceOrder3(side, uplo, transa, diag, M5, N, alpha, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB);
    }
    kl = nb > 0 ? 4 : 1;
    if (SAVE.length < MM * kl) {
      SAVE = new Float64Array(MM * kl);
    }
    copyBlock(true, MM, kl, B, eb1, eb2, ob, SAVE);
    verified = false;
  }
  const left = side === "left";
  const notrans = transa === "no-transpose";
  const asc = uplo !== "upper" && left !== notrans;
  const rtPost = !left && !notrans;
  const sb = rtPost ? 1 : alpha;
  const scaleAfter = rtPost && alpha !== 1;
  const zskip = left ? notrans ? 1 : 0 : 2;
  const zchk = asc || zskip === 1 || zskip === 2 && azero;
  for (j = 0; j < NN; j += w) {
    w = j < nb ? 4 : 1;
    pc = ob + j * eb2;
    uf = -1;
    if (w === 4) {
      for (i0 = MM - 4; i0 >= rem; i0 -= 4) {
        kl = MM - i0 - 4;
        pb = pc + i0 * eb1;
        if (asc) {
          c00 = 0;
          c10 = 0;
          c20 = 0;
          c30 = 0;
          c01 = 0;
          c11 = 0;
          c21 = 0;
          c31 = 0;
          c02 = 0;
          c12 = 0;
          c22 = 0;
          c32 = 0;
          c03 = 0;
          c13 = 0;
          c23 = 0;
          c33 = 0;
          pa0 = oa + i0 * ea1 + (i0 + 4) * ea2;
          pa1 = pa0 + ea1;
          pa2 = pa1 + ea1;
          pa3 = pa2 + ea1;
          pb0 = pb + 4 * eb1;
          pb1 = pb0 + eb2;
          pb2 = pb1 + eb2;
          pb3 = pb2 + eb2;
          for (l = 0; l < kl; l++) {
            pk = l * ea2;
            a0 = A[pa0 + pk];
            a1 = A[pa1 + pk];
            a2 = A[pa2 + pk];
            a3 = A[pa3 + pk];
            pl = l * eb1;
            b0 = B[pb0 + pl];
            b1 = B[pb1 + pl];
            b2 = B[pb2 + pl];
            b3 = B[pb3 + pl];
            c00 += a0 * b0;
            c10 += a1 * b0;
            c20 += a2 * b0;
            c30 += a3 * b0;
            c01 += a0 * b1;
            c11 += a1 * b1;
            c21 += a2 * b1;
            c31 += a3 * b1;
            c02 += a0 * b2;
            c12 += a1 * b2;
            c22 += a2 * b2;
            c32 += a3 * b2;
            c03 += a0 * b3;
            c13 += a1 * b3;
            c23 += a2 * b3;
            c33 += a3 * b3;
          }
        } else {
          pb0 = pb;
          pb1 = pb0 + eb2;
          pb2 = pb1 + eb2;
          pb3 = pb2 + eb2;
          c00 = sb * B[pb0];
          c10 = sb * B[pb0 + eb1];
          c20 = sb * B[pb0 + 2 * eb1];
          c30 = sb * B[pb0 + 3 * eb1];
          c01 = sb * B[pb1];
          c11 = sb * B[pb1 + eb1];
          c21 = sb * B[pb1 + 2 * eb1];
          c31 = sb * B[pb1 + 3 * eb1];
          c02 = sb * B[pb2];
          c12 = sb * B[pb2 + eb1];
          c22 = sb * B[pb2 + 2 * eb1];
          c32 = sb * B[pb2 + 3 * eb1];
          c03 = sb * B[pb3];
          c13 = sb * B[pb3 + eb1];
          c23 = sb * B[pb3 + 2 * eb1];
          c33 = sb * B[pb3 + 3 * eb1];
          pa0 = oa + i0 * ea1 + (MM - 1) * ea2;
          pa1 = pa0 + ea1;
          pa2 = pa1 + ea1;
          pa3 = pa2 + ea1;
          pb0 = pc + (MM - 1) * eb1;
          pb1 = pb0 + eb2;
          pb2 = pb1 + eb2;
          pb3 = pb2 + eb2;
          for (l = 0; l < kl; l++) {
            pk = l * ea2;
            a0 = A[pa0 - pk];
            a1 = A[pa1 - pk];
            a2 = A[pa2 - pk];
            a3 = A[pa3 - pk];
            pl = l * eb1;
            b0 = B[pb0 - pl];
            b1 = B[pb1 - pl];
            b2 = B[pb2 - pl];
            b3 = B[pb3 - pl];
            c00 -= a0 * b0;
            c10 -= a1 * b0;
            c20 -= a2 * b0;
            c30 -= a3 * b0;
            c01 -= a0 * b1;
            c11 -= a1 * b1;
            c21 -= a2 * b1;
            c31 -= a3 * b1;
            c02 -= a0 * b2;
            c12 -= a1 * b2;
            c22 -= a2 * b2;
            c32 -= a3 * b2;
            c03 -= a0 * b3;
            c13 -= a1 * b3;
            c23 -= a2 * b3;
            c33 -= a3 * b3;
          }
        }
        pa = oa + i0 * (ea1 + ea2);
        u01 = A[pa + ea2];
        u02 = A[pa + 2 * ea2];
        u03 = A[pa + 3 * ea2];
        u12 = A[pa + ea1 + 2 * ea2];
        u13 = A[pa + ea1 + 3 * ea2];
        u23 = A[pa + 2 * ea1 + 3 * ea2];
        if (nounit) {
          d0 = A[pa];
          d1 = A[pa + ea1 + ea2];
          d2 = A[pa + 2 * (ea1 + ea2)];
          d3 = A[pa + 3 * (ea1 + ea2)];
          if (!left) {
            r0 = 1 / d0;
            r1 = 1 / d1;
            r2 = 1 / d2;
            r3 = 1 / d3;
          }
        }
        if (asc) {
          pb0 = pb;
          pb1 = pb0 + eb2;
          pb2 = pb1 + eb2;
          pb3 = pb2 + eb2;
          c30 = alpha * B[pb0 + 3 * eb1] - c30;
          c31 = alpha * B[pb1 + 3 * eb1] - c31;
          c32 = alpha * B[pb2 + 3 * eb1] - c32;
          c33 = alpha * B[pb3 + 3 * eb1] - c33;
          if (!nounit) {
            x30 = c30;
            x31 = c31;
            x32 = c32;
            x33 = c33;
          } else if (left) {
            x30 = c30 / d3;
            x31 = c31 / d3;
            x32 = c32 / d3;
            x33 = c33 / d3;
          } else {
            x30 = r3 * c30;
            x31 = r3 * c31;
            x32 = r3 * c32;
            x33 = r3 * c33;
          }
          c20 = alpha * B[pb0 + 2 * eb1] - c20 - u23 * x30;
          c21 = alpha * B[pb1 + 2 * eb1] - c21 - u23 * x31;
          c22 = alpha * B[pb2 + 2 * eb1] - c22 - u23 * x32;
          c23 = alpha * B[pb3 + 2 * eb1] - c23 - u23 * x33;
          if (!nounit) {
            x20 = c20;
            x21 = c21;
            x22 = c22;
            x23 = c23;
          } else if (left) {
            x20 = c20 / d2;
            x21 = c21 / d2;
            x22 = c22 / d2;
            x23 = c23 / d2;
          } else {
            x20 = r2 * c20;
            x21 = r2 * c21;
            x22 = r2 * c22;
            x23 = r2 * c23;
          }
          c10 = alpha * B[pb0 + eb1] - c10 - u12 * x20 - u13 * x30;
          c11 = alpha * B[pb1 + eb1] - c11 - u12 * x21 - u13 * x31;
          c12 = alpha * B[pb2 + eb1] - c12 - u12 * x22 - u13 * x32;
          c13 = alpha * B[pb3 + eb1] - c13 - u12 * x23 - u13 * x33;
          if (!nounit) {
            x10 = c10;
            x11 = c11;
            x12 = c12;
            x13 = c13;
          } else if (left) {
            x10 = c10 / d1;
            x11 = c11 / d1;
            x12 = c12 / d1;
            x13 = c13 / d1;
          } else {
            x10 = r1 * c10;
            x11 = r1 * c11;
            x12 = r1 * c12;
            x13 = r1 * c13;
          }
          c00 = alpha * B[pb0] - c00 - u01 * x10 - u02 * x20 - u03 * x30;
          c01 = alpha * B[pb1] - c01 - u01 * x11 - u02 * x21 - u03 * x31;
          c02 = alpha * B[pb2] - c02 - u01 * x12 - u02 * x22 - u03 * x32;
          c03 = alpha * B[pb3] - c03 - u01 * x13 - u02 * x23 - u03 * x33;
        } else {
          if (!nounit) {
            x30 = c30;
            x31 = c31;
            x32 = c32;
            x33 = c33;
          } else if (left) {
            x30 = c30 / d3;
            x31 = c31 / d3;
            x32 = c32 / d3;
            x33 = c33 / d3;
          } else {
            x30 = r3 * c30;
            x31 = r3 * c31;
            x32 = r3 * c32;
            x33 = r3 * c33;
          }
          c20 -= u23 * x30;
          c21 -= u23 * x31;
          c22 -= u23 * x32;
          c23 -= u23 * x33;
          if (!nounit) {
            x20 = c20;
            x21 = c21;
            x22 = c22;
            x23 = c23;
          } else if (left) {
            x20 = c20 / d2;
            x21 = c21 / d2;
            x22 = c22 / d2;
            x23 = c23 / d2;
          } else {
            x20 = r2 * c20;
            x21 = r2 * c21;
            x22 = r2 * c22;
            x23 = r2 * c23;
          }
          c10 -= u13 * x30;
          c11 -= u13 * x31;
          c12 -= u13 * x32;
          c13 -= u13 * x33;
          c10 -= u12 * x20;
          c11 -= u12 * x21;
          c12 -= u12 * x22;
          c13 -= u12 * x23;
          if (!nounit) {
            x10 = c10;
            x11 = c11;
            x12 = c12;
            x13 = c13;
          } else if (left) {
            x10 = c10 / d1;
            x11 = c11 / d1;
            x12 = c12 / d1;
            x13 = c13 / d1;
          } else {
            x10 = r1 * c10;
            x11 = r1 * c11;
            x12 = r1 * c12;
            x13 = r1 * c13;
          }
          c00 -= u03 * x30;
          c01 -= u03 * x31;
          c02 -= u03 * x32;
          c03 -= u03 * x33;
          c00 -= u02 * x20;
          c01 -= u02 * x21;
          c02 -= u02 * x22;
          c03 -= u02 * x23;
          c00 -= u01 * x10;
          c01 -= u01 * x11;
          c02 -= u01 * x12;
          c03 -= u01 * x13;
        }
        if (!nounit) {
          x00 = c00;
          x01 = c01;
          x02 = c02;
          x03 = c03;
        } else if (left) {
          x00 = c00 / d0;
          x01 = c01 / d0;
          x02 = c02 / d0;
          x03 = c03 / d0;
        } else {
          x00 = r0 * c00;
          x01 = r0 * c01;
          x02 = r0 * c02;
          x03 = r0 * c03;
        }
        if (zchk && (x00 === 0 || x10 === 0 || x20 === 0 || x30 === 0 || x01 === 0 || x11 === 0 || x21 === 0 || x31 === 0 || x02 === 0 || x12 === 0 || x22 === 0 || x32 === 0 || x03 === 0 || x13 === 0 || x23 === 0 || x33 === 0)) {
          for (l = 0; l < 4; l++) {
            uf = refRows(i0, i0 + 4, MM, A, oa, ea1, ea2, nounit, B, pc + l * eb2, eb1, sb, asc, zskip);
            if (uf >= 0) {
              for (c = 0; c < 4; c++) {
                finishLeft(c < l ? i0 : c === l ? uf : i0 + 4, c === l ? uf : -1, MM, A, oa, ea1, ea2, nounit, B, pc + c * eb2, eb1, sb);
              }
              break;
            }
          }
          if (uf >= 0) {
            break;
          }
        } else {
          pb0 = pb;
          B[pb0] = x00;
          B[pb0 + eb1] = x10;
          B[pb0 + 2 * eb1] = x20;
          B[pb0 + 3 * eb1] = x30;
          pb0 += eb2;
          B[pb0] = x01;
          B[pb0 + eb1] = x11;
          B[pb0 + 2 * eb1] = x21;
          B[pb0 + 3 * eb1] = x31;
          pb0 += eb2;
          B[pb0] = x02;
          B[pb0 + eb1] = x12;
          B[pb0 + 2 * eb1] = x22;
          B[pb0 + 3 * eb1] = x32;
          pb0 += eb2;
          B[pb0] = x03;
          B[pb0 + eb1] = x13;
          B[pb0 + 2 * eb1] = x23;
          B[pb0 + 3 * eb1] = x33;
        }
      }
    }
    for (i = (w === 4 ? rem : MM) - 1; i >= 0 && uf < 0; i--) {
      pb = pc + i * eb1;
      t0 = sb * B[pb];
      t1 = 0;
      t2 = 0;
      t3 = 0;
      if (w === 4) {
        t1 = sb * B[pb + eb2];
        t2 = sb * B[pb + 2 * eb2];
        t3 = sb * B[pb + 3 * eb2];
      }
      if (asc) {
        pa = oa + i * ea1 + (i + 1) * ea2;
        pb0 = pc + (i + 1) * eb1;
        sa = ea2;
        sx = eb1;
      } else {
        pa = oa + i * ea1 + (MM - 1) * ea2;
        pb0 = pc + (MM - 1) * eb1;
        sa = -ea2;
        sx = -eb1;
      }
      if (w === 4) {
        for (l = i + 1; l < MM; l++) {
          a0 = A[pa];
          pa += sa;
          t0 -= a0 * B[pb0];
          t1 -= a0 * B[pb0 + eb2];
          t2 -= a0 * B[pb0 + 2 * eb2];
          t3 -= a0 * B[pb0 + 3 * eb2];
          pb0 += sx;
        }
      } else {
        for (l = i + 1; l < MM; l++) {
          t0 -= A[pa] * B[pb0];
          pa += sa;
          pb0 += sx;
        }
      }
      if (nounit) {
        d0 = A[oa + i * (ea1 + ea2)];
        if (left) {
          t0 /= d0;
          if (w === 4) {
            t1 /= d0;
            t2 /= d0;
            t3 /= d0;
          }
        } else {
          r0 = 1 / d0;
          t0 = r0 * t0;
          if (w === 4) {
            t1 = r0 * t1;
            t2 = r0 * t2;
            t3 = r0 * t3;
          }
        }
      }
      if (zchk && (t0 === 0 || w === 4 && (t1 === 0 || t2 === 0 || t3 === 0))) {
        for (l = 0; l < w; l++) {
          uf = refRows(i, i + 1, MM, A, oa, ea1, ea2, nounit, B, pc + l * eb2, eb1, sb, asc, zskip);
          if (uf >= 0) {
            for (c = 0; c < w; c++) {
              finishLeft(c < l ? i : c === l ? uf : i + 1, c === l ? uf : -1, MM, A, oa, ea1, ea2, nounit, B, pc + c * eb2, eb1, sb);
            }
            break;
          }
        }
      } else {
        B[pb] = t0;
        if (w === 4) {
          B[pb + eb2] = t1;
          B[pb + 2 * eb2] = t2;
          B[pb + 3 * eb2] = t3;
        }
      }
    }
    if (!verified) {
      verified = true;
      if (hasNonFinite3(MM, w, B, eb1, eb2, ob)) {
        copyBlock(false, MM, w, B, eb1, eb2, ob, SAVE);
        if (triangleState(MM, A, ea1, ea2, oa) === 2) {
          return referenceOrder3(side, uplo, transa, diag, M5, N, alpha, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB);
        }
        j -= w;
      }
    }
  }
  if (scaleAfter) {
    scale(M5, N, alpha, B, strideB1, strideB2, offsetB);
  }
  return B;
}
var base_default101 = dtrsm;

// ../../../../../blahpack/lib/lapack/dtrtrs/lib/base.js
function dtrtrs(uplo, trans, diag, N, nrhs, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB) {
  let i;
  const nounit = diag === "non-unit";
  if (N === 0) {
    return 0;
  }
  const sa1 = strideA1;
  const sa2 = strideA2;
  if (nounit) {
    for (i = 0; i < N; i++) {
      if (A[offsetA + i * sa1 + i * sa2] === 0) {
        return i + 1;
      }
    }
  }
  base_default101("left", uplo, trans, diag, N, nrhs, 1, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB);
  return 0;
}
var base_default102 = dtrtrs;

// ../../../../../blahpack/lib/lapack/dgels/lib/base.js
function dgels(trans, M5, N, nrhs, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB, work, strideWork, offsetWork) {
  let scllen, iascl, ibscl, info, bi, i, j;
  const MN = Math.min(M5, N);
  const tpsd = trans === "transpose";
  if (MN === 0 || nrhs === 0) {
    base_default100("all", Math.max(M5, N), nrhs, 0, 0, B, strideB1, strideB2, offsetB);
    return 0;
  }
  const WORK = offsetWork === 0 ? work : work.subarray(offsetWork);
  const smlnum = base_default("safe-minimum") / base_default("precision");
  const bignum = 1 / smlnum;
  const anrm = base_default99("max", M5, N, A, strideA1, strideA2, offsetA, WORK, 1, MN);
  iascl = 0;
  if (anrm > 0 && anrm < smlnum) {
    base_default49("general", 0, 0, anrm, smlnum, M5, N, A, strideA1, strideA2, offsetA);
    iascl = 1;
  } else if (anrm > bignum) {
    base_default49("general", 0, 0, anrm, bignum, M5, N, A, strideA1, strideA2, offsetA);
    iascl = 2;
  } else if (anrm === 0) {
    base_default100("all", Math.max(M5, N), nrhs, 0, 0, B, strideB1, strideB2, offsetB);
    return 0;
  }
  const brow = tpsd ? N : M5;
  const bnrm = base_default99("max", brow, nrhs, B, strideB1, strideB2, offsetB, WORK, 1, MN);
  ibscl = 0;
  if (bnrm > 0 && bnrm < smlnum) {
    base_default49("general", 0, 0, bnrm, smlnum, brow, nrhs, B, strideB1, strideB2, offsetB);
    ibscl = 1;
  } else if (bnrm > bignum) {
    base_default49("general", 0, 0, bnrm, bignum, brow, nrhs, B, strideB1, strideB2, offsetB);
    ibscl = 2;
  }
  if (M5 >= N) {
    base_default91(M5, N, A, strideA1, strideA2, offsetA, WORK, 1, 0, WORK, 1, MN);
    if (tpsd) {
      info = base_default102("upper", "transpose", "non-unit", N, nrhs, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB);
      if (info > 0) {
        return info;
      }
      for (j = 0; j < nrhs; j++) {
        bi = offsetB + j * strideB2 + N * strideB1;
        for (i = N; i < M5; i++) {
          B[bi] = 0;
          bi += strideB1;
        }
      }
      base_default95("left", "no-transpose", M5, nrhs, N, A, strideA1, strideA2, offsetA, WORK, 1, 0, B, strideB1, strideB2, offsetB, WORK, 1, MN);
      scllen = M5;
    } else {
      base_default95("left", "transpose", M5, nrhs, N, A, strideA1, strideA2, offsetA, WORK, 1, 0, B, strideB1, strideB2, offsetB, WORK, 1, MN);
      info = base_default102("upper", "no-transpose", "non-unit", N, nrhs, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB);
      if (info > 0) {
        return info;
      }
      scllen = N;
    }
  } else {
    base_default93(M5, N, A, strideA1, strideA2, offsetA, WORK, 1, 0, WORK, 1, MN);
    if (tpsd) {
      base_default97("left", "no-transpose", N, nrhs, M5, A, strideA1, strideA2, offsetA, WORK, 1, 0, B, strideB1, strideB2, offsetB, WORK, 1, MN);
      info = base_default102("lower", "transpose", "non-unit", M5, nrhs, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB);
      if (info > 0) {
        return info;
      }
      scllen = M5;
    } else {
      info = base_default102("lower", "no-transpose", "non-unit", M5, nrhs, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB);
      if (info > 0) {
        return info;
      }
      for (j = 0; j < nrhs; j++) {
        bi = offsetB + j * strideB2 + M5 * strideB1;
        for (i = M5; i < N; i++) {
          B[bi] = 0;
          bi += strideB1;
        }
      }
      base_default97("left", "transpose", N, nrhs, M5, A, strideA1, strideA2, offsetA, WORK, 1, 0, B, strideB1, strideB2, offsetB, WORK, 1, MN);
      scllen = N;
    }
  }
  if (iascl === 1) {
    base_default49("general", 0, 0, anrm, smlnum, scllen, nrhs, B, strideB1, strideB2, offsetB);
  } else if (iascl === 2) {
    base_default49("general", 0, 0, anrm, bignum, scllen, nrhs, B, strideB1, strideB2, offsetB);
  }
  if (ibscl === 1) {
    base_default49("general", 0, 0, smlnum, bnrm, scllen, nrhs, B, strideB1, strideB2, offsetB);
  } else if (ibscl === 2) {
    base_default49("general", 0, 0, bignum, bnrm, scllen, nrhs, B, strideB1, strideB2, offsetB);
  }
  return 0;
}
var base_default103 = dgels;

// ../../../../../blahpack/lib/lapack/dgels/lib/strided.js
function dgels2(trans, M5, N, nrhs, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB, work, strideWork, offsetWork) {
  if (trans !== "no-transpose" && trans !== "transpose") {
    throw new TypeError(format('invalid argument. First argument must be one of the following: "no-transpose", "transpose". Value: `%s`.', trans));
  }
  if (M5 < 0) {
    throw new RangeError(format("invalid argument. Second argument must be a nonnegative integer. Value: `%d`.", M5));
  }
  if (N < 0) {
    throw new RangeError(format("invalid argument. Third argument must be a nonnegative integer. Value: `%d`.", N));
  }
  if (nrhs < 0) {
    throw new RangeError(format("invalid argument. Fourth argument must be a nonnegative integer. Value: `%d`.", nrhs));
  }
  const MN = Math.min(M5, N);
  const minWork = Math.max(1, MN + Math.max(MN, nrhs));
  if (!work || work.length - offsetWork < minWork) {
    throw new RangeError(format("invalid argument. WORK array must have at least %d elements from offset %d. Provided length: %d.", minWork, offsetWork, work ? work.length : 0));
  }
  if (strideWork !== 1) {
    throw new RangeError(format("invalid argument. `strideWork` must be 1 (only contiguous workspace is supported). Value: `%d`.", strideWork));
  }
  return base_default103(trans, M5, N, nrhs, A, strideA1, strideA2, offsetA, B, strideB1, strideB2, offsetB, work, strideWork, offsetWork);
}
var strided_default10 = dgels2;

// ../../../../../blahpack/examples/laplace/lssolve.js
function lssolve(A, b, m, n) {
  if (m < n) throw new Error("lssolve: need at least as many rows as columns");
  const work = new Float64Array(n + Math.max(32 * n, 32 + 4160));
  const info = strided_default10("no-transpose", m, n, 1, A, 1, m, 0, b, 1, m, 0, work, 1, 0);
  if (info !== 0) throw new Error("lssolve: matrix is rank deficient (dgels info = " + info + ")");
  return b.slice(0, n);
}

// ../../../../../blahpack/examples/laplace/laplace.js
var cadd2 = ([ar, ai], [br, bi]) => [ar + br, ai + bi];
var csub2 = ([ar, ai], [br, bi]) => [ar - br, ai - bi];
var cmul2 = ([ar, ai], [br, bi]) => [ar * br - ai * bi, ar * bi + ai * br];
function pointInPolygon([px, py], vertices) {
  let crossings = 0;
  const n = vertices.length;
  for (let i = 0; i < n; i++) {
    const [x1, y1] = vertices[i];
    const [x2, y2] = vertices[(i + 1) % n];
    if (y1 <= py && y2 > py || y2 <= py && y1 > py) {
      const t = (py - y1) / (y2 - y1);
      const xIntersect = x1 + t * (x2 - x1);
      if (px < xIntersect) crossings++;
    }
  }
  return crossings % 2 === 1;
}
function evalPoly(z, c, coeffs, exterior = false) {
  let base;
  if (exterior) {
    const dz = csub2(z, c);
    const d = dz[0] * dz[0] + dz[1] * dz[1];
    base = [dz[0] / d, -dz[1] / d];
  } else {
    base = csub2(z, c);
  }
  let power = [1, 0];
  let sum = [0, 0];
  for (let n = 0; n < coeffs.length; n++) {
    sum = cadd2(sum, cmul2(coeffs[n], power));
    power = cmul2(power, base);
  }
  return sum;
}
function evalSingular(z, poles, coeffs, b0) {
  let sum = [b0[0], b0[1]];
  for (let k = 0; k < poles.length; k++) {
    const dz = csub2(z, poles[k]);
    const denom = dz[0] * dz[0] + dz[1] * dz[1];
    const inv = [dz[0] / denom, -dz[1] / denom];
    sum = cadd2(sum, cmul2(coeffs[k], inv));
  }
  return sum;
}
function centroid(vertices) {
  let sx = 0, sy = 0;
  for (const [x, y] of vertices) {
    sx += x;
    sy += y;
  }
  return [sx / vertices.length, sy / vertices.length];
}
function laplace(boundaryPoints, boundaryValues, polygonVertices, options = {}) {
  const M5 = boundaryPoints.length;
  const c = options.center || centroid(polygonVertices);
  const N = options.N || 10 + Math.ceil(Math.log(M5));
  const interior = options.interior !== false;
  const ncols = N + 1;
  const ncolsLS = ncols + N;
  const Asmooth = new Float64Array(M5 * ncolsLS);
  const bsmooth = new Float64Array(M5);
  for (let j = 0; j < M5; j++) {
    let base;
    if (interior) {
      base = csub2(boundaryPoints[j], c);
    } else {
      const dz = csub2(boundaryPoints[j], c);
      const d = dz[0] * dz[0] + dz[1] * dz[1];
      base = [dz[0] / d, -dz[1] / d];
    }
    let power = [1, 0];
    for (let n = 0; n <= N; n++) {
      Asmooth[j + n * M5] = power[0];
      if (n >= 1) Asmooth[j + (ncols + n - 1) * M5] = -power[1];
      power = cmul2(power, base);
    }
    bsmooth[j] = boundaryValues[j];
  }
  const xsmooth = lssolve(Asmooth, bsmooth, M5, ncolsLS);
  const smoothCoeffs = [[xsmooth[0], 0]];
  for (let n = 1; n <= N; n++) smoothCoeffs.push([xsmooth[n], xsmooth[ncols + n - 1]]);
  const exterior = !interior;
  const residual = new Array(M5);
  for (let j = 0; j < M5; j++) {
    residual[j] = boundaryValues[j] - evalPoly(boundaryPoints[j], c, smoothCoeffs, exterior)[0];
  }
  const zComplex = boundaryPoints.map(([r, i]) => [r, i]);
  const fComplex = residual.map((r) => [r, 0]);
  const mmax = options.mmax || 1e3;
  const approx = aaa(zComplex, fComplex, 1e-13, mmax);
  const allPoles = approx.pol || [];
  const allZeros = approx.zer || [];
  const filteredPoles = [];
  for (const pole of allPoles) {
    const isInside = pointInPolygon(pole, polygonVertices);
    if (interior ? !isInside : isInside) filteredPoles.push(pole);
  }
  const K = filteredPoles.length;
  const singCols = 2 * K + 1;
  const Asing = new Float64Array(M5 * singCols);
  const bsing = new Float64Array(M5);
  for (let j = 0; j < M5; j++) {
    for (let k = 0; k < K; k++) {
      const dz = csub2(boundaryPoints[j], filteredPoles[k]);
      const denom = dz[0] * dz[0] + dz[1] * dz[1];
      Asing[j + k * M5] = dz[0] / denom;
      Asing[j + (k + K) * M5] = dz[1] / denom;
    }
    Asing[j + 2 * K * M5] = 1;
    bsing[j] = residual[j];
  }
  const xsing = lssolve(Asing, bsing, M5, singCols);
  const singularCoeffs = [];
  for (let k = 0; k < K; k++) singularCoeffs.push([xsing[k], xsing[k + K]]);
  const b0 = [xsing[2 * K], 0];
  let kz, kp;
  if (interior) {
    kz = evalPoly(c, c, smoothCoeffs)[1];
    kp = evalSingular(c, filteredPoles, singularCoeffs, b0)[1];
  } else {
    kz = smoothCoeffs[0][1];
    kp = b0[1];
  }
  const imCorr = [0, -(kz + kp)];
  let maxError = 0;
  for (let j = 0; j < M5; j++) {
    const wSmooth = evalPoly(boundaryPoints[j], c, smoothCoeffs, exterior);
    const wSing = evalSingular(boundaryPoints[j], filteredPoles, singularCoeffs, b0);
    const w = cadd2(cadd2(wSmooth, wSing), imCorr);
    const err = Math.abs(boundaryValues[j] - w[0]);
    if (err > maxError) maxError = err;
  }
  function evaluateComplex(z) {
    const wS = evalPoly(z, c, smoothCoeffs, exterior);
    const wP = evalSingular(z, filteredPoles, singularCoeffs, b0);
    return cadd2(cadd2(wS, wP), imCorr);
  }
  function evaluate(z) {
    if (typeof z[0] === "number") return evaluateComplex(z)[0];
    return z.map((zi) => evaluate(zi));
  }
  return {
    evaluate,
    evaluateComplex,
    poles: filteredPoles,
    allPoles,
    allZeros,
    smoothCoeffs,
    singularCoeffs,
    b0,
    maxError,
    center: c,
    imCorr: imCorr[1],
    N,
    exterior,
    // AAA barycentric data for stable GPU evaluation
    bary: { z: approx.z, f: approx.f, w: approx.w }
  };
}
export {
  laplace,
  pointInPolygon
};
/**
* @license MIT
*
* Copyright (c) 2026 Ricky Reusser.
*
* Small helpers the modules share, in place of the stdlib modules they
* replace (bin/codemod-local-util.mjs). Each one behaves as the stdlib module
* it replaces does, on every input; the stdlib module is named above it.
*/
/**
* @license MIT
*
* Copyright (c) 2026 Ricky Reusser.
*
* Derived from the LAPACK 3.12.1 reference implementation (BSD-3-Clause).
* See LICENSE.txt in the repository root for the full license text and
* upstream attribution.
*/
/**
* @license MIT
*
* Copyright (c) 2026 Ricky Reusser.
*
* Mixed real/complex arithmetic, componentwise: the default (ticket 0152).
*
* A real times a complex value is `( r*xr, r*xi )` and a complex value divided by a real one is `( xr/d, xi/d )`.
* With finite operands every nonzero result has the same bits as the reference, where gfortran evaluates the full
* complex operation with `( r, +0 )` (lib/mixed-exact.js): the two differ only in the sign of a zero part, and in giving
* Inf where gfortran gives NaN. In a rotation loop the componentwise form is 6 to 27% faster (ticket 0155).
*
* Translations import this file; the reference-exact mode loads lib/mixed-exact.js in its place: `node --import
* ./bin/exact-mode.mjs` (`npm run test:exact`); the published bundles are componentwise (ticket 0155). Both files export
* the same functions; every call site is a reference mixed operation (data/fortran-mixed-arith.json). See
* docs/optimization-policy.md, "Three verification tiers".
*/
/**
* @license MIT
*
* Copyright (c) 2026 Ricky Reusser.
*
* Derived from the BLAS 3.12.1 reference implementation (BSD-3-Clause).
* See LICENSE.txt in the repository root for the full license text and
* upstream attribution.
*/
/**
* @license MIT
*
* Copyright (c) 2026 Ricky Reusser.
*
* Complex number arithmetic utilities.
*
* Two categories of functions:
*
* 1. **Scalar operations** (re-exported from stdlib): operate on Complex128
*    objects. Use these for occasional scalar computations outside hot loops.
*
* 2. **Indexed operations**: operate directly on a Float64Array view at a
*    given index. Use these inside hot inner loops to avoid allocating
*    Complex128 objects on every iteration.
*
* Usage (scalar):
*   var Complex128 = require('@stdlib/complex/float64/ctor');
*   var z1 = new Complex128(3, 4);
*   var z2 = new Complex128(1, 2);
*   var z3 = cmplx.mul(z1, z2);  // returns Complex128
*   var r = cmplx.abs(z1);        // returns number
*
* Usage (indexed, for hot loops on Float64Array views):
*   var reinterpret = require('@stdlib/strided/base/reinterpret-complex128');
*   var view = reinterpret(complexArray, 0);
*   var r = cmplx.absAt(view, idx);                     // |view[idx] + view[idx+1]*i|
*   cmplx.mulAt(view, outIdx, view, aIdx, view, bIdx);  // view[out] = view[a] * view[b]
*/
/*! Bundled license information:

@stdlib/utils/define-property/lib/define_property.js:
@stdlib/utils/define-property/lib/has_define_property_support.js:
@stdlib/regexp/function-name/lib/main.js:
@stdlib/regexp/function-name/lib/index.js:
@stdlib/strided/base/reinterpret-complex64/lib/main.js:
@stdlib/strided/base/reinterpret-complex64/lib/index.js:
@stdlib/strided/base/reinterpret-complex128/lib/main.js:
@stdlib/strided/base/reinterpret-complex128/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2021 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/define-property/lib/builtin.js:
@stdlib/utils/define-property/lib/polyfill.js:
@stdlib/utils/define-property/lib/index.js:
@stdlib/utils/define-nonenumerable-read-only-property/lib/main.js:
@stdlib/utils/define-nonenumerable-read-only-property/lib/index.js:
@stdlib/assert/is-number/lib/primitive.js:
@stdlib/assert/has-symbol-support/lib/main.js:
@stdlib/assert/has-symbol-support/lib/index.js:
@stdlib/assert/has-tostringtag-support/lib/main.js:
@stdlib/assert/has-tostringtag-support/lib/index.js:
@stdlib/utils/native-class/lib/tostring.js:
@stdlib/utils/native-class/lib/main.js:
@stdlib/assert/has-own-property/lib/main.js:
@stdlib/assert/has-own-property/lib/index.js:
@stdlib/symbol/ctor/lib/main.js:
@stdlib/symbol/ctor/lib/index.js:
@stdlib/utils/native-class/lib/tostringtag.js:
@stdlib/utils/native-class/lib/polyfill.js:
@stdlib/utils/native-class/lib/index.js:
@stdlib/number/ctor/lib/main.js:
@stdlib/number/ctor/lib/index.js:
@stdlib/assert/is-number/lib/tostring.js:
@stdlib/assert/is-number/lib/try2serialize.js:
@stdlib/assert/is-number/lib/object.js:
@stdlib/assert/is-number/lib/main.js:
@stdlib/assert/is-number/lib/index.js:
@stdlib/constants/float64/pinf/lib/index.js:
@stdlib/constants/float64/ninf/lib/index.js:
@stdlib/math/base/special/floor/lib/main.js:
@stdlib/math/base/special/floor/lib/index.js:
@stdlib/math/base/assert/is-integer/lib/main.js:
@stdlib/math/base/assert/is-integer/lib/index.js:
@stdlib/assert/is-integer/lib/integer.js:
@stdlib/assert/is-integer/lib/primitive.js:
@stdlib/assert/is-integer/lib/object.js:
@stdlib/assert/is-integer/lib/main.js:
@stdlib/assert/is-integer/lib/index.js:
@stdlib/assert/is-nonnegative-integer/lib/primitive.js:
@stdlib/assert/is-nonnegative-integer/lib/object.js:
@stdlib/assert/is-nonnegative-integer/lib/main.js:
@stdlib/assert/is-nonnegative-integer/lib/index.js:
@stdlib/constants/array/max-array-length/lib/index.js:
@stdlib/assert/is-array-like-object/lib/main.js:
@stdlib/assert/is-array-like-object/lib/index.js:
@stdlib/constants/array/max-typed-array-length/lib/index.js:
@stdlib/assert/is-collection/lib/main.js:
@stdlib/assert/is-collection/lib/index.js:
@stdlib/assert/is-arraybuffer/lib/main.js:
@stdlib/assert/is-arraybuffer/lib/index.js:
@stdlib/assert/is-array/lib/main.js:
@stdlib/assert/is-array/lib/index.js:
@stdlib/assert/is-object/lib/main.js:
@stdlib/assert/is-object/lib/index.js:
@stdlib/assert/tools/array-function/lib/main.js:
@stdlib/assert/tools/array-function/lib/index.js:
@stdlib/assert/is-string/lib/primitive.js:
@stdlib/assert/is-string/lib/valueof.js:
@stdlib/assert/is-string/lib/try2valueof.js:
@stdlib/assert/is-string/lib/object.js:
@stdlib/assert/is-string/lib/main.js:
@stdlib/assert/is-string/lib/index.js:
@stdlib/assert/is-string-array/lib/index.js:
@stdlib/utils/type-of/lib/fixtures/re.js:
@stdlib/assert/is-boolean/lib/primitive.js:
@stdlib/assert/is-boolean/lib/tostring.js:
@stdlib/assert/is-boolean/lib/try2serialize.js:
@stdlib/assert/is-boolean/lib/object.js:
@stdlib/assert/is-boolean/lib/main.js:
@stdlib/assert/is-boolean/lib/index.js:
@stdlib/utils/global/lib/codegen.js:
@stdlib/utils/global/lib/self.js:
@stdlib/utils/global/lib/window.js:
@stdlib/utils/global/lib/global.js:
@stdlib/utils/global/lib/main.js:
@stdlib/utils/global/lib/index.js:
@stdlib/utils/type-of/lib/fixtures/nodelist.js:
@stdlib/utils/type-of/lib/fixtures/typedarray.js:
@stdlib/utils/type-of/lib/check.js:
@stdlib/regexp/function-name/lib/regexp.js:
@stdlib/assert/is-object-like/lib/main.js:
@stdlib/assert/is-object-like/lib/index.js:
@stdlib/assert/is-buffer/lib/main.js:
@stdlib/assert/is-buffer/lib/index.js:
@stdlib/utils/constructor-name/lib/main.js:
@stdlib/utils/constructor-name/lib/index.js:
@stdlib/utils/type-of/lib/main.js:
@stdlib/utils/type-of/lib/polyfill.js:
@stdlib/utils/type-of/lib/index.js:
@stdlib/assert/is-function/lib/main.js:
@stdlib/assert/is-function/lib/index.js:
@stdlib/complex/float64/ctor/lib/tostring.js:
@stdlib/complex/float64/ctor/lib/tojson.js:
@stdlib/complex/float64/ctor/lib/main.js:
@stdlib/complex/float64/ctor/lib/index.js:
@stdlib/number/float64/base/to-float32/lib/main.js:
@stdlib/assert/is-float32array/lib/main.js:
@stdlib/assert/is-float32array/lib/index.js:
@stdlib/assert/has-float32array-support/lib/float32array.js:
@stdlib/assert/has-float32array-support/lib/main.js:
@stdlib/assert/has-float32array-support/lib/index.js:
@stdlib/array/float32/lib/main.js:
@stdlib/array/float32/lib/polyfill.js:
@stdlib/array/float32/lib/index.js:
@stdlib/number/float64/base/to-float32/lib/polyfill.js:
@stdlib/number/float64/base/to-float32/lib/index.js:
@stdlib/complex/float32/ctor/lib/tostring.js:
@stdlib/complex/float32/ctor/lib/tojson.js:
@stdlib/complex/float32/ctor/lib/main.js:
@stdlib/complex/float32/ctor/lib/index.js:
@stdlib/assert/is-complex-like/lib/main.js:
@stdlib/assert/is-complex-like/lib/index.js:
@stdlib/math/base/assert/is-even/lib/main.js:
@stdlib/math/base/assert/is-even/lib/index.js:
@stdlib/assert/has-iterator-symbol-support/lib/main.js:
@stdlib/assert/has-iterator-symbol-support/lib/index.js:
@stdlib/symbol/iterator/lib/main.js:
@stdlib/symbol/iterator/lib/index.js:
@stdlib/utils/define-nonenumerable-read-only-accessor/lib/main.js:
@stdlib/utils/define-nonenumerable-read-only-accessor/lib/index.js:
@stdlib/assert/is-float64array/lib/main.js:
@stdlib/assert/is-float64array/lib/index.js:
@stdlib/assert/has-float64array-support/lib/float64array.js:
@stdlib/assert/has-float64array-support/lib/main.js:
@stdlib/assert/has-float64array-support/lib/index.js:
@stdlib/array/float64/lib/main.js:
@stdlib/array/float64/lib/polyfill.js:
@stdlib/array/float64/lib/index.js:
@stdlib/complex/float64/real/lib/main.js:
@stdlib/complex/float64/real/lib/index.js:
@stdlib/complex/float64/imag/lib/main.js:
@stdlib/complex/float64/imag/lib/index.js:
@stdlib/array/complex128/lib/from_iterator.js:
@stdlib/array/complex128/lib/from_iterator_map.js:
@stdlib/array/complex128/lib/from_array.js:
@stdlib/array/complex128/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/base/format-interpolate/lib/is_number.js:
@stdlib/string/base/format-interpolate/lib/zero_pad.js:
@stdlib/string/base/format-interpolate/lib/format_integer.js:
@stdlib/string/base/format-interpolate/lib/is_string.js:
@stdlib/string/base/format-interpolate/lib/format_double.js:
@stdlib/string/base/format-interpolate/lib/space_pad.js:
@stdlib/string/base/format-interpolate/lib/main.js:
@stdlib/string/base/format-interpolate/lib/index.js:
@stdlib/string/base/format-tokenize/lib/main.js:
@stdlib/string/base/format-tokenize/lib/index.js:
@stdlib/string/format/lib/is_string.js:
@stdlib/string/format/lib/main.js:
@stdlib/string/format/lib/index.js:
@stdlib/boolean/ctor/lib/main.js:
@stdlib/boolean/ctor/lib/index.js:
@stdlib/utils/global/lib/global_this.js:
@stdlib/array/base/getter/lib/main.js:
@stdlib/array/base/getter/lib/index.js:
@stdlib/array/base/accessor-getter/lib/main.js:
@stdlib/array/base/accessor-getter/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/array/base/assert/is-complex64array/lib/main.js:
@stdlib/array/base/assert/is-complex64array/lib/index.js:
@stdlib/array/base/assert/is-complex128array/lib/main.js:
@stdlib/array/base/assert/is-complex128array/lib/index.js:
@stdlib/array/complex128/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2024 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)
*/
