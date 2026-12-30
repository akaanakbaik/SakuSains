# Production Memory — SakuSains Video 015

Summary of durable technical and creative facts carried forward into Video 016+:
- Reusable social outro now lives canonically at `videos/shared/social-outro/` with exact 7 accounts (`sakusains.akaa.dev`, `@sakusains` FB/TT/IG/Threads, `@SakuSains` YT, `@sakusains1` X).
- Thin-film iridescence on CPU-only SwiftShader should use analytical Airy GLSL shaders (`ThinFilmBubbleShader.ts`) with continuous 3D surface coordinates `normalize(vLocalPos)` rather than UV spherical noise (avoids pole pinching) or `MeshPhysicalMaterial` transmission multi-passes.
- 3D optical wave lines should always use `TubeGeometry` with slight emissive lift so rays stay crisp after H.264 compression on smartphones.
- Subtitle positioning must keep clear vertical margin above Saku's feet (`bottom: 365px` for main scenes, `bottom: 265px` for S10 outro).
- Detached PID-1 `systemd-run` (`CPUQuota=180%`, `MemoryHigh=2000M`, `MemoryMax=3000M`, `Nice=19`, `IOSchedulingClass=idle`, `--concurrency=1`) protects Docker/Pterodactyl workloads and survives SSH disconnects.
