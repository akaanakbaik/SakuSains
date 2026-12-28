# Rule: Zero-Server Browser MP4 Export (`WebCodecs` + `mp4-muxer`)

Render Full HD `.MP4` files directly on the user's device with zero cloud render cost.

## 1. Deterministic Export Pipeline
1. **Render Audio First**: Build the complete `48000 Hz` stereo `AudioBuffer` via `OfflineAudioContext` for exact duration `totalSec`.
2. **Initialize Muxer**:
   ```ts
   import { Muxer, ArrayBufferTarget } from "mp4-muxer";

   const target = new ArrayBufferTarget();
   const muxer = new Muxer({
     target,
     video: { codec: "avc", width, height },
     audio: { codec: "aac", numberOfChannels: 2, sampleRate: 48000 },
     fastStart: "in-memory",
   });
   ```
3. **Configure `VideoEncoder` (H.264 AVC)**:
   - Use `avc1.640028` (High Profile Level 4.0) or fallback to `avc1.42001f` (Baseline).
   - Ensure `width` and `height` are **even integers** (`width % 2 === 0 && height % 2 === 0`).
   - Emit keyframe every 60 frames (`keyFrame: frameIndex % 60 === 0`).
   - Backpressure guard: if `videoEncoder.encodeQueueSize > 8`, yield briefly (`await new Promise(r => setTimeout(r, 10))`) so browser memory stays flat.
4. **Encode Audio & Video, Flush, Finalize**:
   - Encode every `1024`-sample `AudioData` chunk -> `await audioEncoder.flush()`.
   - Render every frame `0..totalFrames - 1` onto an offscreen canvas -> wrap in `new VideoFrame(canvas, { timestamp, duration })` -> `videoEncoder.encode(frame)` -> **`frame.close()` immediately** to avoid GPU memory leaks!
   - `await videoEncoder.flush()` -> `muxer.finalize()` -> `new Blob([target.buffer], { type: "video/mp4" })`.

## 2. Graceful Fallback
- Always probe `VideoEncoder.isConfigSupported(...)` and `AudioEncoder.isConfigSupported(...)` before starting.
- If a browser lacks WebCodecs AAC/H.264 support, fall back cleanly to `MediaRecorder` (`video/webm;codecs=vp9,opus`) using `canvas.captureStream(30)` + `MediaStreamAudioDestinationNode` so exports still include real audio.
