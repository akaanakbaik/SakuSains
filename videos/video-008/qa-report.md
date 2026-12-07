---
title: "QA Report Final Video 008"
date: 2026-12-07
tags:
  - sakusains
  - video-008
  - qa
status: final-qa-passed
---

# Laporan Quality Assurance Final — SakuSains Video 008

> [!success] Status QA Final: LOLOS PENUH
> Seluruh aspek visual, animasi 2D/3D, integrasi real footage (Pixabay), narasi ElevenLabs V4 (`public/audio/narration.mp3`), master mix 7 lapisan berlisensi Freesound (`public/audio/final-mix.mp3`), akurasi ilmiah, lisensi aset, tata letak subtitle, dan spesifikasi ekspor telah diverifikasi pada `output/kenapa-kita-bersin-008.mp4` (`19.2 MB`, CDN: **https://cdn.owens.my.id/KknGh7UV.mp4**).

## 1. Hasil Verifikasi Teknis (`short_qa.py` & `ffprobe`)
- **TypeScript (`npm run typecheck`):** PASS (`0 errors`).
- **Kebersihan Kode (`antislop-code`):** PASS (`0` komentar di `src/` & `remotion.config.ts`).
- **Copywriting (`antislop` R-02):** PASS (`0` em-dash `—` pada `voice.txt`, `SUBTITLES`, `ScientificHUD`, `publishing-kit.md`, `captionandtag.md`).
- **Resolusi & Aspect Ratio:** `1080 × 1920` (9:16), `30 FPS`, `1530 frames` (**`51.000s`**, tepat dalam target `50–55 detik`).
- **Codec & Color:** `H.264 / AVC High Profile Level 4.0`, `CRF 16`, `yuv420p`, `BT.709` (`color_space`, `color_primaries`, `color_transfer` semua `bt709`), `+faststart`, `19.2 MB` (`20,115,470 bytes`).
- **Audio & Loudness Mastering:** `AAC LC`, `48000 Hz`, `Stereo (2ch)`, **`-16.0 LUFS`** integrated, **`LRA 4.1 LU`**, **True Peak `-1.3 dBFS`** (`<= -1.0 dBTP`).
- **Deteksi Cacat Frame (`short_qa.py`):**
  - `black frames`: **0** (`[]`)
  - `unplanned white flashes`: **0** (`[]`)
  - `frozen spans >= 12f`: **0** (`[]`)
  - `mean motion diff`: **`0.96`**
  - `POPS`: seluruhnya merupakan transisi & aksi terencana (`f261–264` crossfade S1->S2, `f883` penutupan glotis fase 2, `f990` ekspulsi bersin + micro-kick, `f1283–1295` & `f1389–1392` pergantian kartu & pose Saku di S6).

## 2. Verifikasi Audio & Sinkronisasi (Dengar Langsung)
- `public/audio/narration.mp3` (`49.476s`) dan `public/audio/final-mix.mp3` (`51.000s`) telah **didengarkan langsung**:
  - Narasi jernih, nol tag `[...]` terbaca, pelafalan *mukosa*, *saraf trigeminal*, *diafragma*, *refleks*, pertanyaan *"cahaya terang?"*, dan penutup wajib **`SakuSains. Kenali Dunia, Pahami Sains!`** bersih dan natural.
  - Seluruh 7 lapisan Freesound (bersin manusia nyata `4.35s` & `33.4s`, tarikan napas dalam `25.4s`, 3 *velvet whoosh*, aliran udara `13.2s`, 3 aksen aktivasi lembut, impact kompresi glotis `31.8s`, musik *sidechain-ducked*) terdengar jelas dan sinkron sesuai `ALUR.md`.
- Contact sheet (`sheet_0000`, `sheet_0420`, `sheet_0960`) dan 8 still lintas 6 adegan lolos inspeksi visual.
- Terdaftar di `README.md` root dan diunggah ke Owens CDN: **https://cdn.owens.my.id/KknGh7UV.mp4**.
