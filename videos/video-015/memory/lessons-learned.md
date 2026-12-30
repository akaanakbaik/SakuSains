# Lessons Learned — SakuSains Video 015

1. **Vendor shared components hermetically:** Placing `shared/social-outro` outside `video-015/node_modules` breaks TypeScript module resolution for `react`; keeping the canonical source in `videos/shared/social-outro/` and copying it into `src/components/social-outro/` keeps builds self-contained.
2. **Continuous 3D noise beats UV noise on spheres:** `atan(z, x)` produces horizontal pole seams on `SphereGeometry`; evaluating `fbm` directly on `normalize(vLocalPos)` eliminates every seam immediately.
3. **Never use modulo resets for camera drift:** `(frame % 450)` creates visible scale snaps every 10 seconds; replace with pure sinusoidal drift.
4. **Always inspect SVG paint order visually:** Leader lines placed after `<rect>` backgrounds cut across callout labels; render lines/dots underneath card plates.
5. **WebGL 1px `<line>` disappears on phones:** Switching optical waves to 3D `TubeGeometry` makes constructive/destructive interference instantly legible.
6. **Subtitles over real video & 3D need concise 2-line copy:** Tightening cues keeps `SubtitleBar` strictly at 1–2 lines and prevents crowding Saku's shoes.
