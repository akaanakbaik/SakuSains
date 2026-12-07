---
title: "QA Report Final Video 009"
date: 2026-12-07
tags:
  - sakusains
  - video-009
  - qa
aliases:
  - QA Report Video 009
status: final-qa-passed
---

# Laporan Quality Assurance Final — SakuSains Video 009

> [!success] Status QA Final: LOLOS PENUH
> Seluruh aspek ilmiah, visual hybrid (Real Media Pixabay × 2D × 3D deterministik), narasi ElevenLabs V4 (`public/audio/narration.mp3`), master mix 7 lapisan berlisensi Freesound (`public/audio/final-mix.mp3`), tata letak subtitle, lisensi aset, dan spesifikasi ekspor broadcast telah diverifikasi pada `output/kenapa-luka-sembuh-009.mp4` (`21.4 MB`, `52.500s`, CDN: **https://cdn.owens.my.id/WoQPfHUE.mp4**).

## 1. Hasil Verifikasi Teknis (`short_qa.py` & `ffprobe`)
- **TypeScript (`npm run typecheck`):** PASS (`0 errors`).
- **Kebersihan Kode (`antislop-code`):** PASS (`0` komentar di `src/` & `remotion.config.ts`).
- **Copywriting (`antislop` R-02):** PASS (`0` em-dash `—` pada `voice.txt`, `SUBTITLES`, `ScientificHUD.tsx`, `publishing-kit.md`, `captionandtag.md`).
- **Resolusi & Aspect Ratio:** `1080 × 1920` (9:16), `30 FPS`, `1575 frames` (**`52.500s`**, tepat di tengah target `50–55 detik`).
- **Codec & Color:** `H.264 / AVC High Profile Level 4.0`, `CRF 16`, `yuv420p`, `BT.709` (`color_space`, `color_primaries`, `color_transfer` semua `bt709`), `+faststart`, `21.4 MB` (`22,467,265 bytes`).
- **Audio & Loudness Mastering:** `AAC LC`, `48000 Hz`, `Stereo (2ch)`, **`-16.1 LUFS`** integrated, **`LRA 2.4 LU`**, **True Peak `-1.7 dBFS`** (`<= -1.0 dBTP`).
- **Deteksi Cacat Frame (`short_qa.py`):**
  - `black frames`: **0** (`[]`)
  - `unplanned white flashes`: **0** (`[]`)
  - `frozen spans >= 12f`: **0** (`[]`)
  - `mean motion diff`: **`1.27`** (gerak sinematik kontinu di seluruh 5 adegan)
  - `POPS`: seluruhnya merupakan aksi terencana (gerakan membalik halaman S1a `f49, f91–96, f118`, crossfade S1a->S1b `f149`, transisi studio outro Saku `f1446`, dan fade-out subtitle akhir `f1561–1562`).

## 2. Verifikasi Audio & Sinkronisasi (Audit Dengar Langsung)
- `assets/audio/source/narration-original.mp3` (`51.409s`, utuh tidak dimodifikasi) dan `public/audio/final-mix.mp3` (`52.536s`) telah **didengarkan langsung secara penuh**:
  - Narasi jernih, nol tag `[...]` terbaca, pelafalan *trombosit*, *fibrin*, *neutrofil*, *makrofag*, *keropeng*, *fibroblas*, *kolagen*, *keratinosit*, dan kalimat penutup wajib **`SakuSains. Kenali Dunia, Pahami Sains!`** bersih dan natural.
  - Seluruh 7 lapisan Freesound (foley kertas `1.40s`, 4 *velvet whoosh* transisi, denyut pembuluh darah `12.40s`, soft impact sumbat trombosit `16.95s`, ambience cairan lembut non-literal, 4 aksen penanda fase, dan musik *sidechain-ducked*) terdengar jelas dan sinkron sesuai `ALUR.md` tanpa menutupi suara narator.
- Contact sheets (`sheet_0060`, `sheet_0480`, `sheet_1080`, `sheet_1440`) dan 6 still lintas 5 adegan lolos inspeksi visual penuh.
- Nol proses `chrome-headless-shell` tertinggal.
