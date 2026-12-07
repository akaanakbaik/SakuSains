---
title: "Camera Plan Video 008: Cinematic Camera Choreography"
date: 2026-12-07
tags:
  - sakusains
  - video-008
  - camera-plan
aliases:
  - Camera Plan Video 008
status: final
---

# Camera Plan — SakuSains Video 008

Seluruh gerakan kamera 100% deterministik berbasis `useCurrentFrame()`, memakai kurva `smootherStep`, dilengkapi `cameraCreep()` halus (nol *frozen spans >= 12f*), dan menjaga `near: 0.12`, `far: 60` + `camera.updateProjectionMatrix()`.

| Scene | Frame Range | Camera Position (Start -> End) | Camera Target (Start -> End) | FOV | Movement Type | Easing | Transition Out |
|---|---|---|---|---:|---|---|---|
| **S1 — Hook Real Footage** | `0–216` | 2D Dolly-in `scale 1.02 -> 1.15`, pan `(0, 0) -> (-12px, -18px)` | Fokus hidung & ekspresi antisipasi bersin | N/A | **Cinematic Push-in** | `smootherStep` | Cross-dissolve `10f` |
| **S2 — Pemandu Saku** | `216–324` | 2D Studio subtle scale `1.54 -> 1.62` | Wajah & gestur Saku | N/A | **Motivated Push-in** | `smootherStep` | Zoom-in `10f` ke S3 |
| **S3 — Makro 3D Mukosa Hidung** | `324–576` | `(-1.35, 1.35, 5.45) -> (0.45, 0.88, 3.85)` | `(-0.2, 0.1, 0) -> (0.15, 0.05, 0.1)` | `42° -> 37°` | **Macro Fly-through + Pan** mengikuti debu/serbuk sari menyentuh mukosa | `smootherStep` | Cross-dissolve `10f` |
| **S4 — 3D Saraf Trigeminal -> Batang Otak** | `576–780` | Waypoint kuadran: `(2.35, 0.45, 5.15) -> (0.35, 0.25, 5.55) -> (-1.65, -0.1, 4.95)` | `(0.3, 0.05, 0.4) -> (-0.15, -0.35, -0.15)` | `40° -> 36°` | **Neural Tracking + Quadrant Orbit** (radius aman `>= 5.0`) | `smootherStep` | Cross-dissolve `10f` |
| **S5 — 3D Biomekanika Bersin (3 Fase)** | `780–1245` | Inspirasi/Kompresi: `(0.0, 0.25, 6.4) -> (0.25, 0.15, 5.35)` -> Ekspulsi: `(0.25, 0.15, 5.35) -> (-0.25, 0.55, 6.65)` + 6f decaying micro-kick saat glotis terbuka | `(0, 0.05, 0) -> (0, 0.35, 0)` | `41° -> 37° -> 43°` | **Compression Push-in -> Expulsion Pull-back + Micro-Kick** | `smootherStep` | Pull-back `10f` |
| **S6 — Outro Saku** | `1245–1575` | 2D Studio settle `1.62 -> 1.54` + subtle breathing motion | Saku & brand lockup | N/A | **Warm Pull-back** | `smootherStep` | Clean end + audio fade |
