# Compatibility Report — SakuSains Video 015

| Check | Result | Notes |
|---|---|---|
| Node v24.22.2 + Remotion 4.0.240 | PASS | `npm ci` clean (`201 packages`), `tsc --noEmit` passing |
| React 18.3.1 + R3F 8.17.10 + Three 0.169.0 | PASS | Exact versions verified against Video 014 production render |
| Shared Social Outro resolution | PASS | Vendored into `src/components/social-outro/` alongside canonical `videos/shared/social-outro/` |
| SwiftShader CPU-only WebGL | PASS | Avoids `MeshPhysicalMaterial` transmission multi-pass; uses single-pass GLSL `ThinFilmBubbleShader` |
| FFmpeg 6.1.1 (`libx264`, `aac`, `ebur128`, `loudnorm`) | PASS | Threads capped to `-threads 2` for VPS headroom |
| Detached PID-1 `systemd-run` | PASS | Verified via `sakusains-v015-worker-test.service` (`Slice=system.slice`) |
| Blender / CUDA / Faster-Whisper | N/A | Absent on VPS; not invoked |
