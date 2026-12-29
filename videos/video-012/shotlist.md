---
title: "Shotlist & Koreografi Kamera 45 FPS: Video 012"
date: 2026-12-28
tags:
  - sakusains
  - video-012
  - shotlist
  - cinematography
status: locked-60s-2700f
---

# Shotlist & Koreografi Kamera: Video 012 (`60,000 detik` / `2.700 frame @ 45 FPS`)

> Seluruh gerakan kamera 3D dikendalikan secara deterministik oleh `src/camera/cameraRig.ts` (`near: 0.12`, `far: 65`, `gsap.parseEase`, `smootherStep`, tanpa static hold `>= 12 frame`).

| Shot | Frame | Waktu (s) | Durasi | Lapisan Visual | Kamera Awal `(pos / look / fov)` | Kamera Akhir `(pos / look / fov)` | Transisi & Sinkron Audio |
|---|---|---:|---:|---|---|---|---|
| **S1** | `0–358` | `0.00–7.96` | `7.96s` | Real Footage (`px_2793`, `<Sequence>`) + Hook Title | `scale 1.04, ty 0` | `scale 1.16, ty -14px` | Crossfade 14f -> S2; `A01` kernel drop + `A02` sizzle + `A03` whoosh |
| **S2** | `358–504` | `7.96–11.20` | `3.24s` | 3D `HeatingPressureScene3D` + Thermal HUD | `[1.85, 2.75, 9.4]` / `[0, 0.05, 0]` / `42°` | `[0.35, 1.35, 7.6]` / `[0, 0.08, 0]` / `39°` | Crossfade -> S3; `A02` sizzle + `A03` whoosh + awal `A04` pad |
| **S3** | `504–729` | `11.20–16.20` | `5.00s` | 3D `CutawayAnatomyScene3D` + `AnatomyCallouts` + **Saku** (`explain`, tanpa `flipX`) | Orbit `0.28 rad`, `dist 9.2`, `y 0.45` / `[-0.08, -0.05, 0]` / `40°` | Orbit `-0.22 rad`, `dist 8.6`, `y 0.16` / `[-0.08, -0.05, 0]` / `39°` | Transisi mulus -> S4; `A04` pad + 3x `A05` tap accent |
| **S4** | `729–1413` | `16.20–31.40` | `15.20s` | 3D `CutawayAnatomyScene3D` (uap + ember stress ramp + bulge + tremor) + Thermal Gauge | Orbit `-0.18 rad`, `dist 8.9`, `y 0.32` / `[0, 0.05, 0]` / `40°` | Orbit `0.18 rad`, `dist 8.1`, `y 0.18` + micro-shake / `39°` | Cut -> S5A; `A06` steam hiss + `A07` tension swell |
| **S5A** | `1413–1791` | `31.40–39.80` | `8.40s` | 3D `CrackPopJumpScene3D` (crack `f1430` -> pop `f1440` -> expand `f1516` -> starch-leg jump `f1476–1570`) + Lottie `steam-pop` | `[0.55, 0.52, 8.2]` -> `[0.28, 0.42, 7.8]` (pra-pop) | `[-1.05, 1.55+track, 11.4]` / `[0, 0.18+track, 0]` / `43°` | Match-cut -> S5B; **`A08` crack -> `A09` POP -> `A10` puff** |
| **S5B** | `1791–1861` | `39.80–41.36` | `1.56s` | Real Footage (`px_2792`, `<Sequence>`) | `scale 1.03` | `scale 1.11` | Crossfade -> S6A; `A03` whoosh + `A12` awal bowl |
| **S6A** | `1861–2090` | `41.36–46.44` | `5.09s` | 3D `AcousticInspectScene3D` (flake + 3 gelombang akustik) + `AcousticWaveOverlay` (`~6 ms`) | Orbit `-0.42 rad`, `dist 9.8`, `y 0.80` / `[0, 0.06, 0]` / `41°` | Orbit `0.40 rad`, `dist 9.2`, `y 0.42` / `[0, 0.06, 0]` / `40°` | Crossfade -> S6B; `A11` replay POP edukatif |
| **S6B** | `2090–2279` | `46.44–50.64` | `4.20s` | 2D `KernelComparison` (*Biji Ideal* vs *Biji Gagal*) | Subtle breathing pulse & rising vapor leak | Continuous motion hingga cut | Crossfade -> S7A; `A03` whoosh |
| **S7A** | `2279–2491` | `50.64–55.36` | `4.71s` | Real Footage (`px_301691` vertical slow-mo glass bowl!) + 4 kata kunci | `scale 1.08` | `scale 1.01` | Crossfade -> S7B; `A12` popcorn bowl rustle |
| **S7B** | `2491–2700` | `55.36–60.00` | `4.64s` | 2D Studio `#EEF4FA` + **Saku** (`wave`, `smile`, blink `6f`, tanpa `flipX`) + Lottie + hold `1.52s` | Clean settle + gentle wave & drift | Clean resolve tepat `f2700` | `A03` whoosh + `A13` musik fade-out `1.8s` |
