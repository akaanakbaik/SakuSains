---
title: "Production Memory Detail — Video 011"
date: 2026-12-28
tags:
  - sakusains
  - video-011
  - memory
  - lessons-learned
status: stage-1-complete
---

# Catatan Memori Produksi & Pelajaran Kunci — Video 011

## 1. Pelajaran Audit Skill (`skill-registry.md`)
- Selalu baca **isi file `LICENSE` penuh**, jangan mengandalkan pencarian keyword sederhana:
  - `PandhuWibowo/asia-3d-assets` ternyata **CC BY 4.0** (bukan CC-NC).
  - `Imbad0202/academic-research-skills` benar-benar **CC BY-NC 4.0**.
  - `fxrnands/kisalora-animation` mewajibkan watermark `"KISALORA ANIMATION"` pada properti bertulisan.
  - `mattypark/Motion-graphics-skill` adalah **All rights reserved**.
  - `kurbitaev/ghost-editor` dan `claudeai-x/threejs-skills` sudah **HTTP 404**.

## 2. Pelajaran Teknis & Visual QA
- **Lottie-web di Remotion headless:** File Lottie v5 wajib menyertakan wrapper `ty: "gr"` + `ty: "tr"` serta properti `e`, `i`, `o` pada keyframe animasi, dan harus diinisialisasi di `useLayoutEffect` dengan `delayRender`/`continueRender` agar terlihat sinkron pada frame pertama/still.
- **Spectrogram Audio QA:** Inspeksi visual `qa/audio-spectrogram.png` berhasil menangkap harmonik bertangga `2–18 kHz` dari `amb_micro_pad_855819.mp3`; perbaikan `highpass=110, lowpass=680` membersihkannya.
- **2-Pass `loudnorm`:** Lebih akurat dibanding single-pass (`-16.4 LUFS`, Peak `-1.4 dBFS`, bebas risiko clipping).
- **LeaderCallout 2D di Atas 3D Glossy:** Selalu gunakan backing pill gelap semi-opaque di belakang teks callout agar garis diagonal tidak menembus teks dan kontras tetap tinggi di atas permukaan amber minyak maupun biru air.
- **Distribusi Fibonacci 3D:** Mengelilingi tetesan minyak teremulsi dengan distribusi Fibonacci 3D (18 surfaktan) jauh lebih meyakinkan dari segala sudut kamera dibanding cincin 2D datar.

## 3. Handoff Stage 2
Menunggu upload manual `assets/audio/source/narration-original.mp3` dari ElevenLabs V4 (`voice.txt` 118 kata, 0 em-dash, diakhiri `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`).
