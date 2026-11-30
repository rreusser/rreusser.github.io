/**
 * Record what a WebGPU render loop draws into an mp4, between a call to
 * `start` and a call to `stop`.
 *
 * The loop offers each frame it draws with `capture(encoder, texture)`,
 * which appends a copy of the texture into a readback buffer to the same
 * command encoder, and then calls the function `capture` returned once the
 * encoder has been submitted. Pixels come back asynchronously and are
 * encoded in the order the frames were drawn.
 *
 * The texture must allow COPY_SRC. For a canvas, configure its context with
 * `usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC`.
 *
 * Encoding runs on the main thread and is slower than drawing, so the loop
 * should hold back while `pending` is more than one or two. Every frame
 * plays for 1 / fps seconds whatever the wall-clock time between captures.
 *
 * The video has the size of the first frame, cropped to even dimensions. A
 * frame of another size ends the recording: `capture` returns null from then
 * on and `onSizeChange` is called, so that the owner can call `stop`.
 */

/**
 * @param {GPUDevice} device
 * @param {Object} opts
 * @param {Function} opts.createStream - async () => stream, as `createMp4Stream`
 *   from ./mp4-recorder.js with its options bound
 * @param {GPUTextureFormat} opts.format - of the textures offered:
 *   'bgra8unorm' or 'rgba8unorm'
 * @param {Function} [opts.onFrame] - (frameCount) => void, after each encoded frame
 * @param {Function} [opts.onSizeChange] - () => void
 */
export function createVideoCapture(device, { createStream, format, onFrame, onSizeChange }) {
  if (format !== 'bgra8unorm' && format !== 'rgba8unorm') {
    throw new Error(`createVideoCapture: unsupported format ${format}`);
  }
  const swap = format === 'bgra8unorm';
  let stream = null;
  let starting = null;
  let size = null;
  let pending = 0;
  let accepting = false;
  let failure = null;
  let destroyed = false;
  // Frames are encoded one after another in the order they were captured.
  let chain = Promise.resolve();
  const free = [];
  const all = new Set();

  const takeBuffer = (bytes) => {
    const buffer = free.pop() ?? device.createBuffer({
      label: 'video capture readback',
      size: bytes,
      usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ,
    });
    all.add(buffer);
    return buffer;
  };
  const releaseBuffers = () => {
    for (const buffer of all) buffer.destroy();
    all.clear();
    free.length = 0;
  };

  return {
    get recording() { return accepting; },
    get pending() { return pending; },
    get frameCount() { return stream ? stream.frameCount : 0; },
    /** Bytes of GPU memory held by the readback buffers of a recording. */
    get bytes() {
      let total = 0;
      for (const buffer of all) total += buffer.size;
      return total;
    },

    /** Begin a recording. Resolves once frames are being accepted. */
    async start() {
      if (accepting || starting) return starting;
      starting = createStream().then((s) => {
        stream = s;
        size = null;
        failure = null;
        accepting = true;
        starting = null;
      }, (error) => {
        starting = null;
        throw error;
      });
      return starting;
    },

    /**
     * Offer a frame. Returns null if it is not wanted, or a function to call
     * after the encoder has been submitted.
     */
    capture(encoder, texture) {
      if (!accepting) return null;
      const width = texture.width & ~1;
      const height = texture.height & ~1;
      if (width === 0 || height === 0) return null;
      if (!size) size = { width, height, bytesPerRow: Math.ceil((width * 4) / 256) * 256 };
      if (size.width !== width || size.height !== height) {
        accepting = false;
        onSizeChange?.();
        return null;
      }
      const { bytesPerRow } = size;
      const buffer = takeBuffer(bytesPerRow * height);
      encoder.copyTextureToBuffer({ texture }, { buffer, bytesPerRow }, [width, height]);
      pending++;
      const target = stream;
      return () => {
        const mapped = buffer.mapAsync(GPUMapMode.READ);
        chain = chain.then(async () => {
          try {
            await mapped;
            const padded = new Uint8Array(buffer.getMappedRange());
            const data = new Uint8Array(width * height * 4);
            for (let y = 0; y < height; y++) {
              const row = padded.subarray(y * bytesPerRow, y * bytesPerRow + width * 4);
              if (swap) {
                const out = y * width * 4;
                for (let x = 0; x < width * 4; x += 4) {
                  data[out + x] = row[x + 2];
                  data[out + x + 1] = row[x + 1];
                  data[out + x + 2] = row[x];
                  data[out + x + 3] = 255;
                }
              } else {
                data.set(row, y * width * 4);
              }
            }
            buffer.unmap();
            free.push(buffer);
            if (target === stream && target.addFrame({ data, width, height })) onFrame?.(target.frameCount);
          } catch (error) {
            // Destroying the buffers rejects reads still in flight. Anything
            // else ends the recording and is reported by `stop`.
            if (!destroyed && target === stream && !failure) {
              failure = error;
              accepting = false;
            }
          } finally {
            pending--;
          }
        });
      };
    },

    /**
     * End the recording. Resolves to the file, as `finish` of the stream
     * returns it, once the frames still in flight have been encoded; null if
     * there was no recording or it held no frame. Rejects if a frame could
     * not be read back or encoded.
     */
    async stop() {
      if (starting) await starting.catch(() => {});
      if (!stream) return null;
      accepting = false;
      await chain;
      const finished = stream;
      stream = null;
      releaseBuffers();
      if (failure) {
        finished.cancel();
        throw failure;
      }
      return finished.finish();
    },

    /** Drop any recording in progress and free the buffers. */
    destroy() {
      destroyed = true;
      accepting = false;
      if (stream) stream.cancel();
      stream = null;
      releaseBuffers();
    },
  };
}
