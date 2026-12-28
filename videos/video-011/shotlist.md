---
title: "Shotlist & Cinematic Camera Choreography — Video 011 (45 FPS)"
date: 2026-12-28
tags:
  - sakusains
  - video-011
  - shotlist
  - cinematography
status: approved-stage-1
---

# Shotlist & Koreografi Kamera — Video 011 (`45 FPS` Native)

> Seluruh gerakan kamera dikendalikan secara deterministik oleh `src/camera/cameraRig.ts` berbasis `useCurrentFrame()` dan `gsap.parseEase` / `smootherStep`. Tidak ada frame statis (`>= 12 frame` diam) di seluruh 7 shot.

| Shot | Frame | Durasi | Kamera Awal `(pos / look / fov)` | Kamera Akhir `(pos / look / fov)` | Jenis Gerak & Motivasi | Fokus & Pergerakan Objek | Transisi | Sinkron Audio |
|---|---|---:|---|---|---|---|---|---|
| **S1A** | `0–135` | `3.0s` | Footage Full-bleed `scale 1.04` | `scale 1.13, ty -18px` | Macro push-in halus | Tangan terkena air; menyorot efek licin | Cross-dissolve `14f` ke S1B | `A01` ambience + `A02` air mengalir |
| **S1B** | `135–248` | `2.5s` | Footage `scale 1.05` | `scale 1.18` | Push-in menuju busa | Sabun cair & busa di telapak tangan | Soft radial zoom + `A04` whoosh | `A03` pompa/gosok sabun |
| **S2** | `248–585` | `7.5s` | `[0.8, 1.85, 8.6]` / `[0, 0.05, 0]` / `40°` | `[-0.65, 0.45, 6.8]` / `[0, -0.1, 0]` / `37°` | Dolly-in + descending tilt | Air polar ($\text{H}_2\text{O}$) bergerak kohesif di atas minyak amber yang tetap datar | Seamless fade ke S3 + `A04` whoosh | `A05` ambience mikro + `A06` aksen polar |
| **S3** | `585–990` | `9.0s` | `[2.4, 0.5, 8.4]` / `[0.25, 0.05, 0]` / `40°` | `[-1.2, 0.15, 7.2]` / `[0.15, 0.1, 0]` / `38°` | Orbit arc lembut mengelilingi hero surfaktan | Molekul natrium stearat berputar pelan; $\text{Na}^+$ mengambang di dekat $-\text{COO}^-$; Saku `explain` masuk di sisi kiri-bawah | Dissolve kontinu ke S4 | `A06` aksen molekuler halus |
| **S4** | `990–1463` | `10.5s` | `[0.4, 2.0, 9.0]` / `[0, -0.15, 0]` / `41°` | `[2.9, 0.55, 6.9]` / `[0.2, 0.25, 0]` / `37°` | Crane-down -> tracking orbit | Surfaktan menyerbu antarmuka -> lapisan minyak *roll-up* -> potongan misel melayang | Push-in mengikuti tetesan terangkat | `A06` aksen adsorpsi & misel |
| **S5A** | `1463–1710` | `5.5s` | `[-1.2, 1.15, 8.6]` / `[-0.2, 0.1, 0]` / `40°` | `[2.2, 0.45, 7.7]` / `[0.65, 0.15, 0]` / `38°` | Lateral tracking shot kiri->kanan | Gelombang *shear* menggeser & mengangkat droplet berlapis surfaktan | Match-cut ke footage S5B (`16f`) | `A03` gosok + `A07` arus air membilas |
| **S5B** | `1710–1890` | `4.0s` | Footage `scale 1.09` | `scale 1.02` | Pull-back halus lega | Pembilasan tangan bersih di bawah air mengalir + aksen Lottie gelembung | Wipe/fade bersih ke S6 | `A07` bilas air + `A08` pop bersih |
| **S6** | `1890–2205` | `7.0s` | Komposisi 2D penuh `1080×1920` | Subtle breathing parallax | Kinetic card staging | Perbandingan animasi Sebelum (Air Saja) vs Sesudah (Sabun + Gosok + Bilas) | Clean fade ke studio terang S7 | `A08` aksen transisi + musik mengembang |
| **S7** | `2205–2385` | `4.0s` | Studio `#EEF4FA` penuh | Subtle scale settle `0.98 -> 1.0` | Stable hero outro + gerak Saku | Saku melambai ramah + gelembung Lottie tipis + tagline wajib | Fade-out musik halus `1.6s` | Tagline SakuSains + musik resolve |
