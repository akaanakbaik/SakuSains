---
title: "Production Memory Video 010"
date: 2026-12-07
tags:
  - sakusains
  - video-010
  - memory
  - lessons-learned
aliases:
  - Production Memory Video 010
status: final-published
---

# Catatan Memori Produksi — Video 010 (Kenapa Mata Kita Berair Saat Memotong Bawang?)

## Keputusan Ilmiah & Kreatif Kunci
1. **Akurasi Biokimia & Neurobiologi:** Menghindari mitos populer "asam sulfat membakar mata" dan "gas sulfur biasa". Menampilkan mekanisme akurat: kerusakan dinding sel *Allium cepa* -> prekursor *1-propenyl-L-cysteine sulfoxide* + **Alliinase** -> **LFS** (Imai et al., *Nature* 2002) -> ***syn*-propanethial-*S*-oxide** ($\text{C}_3\text{H}_6\text{OS}$, model ball-and-stick stereokimia *syn*/*Z*) -> aktivasi **TRPA1** pada saraf sensorik kornea -> **saraf trigeminal (CN V)** -> batang otak -> **saraf fasialis (CN VII)** -> **kelenjar lakrimal** -> air mata refleks pembilas.
2. **Standar Baru 45 FPS Deterministik:** Video 010 menjadi episode pertama SakuSains yang dibangun penuh pada **45 FPS native** (`2.475 frame` / `55.000s`, aman di bawah batas `57.0s` / `2.565 frame`). Kedipan Saku dikalibrasi menjadi 6 frame (`~133 ms`), dan seluruh animasi Three.js + Remotion murni berbasis `useCurrentFrame()`.
3. **4 Modul 3D Terintegrasi:** `OnionCell3D.tsx`, `BiochemReaction3D.tsx`, `EyeAnatomy3D.tsx`, dan `LacrimalReflex3D.tsx` dengan `visible` toggling dalam satu `<ThreeCanvas>` `540x960` 2x-upscaled untuk stabilitas headless `swangle`.
4. **Kepatuhan Global (`ALUR.md` & `antislop`):** `voice.txt` ditutup tagline wajib `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`, nol em-dash (`—`) pada copy/subtitle/HUD, nol komentar di `src/`, subtitle `bottom: 420px` maks 2 baris, dan Saku 100% sesuai `Saku.md` tanpa `flipX`.

## Hasil Final & Pengiriman (Owens CDN)
- **Narasi ElevenLabs V4:** `assets/audio/source/narration-original.mp3` (`48.849s`) -> disegmentasi ke `narration-segments.json` + `narration-edited.wav` -> master 9 lapisan `public/audio/final-mix.mp3` (`-16.2 LUFS`, `LRA 2.2 LU`, True Peak `-1.7 dBFS`, `48 kHz Stereo`).
- **Video Final 45 FPS:** `output/kenapa-mata-berair-bawang-010.mp4` (`27.6 MB`, `1080 x 1920`, `45/1 FPS`, `2.340 frames`, `52.053s`, `H.264 High L4.0`, `yuv420p`, `BT.709`, `+faststart`, `short_qa.py` lolos `0` black/white/frozen).
- **Verified Owens CDN URL:** https://cdn.owens.my.id/qScgvCCa.mp4 (terdaftar di root `README.md`, `videos/video-010/README.md`, dan `qa-report.md`).
