---
title: "Camera Plan Video 007: Koreografi Kamera Dinamis"
date: 2026-12-06
tags:
  - sakusains
  - video-007
  - camera-plan
aliases:
  - Camera Plan Video 007
status: final
---

# Camera Plan — SakuSains Video 007

Seluruh pergerakan kamera bersifat **100% deterministik** berbasis `useCurrentFrame()`, menggunakan kurva `smootherStep` (tanpa linear mentah), dilengkapi `cameraCreep()` halus agar nol *frozen spans >= 12f*, dan menjaga *Vector Law* (arah gerak Z konsisten saat masuk ke mekanisme mikro dan keluar saat kesimpulan).

| Scene | Frame Range | Camera Position (Start -> End) | Camera Target (Start -> End) | FOV | Movement Type & Direction | Easing | Transition Out |
|---|---|---|---|---:|---|---|---|
| **S1a — Hook Makanan** | `0–115` | 2D Ken Burns Push-in `scale 1.00 -> 1.11`, pan `(0, 0) -> (-18px, -12px)` | Fokus uap & tekstur makanan hangat | N/A (2D footage) | **Dolly-in + Subtle Pan** | `smootherStep` | Cut ekspresi (`6f` crossfade) |
| **S1b — Hook Hidung Tersumbat** | `115–225` | 2D Push-in `scale 1.04 -> 1.12`, drift `(14px, 0) -> (-10px, -8px)` | Wajah/ekspresi hidung tersumbat | N/A (2D footage) | **Slow Dolly-in + Drift** | `smootherStep` | Cross-dissolve `10f` ke S2 |
| **S2 — Pemandu Saku** | `225–345` | `3D Backdrop: (0, 0.3, 6.2) -> (0, 0.25, 5.4)` + Saku scale `1.0 -> 1.03` | `(0, 0.1, 0)` | `42° -> 40°` | **Motivated Dolly-in** | `smootherStep` | Zoom-through `10f` ke S3 |
| **S3 — Anatomi 3D Lidah** | `345–555` | `(0.8, 2.35, 5.25) -> (-0.55, 1.55, 3.85)` | `(0, 0.05, 0.15) -> (0, 0.12, 0.0)` | `42° -> 38°` | **Macro Dolly-in + Orbit 28°** | `smootherStep` | Fly-through `12f` ke S4 |
| **S4 — Jalur Retronasal 3D** | `555–885` | `(-0.35, -0.55, 5.45) -> (0.20, 0.85, 4.55) -> (0.35, 1.15, 4.25)` | `(0, -0.55, 0) -> (0, 0.65, 0) -> (0, 0.95, 0)` | `40° -> 37°` | **Vertical Tracking Shot + Fly-through Tilt-Up** mengikuti molekul aroma dari mulut ke epitel olfaktori | `smootherStep` (2 segmen) | Dolly-up `12f` ke S5 |
| **S5 — Integrasi Otak 3D** | `885–1125` | Waypoint kuadran: `(2.6, 0.65, 4.85) -> (0.35, 0.55, 5.35) -> (-2.1, 0.45, 4.95)` | `(0, 0.15, 0) -> (0.25, 0.05, 0.3)` (OFC) | `39° -> 36°` | **Quadrant Orbit + Focus Push** (radius aman `>= 5.3` agar nol clipping) | `smootherStep` | Cross-dissolve `10f` ke S6 |
| **S6 — Normal vs Tersumbat** | `1125–1440` | `(0.0, 0.15, 6.85) -> (0.18, 0.12, 6.25)` | `(0, 0.05, 0) -> (0.22, 0.05, 0)` | `40° -> 38°` | **Truck Right + Controlled Push-in** ke blokade lendir (jarak `z >= 6.25` agar kedua sisi komparasi masuk penuh di 9:16) | `smootherStep` | Pull-back `12f` ke S7 |
| **S7 — Outro Saku** | `1440–1575` | `(0, 0.25, 5.3) -> (0, 0.35, 6.1)` + Saku settle halus | `(0, 0.1, 0)` | `40° -> 42°` | **Warm Pull-back + Subtle Creep** | `smootherStep` | Clean end hold + audio fade |

## Aturan Stabilitas Kamera (Pelajaran Video 004–006)
- `near: 0.12`, `far: 60` untuk seluruh `PerspectiveCamera` agar presisi depth buffer terjaga di `swangle`.
- Panggil `camera.updateProjectionMatrix()` setiap kali `fov` berubah.
- Untuk komparasi berdampingan 3D di Scene 6, pertahankan jarak kamera `z >= 6.25` dan lebar total subjek `<= 3.8` unit agar kedua panel selalu aman dalam rasio vertikal `9:16`.
- Tidak ada gerakan acak atau *hand-held shake* yang menyebabkan *motion sickness*.
