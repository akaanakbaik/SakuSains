---
title: "Production Memory Video 009"
date: 2026-12-07
tags:
  - sakusains
  - video-009
  - memory
  - production
aliases:
  - Production Memory 009
status: preview-ready-awaiting-narration
---

# Production Memory: Video 009 (Kenapa Luka Bisa Sembuh Sendiri?)

## 1. Status Produksi Saat Ini (Tahap Pra-Narasi Selesai Penuh)
- **Riset Ilmiah & Visual:** Selesai penuh berbasis StatPearls / NCBI Bookshelf & NEJM (4 fase: Hemostasis, Inflamasi, Proliferasi, Remodeling; pembedaan jelas sumbat trombosit vs jaring fibrin; neutrofil & makrofag; keropeng sebagai pelindung sementara bukan kulit baru).
- **Script & Voiceover:** `voice.txt` (`118 kata`, 3 tag ElevenLabs V4 selektif, nol em-dash, diakhiri kalimat wajib `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`) siap disalin ke ElevenLabs V4 Web UI.
- **Hybrid Real Media x 2D x 3D:** 2 real video + 1 real foto Pixabay terverifikasi visual (nol footage AI), 7 lapisan audio berlisensi Freesound (`CC0` & `CC BY`) terakit dalam `public/audio/preview-mix.mp3`, 3 modul anatomi 3D deterministik berkesinambungan (`SkinLayersBase`, `Hemostasis3D`, `Inflammation3D`, `Proliferation3D`), dan maskot 2D resmi Saku (`100% Saku.md`, tanpa `flipX`).
- **Status Menunggu:** Menunggu unggahan file MP3 narasi ElevenLabs V4 dari pemilik proyek ke `assets/audio/source/narration-original.mp3` & `public/audio/narration.mp3` sebelum menjalankan sinkronisasi timing final, mixing final (`final-mix.mp3`), render final `output/kenapa-luka-sembuh-009.mp4`, dan unggah CDN.

## 2. Langkah Final Setelah `narration.mp3` Tersedia
1. Simpan MP3 asli ke `assets/audio/source/narration-original.mp3` (jangan ubah sumber asli).
2. Jalankan `ffprobe`, `silencedetect`, audit dengar langsung, dan hasilkan `narration-clean.wav`, `narration-segments.json`, `narration-edited.wav`.
3. Kalibrasi `SCENES`, `SUBTITLES`, `shots.json`, serta timestamp SFX ke jeda bicara aktual.
4. Master `public/audio/final-mix.mp3` (`-16.0 LUFS`, `Peak <= -1.0 dBTP`, SFX aksi `-8` s.d. `-12 dB`) dan arahkan `<Audio>` di `SakuSainsVideo009.tsx` ke `audio/final-mix.mp3`.
5. Render final `output/kenapa-luka-sembuh-009.mp4`, jalankan `short_qa.py` + `ffprobe` + inspeksi visual, lalu perbarui `README.md` root.
