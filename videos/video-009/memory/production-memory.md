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
status: final-published
---

# Production Memory: Video 009 (Kenapa Luka Bisa Sembuh Sendiri?)

## 1. Status Final, Audio Mastering & QA (SELESAI)
- **Narasi ElevenLabs V4:** `51.409s` dipertahankan utuh di `assets/audio/source/narration-original.mp3`, disalin ke `public/audio/narration.mp3`, disegmentasi ke `narration-segments.json` (`13` segmen frasa aktual), dan diaudit dengar langsung.
- **Final Mix:** `public/audio/final-mix.mp3` (`52.536s`, `48 kHz Stereo`, **`-16.1 LUFS`**, `LRA 2.4 LU`, **Peak `-1.7 dBFS`**) dengan 7 lapisan Freesound (`CC0` & `CC BY`) pada level terdengar jelas sesuai `ALUR.md` dan telah diaudit dengar langsung.
- **Final Render, QA & CDN:** `output/kenapa-luka-sembuh-009.mp4` (`21.4 MB`, `1080×1920`, `30 FPS`, `1575 frames`, `52.500s`, `H.264 High L4.0`, `CRF 16`, `yuv420p`, `BT.709`, `+faststart`, `AAC LC 48 kHz Stereo`), lolos penuh `short_qa.py` (`0` black, `0` white, `0` frozen `>= 12f`, `mean motion diff 1.27`), serta terunggah & terverifikasi di Owens CDN: **https://cdn.owens.my.id/WoQPfHUE.mp4**.

## 2. Keputusan Ilmiah & Kreatif Kunci
- **Akurasi Ilmiah Primer:** Merujuk StatPearls / NCBI Bookshelf & NEJM untuk 4 fase penyembuhan luka (Hemostasis, Inflamasi, Proliferasi, Remodeling), membedakan sumbat trombosit awal vs jaring fibrin, menampilkan neutrofil & makrofag, dan menegaskan keropeng adalah pelindung sementara bukan kulit baru.
- **Kepatuhan Penuh `ALUR.md`:** `voice.txt` (`118 kata`, 3 tag V4 selektif, nol em-dash) ditutup pertanyaan diskusi alami + kalimat penutup wajib terucap `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`.
- **Hybrid Real Media × 2D × 3D:** 2 real video + 1 real foto Pixabay terverifikasi visual, 4 modul 3D deterministik berkesinambungan (`SkinLayersBase`, `Hemostasis3D`, `Inflammation3D`, `Proliferation3D`), dan maskot 2D resmi Saku (`100% Saku.md`, tanpa `flipX`).
