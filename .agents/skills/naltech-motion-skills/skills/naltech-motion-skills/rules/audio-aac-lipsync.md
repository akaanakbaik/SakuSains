# Rule: Audio Mixing (48kHz AAC), Lip-Sync & Subtitle Export

Reliable audio is what separates a real video from a silent canvas demo.

## 1. Standard Audio Specification
- **Sample Rate**: Always render at **`48000 Hz`** stereo (`2 channels`). WebCodecs `AudioEncoder` (`mp4a.40.2`, AAC-LC) works most reliably across Chrome, Edge, Brave, and Safari at `48000 Hz` and `128 kbps`.
- **Frame Chunking (`1024` samples)**: Feed PCM frames to `AudioEncoder` in exact `1024`-sample chunks (`f32-planar` layout) with monotonically increasing timestamps in microseconds (`Math.round((sampleOffset / sampleRate) * 1_000_000)`).

## 2. Procedural Royalty-Free BGM & SFX (Zero External Assets Required)
- Synthesize clean, subtle background music and beat-transition whoosh/pop SFX inside `OfflineAudioContext(2, totalSamples, 48000)`:
  - Keep BGM gain low (`0.12–0.18`) when voiceover is present so dialogue stays crystal clear.
  - Trigger crisp transient SFX (`pop` / `whoosh`) exactly at beat boundaries (`beatStartSec`).
  - Apply a soft limiter / `tanh` saturation stage at the end so mixed stereo peaks never clip above `0.95`.

## 3. Pre-Compute 30fps Lip-Sync Amplitude Envelope
When mixing a user's MP3/WAV or TTS audio track:
```ts
export function extractAmplitudeEnvelope(buffer: AudioBuffer, fps = 30): Float32Array {
  const ch = buffer.getChannelData(0);
  const samplesPerFrame = Math.floor(buffer.sampleRate / fps);
  const frames = Math.ceil(ch.length / samplesPerFrame);
  const env = new Float32Array(frames);
  for (let f = 0; f < frames; f++) {
    let sumSq = 0;
    const start = f * samplesPerFrame;
    const end = Math.min(ch.length, start + samplesPerFrame);
    for (let i = start; i < end; i++) sumSq += ch[i] * ch[i];
    const rms = Math.sqrt(sumSq / Math.max(1, end - start));
    env[f] = Math.min(1, rms * 4.2);
  }
  return env;
}
```

## 4. Zero-Swap Speaker Attribution & Silent-Mouth Lock (Multi-Speaker Clips)
When animating 2–4 cartoon podcast speakers from a real audio clip:
- **Listen & Verify Before Coding**: Listen directly to the exported audio (in 10–15s slices for clips >25s) and write a second-by-second **Speaker Cue Sheet** (`start–end: [speaker] | laugh: [...] | text`) so ZERO lines are attributed to the wrong host.
- **Single Source of Truth**: Feed the exact same `TRANSCRIPT` array into BOTH the bottom captions speaker pill AND `getCharacterVoiceState(frame, fps, speakerId, transcript, rmsEnvelope)`.
- **Strict Silent-Mouth Lock**: Return `{ speaking: false, laughing: false, mouthOpen: 0 }` for every character who is neither `chunk.speaker`, in `chunk.coSpeakers`, nor in `chunk.laughingSpeakers`. Silent characters react with eyes, brows, and subtle nods while keeping their mouths cleanly closed.

## 5. Companion Exports (`.WAV` & `.SRT`)
- Provide a 1-click PCM 16-bit `.WAV` exporter for creators who want to fine-tune audio in CapCut/Premiere.
- Generate valid `.SRT` subtitles directly from beat start/end timestamps (`HH:MM:SS,mmm --> HH:MM:SS,mmm`).
