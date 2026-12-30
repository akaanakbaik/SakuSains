# Dependency Audit — SakuSains Video 015

| Package | Version | License | Role | Why Chosen |
|---|---|---|---|---|
| `remotion` | `4.0.240` | Remotion License | Master timeline & deterministic frame engine | Matches Video 010–014 proven pipeline |
| `@remotion/cli` | `4.0.240` | Remotion License | Headless CLI rendering & still extraction | Verified on Ubuntu 24.04 + Google Chrome |
| `@remotion/three` | `4.0.240` | Remotion License | React Three Fiber bridge inside Remotion | Deterministic frame-synced WebGL |
| `@react-three/fiber` | `8.17.10` | MIT | Declarative Three.js scene tree | Compatible with React 18.3.1 & Three 0.169 |
| `three` | `0.169.0` | MIT | 3D scenes, `InstancedMesh`, custom GLSL `ShaderMaterial` | Zero transmission double-pass bloat on SwiftShader |
| `gsap` | `^3.12.7` | Standard GreenSock License | Pure easing curves (`gsap.parseEase`) | Zero RAF timers; deterministic frame math |
| `lottie-web` | `^5.12.2` | MIT | Optional scrubbed SVG accents | Installed to preserve parity with SakuSains v3.1.0 stack |
| `react` / `react-dom` | `18.3.1` | MIT | UI & SVG component layer | Stable target for Remotion 4.0.240 |
| `typescript` | `5.6.3` | Apache-2.0 | Strict type checking (`noEmit`) | Verified zero errors |

## Deliberately Omitted Packages
- `motion` (`motiondivision/motion`): omitted to prevent overlapping animation drivers with Remotion + GSAP.
- `three-stdlib` extra post-processing bloom/transmission passes: omitted because CPU-only SwiftShader suffers 3–4× slowdown with multi-pass FBOs, and optical realism is achieved analytically inside `ThinFilmBubbleShader.ts`.
- Paid TTS SDKs (`@elevenlabs/elevenlabs-js`): omitted because Video 015 mandates manual ElevenLabs V4 web UI workflow.
