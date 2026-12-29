---
title: "Shotlist & Camera Choreography (45 FPS): SakuSains Video 013"
date: 2026-12-29
tags:
  - sakusains
  - video-013
  - shotlist
  - cinematography
status: phase-2-audio-locked
---

# Shotlist & Koreografi Kamera: Video 013

Seluruh kamera dikunci deterministik pada `src/camera/cameraRig.ts` (`near: 0.12`, `far: 65`, `gsap.parseEase("power2.inOut")`, `720×1280` `ThreeCanvas` upscaled `1.5×` ke `1080×1920`). Tidak ada kamera diam statis (`>= 12 frame`).

| Shot | Frame | Posisi Awal `[x, y, z]` | Posisi Akhir `[x, y, z]` | Look-At Awal → Akhir | FOV | Jenis Gerak & Motivasi |
|---|---|---|---|---|---|---|
| **S1_Hook** | `0–290` | `[-1.30, 2.35, 7.60]` | `[-0.40, 1.95, 6.65]` | `[0.22, 0.35, 0] → [0.28, 0.32, 0]` | `42 → 39` | Macro push-in & tracking lembut mengikuti gerak awal paku |
| **S2_Pertanyaan** | `290–462` | `[0.10, 1.75, 6.75]` | `[0.55, 1.55, 6.15]` | `[0.18, 0.42, 0] → [0.24, 0.34, 0]` | `41 → 39` | Lateral dolly mempertegas celah udara kosong |
| **S3_MedanMagnet** | `462–760` | Orbit `-0.36 rad`, `r=7.80`, `y=2.20` | Orbit `+0.44 rad`, `r=6.95`, `y=2.65` | `[0.26, 0.48, 0] → [0.18, 0.44, 0]` | `43 → 41` | Orbit 3D lembut menyingkap kedalaman partikel medan dipol |
| **S4_DomainAcak** | `760–1192` | `[-0.25, 0.45, 9.60]` | `[0.35, 0.25, 8.55]` | `[0.00, 0.08, 0] → [0.05, 0.04, 0]` | `44 → 42` | Push-in lambat dan stabil saat mengenalkan istilah domain magnetik |
| **S5_InteraksiDomain** | `1192–1514` | `[0.35, 0.25, 8.55]` | `[-0.35, 0.42, 8.15]` | `[0.05, 0.04, 0] → [0.08, 0.05, 0]` | `42 → 41` | Lateral glide lembut saat dinding domain membesar & panah sejajar |
| **S6_GayaTarik** | `1514–1910` | `[-0.80, 2.15, 7.60]` | `[0.32, 1.72, 6.20]` (+ punch `0.22`) | `[0.16, 0.36, 0] → [0.34, 0.32, 0]` | `42 → 39` | Pull-in terarah + micro punch-settle saat paku menempel frame `1872` |
| **S7_Perbandingan** | `1910–2268` | `[-0.45, 3.65, 8.60]` | `[0.32, 3.35, 7.95]` | `[-0.08, 0.24, 0] → [0.02, 0.20, 0.06]` | `44 → 42` | Sudut tinggi moderat menampilkan Fe, Cu, Al, dan magnet sekaligus |
| **S8_PayoffClosing** | `2268–2700` | `[0.36, 1.75, 6.50]` | `[-0.28, 2.15, 7.60]` | `[0.30, 0.32, 0] → [0.22, 0.34, 0]` | `39 → 42` | Pull-back tenang menuju lockup SakuSains |
