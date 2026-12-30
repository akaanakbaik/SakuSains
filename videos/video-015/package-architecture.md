# Package Architecture & Compatibility Report — SakuSains Video 015

## Architecture Separation
- `videos/shared/social-outro/`: Canonical reusable outro package for Video 015 and future episodes (`socialAccounts.ts`, `PlatformIcons.tsx`, `SakuSainsSocialOutro.tsx`, `index.ts`).
- `videos/video-015/src/components/social-outro/`: Hermetic local copy inside the Remotion project root so `tsc --noEmit` and Webpack resolve `react` from `video-015/node_modules`.
- `videos/video-015/src/timeline.ts`: Single source of truth for `45 FPS`, `4,725 frames`, scene boundaries, speech spans, blink schedule, thickness/angle sweep functions, and subtitles.
- `videos/video-015/src/camera/cameraRig.ts`: Continuous frame-driven camera positions/look-at/FOV across S02–S09.
- `videos/video-015/src/three/`: Pure physics math (`thinFilmPhysics.ts`), custom Airy GLSL shader (`ThinFilmBubbleShader.ts`), and 4 modular 3D scenes mounted strictly between frames `540–4319`.
- `videos/video-015/src/components/`: `SakuCharacter.tsx` + `sakuMotion.ts` (keyframed performance engine), `RealMediaStage.tsx`, `SubtitleBar.tsx`.
- `videos/video-015/src/diagrams/OpticalDiagrams2D.tsx`: Animated callouts, live Airy spectrum bars, constructive/destructive wave sum oscilloscopes.

## Environment Compatibility
- OS: Ubuntu 24.04.5 LTS (`x86_64`, Linux `6.8.0`)
- Runtime: Node `v24.22.2`, Python `3.12`, FFmpeg `6.1.1`, Google Chrome headless
- GPU: Virtual VGA only (no hardware CUDA/NVENC) → SwiftShader software WebGL (`swangle`) with `720×1280` canvas scaled `1.5×` (benchmarked in Phase 16).
- Blender: Not installed on VPS; Blender skill principles applied conceptually as lookdev/lighting standards in Three.js.
- Lockfile: Copied and verified via `npm ci` (`201 packages installed in 6s`).
