---
title: "QA Report Final Video 007"
date: 2026-12-06
tags:
  - sakusains
  - video-007
  - qa
status: final-qa-passed
---

# Laporan Quality Assurance Final — SakuSains Video 007

> [!success] Status QA Final: LOLOS PENUH
> Seluruh aspek visual, animasi 2D/3D, integrasi real footage (Pixabay), narasi ElevenLabs V4 (`public/audio/narration.mp3`), master mix 7 lapisan berlisensi Freesound (`public/audio/final-mix.mp3`), akurasi ilmiah, lisensi aset, tata letak subtitle, dan spesifikasi ekspor telah diverifikasi pada `output/kenapa-makanan-hambar-007.mp4` (`20.8 MB`, CDN: **https://cdn.owens.my.id/b194a56q.mp4**).

## 1. Hasil Verifikasi Teknis (`short_qa.py` & `ffprobe`)
- **TypeScript (`npm run typecheck`):** PASS (`0 errors`).
- **Kebersihan Kode (`antislop-code`):** PASS (`0` komentar di seluruh `src/` & `remotion.config.ts`).
- **Copywriting (`antislop` R-02):** PASS (`0` em-dash `—` pada `voice.txt`, `SUBTITLES`, `ScientificHUD`, dan `captionandtag.md`).
- **Resolusi & Aspect Ratio:** `1080 × 1920` (9:16), `30 FPS`, `1560 frames` (`52.000s`, tepat di tengah target `50–55 detik`).
- **Codec & Color:** `H.264 / AVC High Profile Level 4.0`, `CRF 16`, `yuv420p`, `BT.709` (`color_space`, `color_primaries`, `color_transfer` semua `bt709`), `+faststart`, `20.8 MB` (`21,766,136 bytes`).
- **Audio & Loudness Mastering:** `AAC LC`, `48000 Hz`, `Stereo (2ch)`, **`-16.1 LUFS`** integrated, **`LRA 3.4 LU`**, **True Peak `-1.4 dBFS`** (aman di bawah batas `-1.0 dBTP`), `SILENCES: none`.
- **Deteksi Cacat Frame (`short_qa.py`):**
  - `black frames`: **0** (`[]`)
  - `unplanned white flashes`: **0** (`[]`)
  - `frozen spans >= 12f`: **0** (`[]`)
  - `mean motion diff`: **`1.08`** (gerak sinematik kontinu di seluruh 7 adegan)
  - `POPS`: `[140..145]` (crossfade terencana S1a makanan -> S1b flu), `[258..262]` (crossfade terencana S1b -> S2 Saku), `[1551..1552]` (fade-out subtitle akhir) — nol pop tak terduga.

## 2. Verifikasi Audio & Sinkronisasi (Dengar Langsung)
- File asli ElevenLabs V4 (`51.148s`) diringkas ke `public/audio/narration.mp3` dan **didengarkan langsung** bersama `public/audio/final-mix.mp3`:
  - Narasi jernih, nol tag `[...]` terbaca, pelafalan *umami*, *retronasal*, *reseptor penciuman*, dan kalimat penutup wajib **`SakuSains. Kenali Dunia, Pahami Sains!`** bersih dan natural.
  - Seluruh 7 lapisan Freesound (gigitan `1.6s`, tarikan napas tersumbat `4.65s` & `36.3s`, 3 transisi *velvet whoosh*, aliran udara retronasal `21.8s`, 4 aksen aktivasi lembut, benturan teredam blokade lendir `39.4s`, dan musik *sidechain-ducked*) **terdengar jelas dan sinkron** sesuai standar `ALUR.md` tanpa menutupi narasi.
- Seluruh 7 shot (`shots.json`) dan 13 cue `SUBTITLES` dikalibrasi presisi ke jeda bicara aktual (`silencedetect`).

## 3. Checklist Quality Gate Final
- [x] Konsistensi Saku 100% sesuai `Saku.md` (tanpa `flipX`, 5 jari, bahu membulat, kedipan 4f).
- [x] Akurasi ilmiah 100% sesuai NIDCD/NIH, NCBI Bookshelf, Shepherd (*Nature*, 2006), dan Small & Prescott (2005).
- [x] Real media & audio berlisensi valid (Pixabay Content License & Freesound CC0/CC BY, nol footage AI).
- [x] Subtitle aman di *lower-middle* (`bottom: 420px`, margin `84px`, maks 2 baris, kontras tinggi).
- [x] Contact sheet (`sheet_0000`, `sheet_0660`, `sheet_1260`) dan 8 still lintas 7 scene diinspeksi visual.
- [x] Nol API key atau secret di source code, dokumentasi, maupun Git.
- [x] Diunggah & terverifikasi di Owens CDN (**https://cdn.owens.my.id/b194a56q.mp4**) dan terdaftar di `README.md` root.
