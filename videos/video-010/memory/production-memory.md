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
status: preview-ready
---

# Catatan Memori Produksi — Video 010 (Kenapa Mata Kita Berair Saat Memotong Bawang?)

## Keputusan Ilmiah & Kreatif Kunci
1. **Akurasi Biokimia & Neurobiologi:** Menghindari mitos populer "asam sulfat membakar mata" dan "gas sulfur biasa". Menampilkan mekanisme akurat: kerusakan dinding sel *Allium cepa* -> prekursor *1-propenyl-L-cysteine sulfoxide* + **Alliinase** -> **LFS** (Imai et al., *Nature* 2002) -> ***syn*-propanethial-*S*-oxide** ($\text{C}_3\text{H}_6\text{OS}$, model ball-and-stick stereokimia *syn*/*Z*) -> aktivasi **TRPA1** pada saraf sensorik kornea -> **saraf trigeminal (CN V)** -> batang otak -> **saraf fasialis (CN VII)** -> **kelenjar lakrimal** -> air mata refleks pembilas.
2. **Standar Baru 45 FPS Deterministik:** Video 010 menjadi episode pertama SakuSains yang dibangun penuh pada **45 FPS native** (`2.475 frame` / `55.000s`, aman di bawah batas `57.0s` / `2.565 frame`). Kedipan Saku dikalibrasi menjadi 6 frame (`~133 ms`), dan seluruh animasi Three.js + Remotion murni berbasis `useCurrentFrame()`.
3. **4 Modul 3D Terintegrasi:** `OnionCell3D.tsx`, `BiochemReaction3D.tsx`, `EyeAnatomy3D.tsx`, dan `LacrimalReflex3D.tsx` dengan `visible` toggling dalam satu `<ThreeCanvas>` `540x960` 2x-upscaled untuk stabilitas headless `swangle`.
4. **Kepatuhan Global (`ALUR.md` & `antislop`):** `voice.txt` ditutup tagline wajib `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`, nol em-dash (`—`) pada copy/subtitle/HUD, nol komentar di `src/`, subtitle `bottom: 420px` maks 2 baris, dan Saku 100% sesuai `Saku.md` tanpa `flipX`.

## Tahap Menunggu Pemilik Proyek
- Upload manual file MP3 narasi ElevenLabs V4 dari `videos/video-010/voice.txt` ke `videos/video-010/assets/audio/source/narration-original.mp3` (dan `public/audio/narration.mp3`) untuk menjalankan segmentasi aktual, final mix `-16.0 LUFS`, render final 45 FPS, QA final, dan unggah Owens CDN.
