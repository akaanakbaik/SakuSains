---
title: "QA Report Final Video 010 (45 FPS)"
date: 2026-12-07
tags:
  - sakusains
  - video-010
  - qa
aliases:
  - QA Report Video 010
status: final-qa-passed
---

# Laporan Quality Assurance Final — SakuSains Video 010 (45 FPS)

> [!success] Status QA Final: LOLOS PENUH
> Seluruh aspek ilmiah, 4 modul 3D deterministik pada **45 FPS native**, integrasi real footage Pixabay, narasi ElevenLabs V4 (`public/audio/narration.mp3`), master mix 9 lapisan berlisensi Freesound (`public/audio/final-mix.mp3`), tata letak subtitle lower-middle (`bottom: 420px`), kepatuhan anti-slop, serta spesifikasi ekspor broadcast telah diverifikasi pada `output/kenapa-mata-berair-bawang-010.mp4` (`27.6 MB`, `52.053s`, `45/1 FPS`, Owens CDN: **https://cdn.owens.my.id/qScgvCCa.mp4**).

## 1. Hasil Verifikasi Teknis (`ffprobe` & `short_qa.py`)
- **TypeScript (`npm run typecheck`):** PASS (`0 errors`).
- **Kebersihan Kode (`antislop-code`):** PASS (`0` komentar di `src/` & `remotion.config.ts`).
- **Copywriting (`antislop` R-02):** PASS (`0` em-dash `—` pada `voice.txt`, `SUBTITLES`, `ScientificHUD.tsx`, `publishing-kit.md`, `captionandtag.md`).
- **Resolusi & Aspect Ratio:** `1080 x 1920` (9:16).
- **Frame Rate & Durasi:** **`45/1 FPS`** native, **`2.340 frames`**, **`52.053s`** (tepat di tengah target `50-55 detik` dan aman di bawah batas maksimal `57.0 detik` / `2.565 frame`).
- **Codec & Color Space:** `H.264 / AVC High Profile Level 4.0`, `CRF 16`, `yuv420p`, `BT.709` (`color_space=bt709`, `color_primaries=bt709`, `color_transfer=bt709`), `+faststart`, `28,971,167 bytes` (`27.6 MB`).
- **Audio & Loudness Mastering:** `AAC LC`, `48000 Hz`, `Stereo (2ch)`, Integrated **`-16.2 LUFS`** (`-16.0 ± 0.5 LU`), **`LRA 2.2 LU`**, True Peak **`-1.7 dBFS`** (`<= -1.0 dBTP`), **`SILENCES: none`**.
- **Deteksi Cacat Frame (`short_qa.py`):**
  - `black frames`: **0** (`[]`)
  - `unplanned white flashes`: **0** (`[]`)
  - `frozen spans >= 12f`: **0** (`[]`)
  - `mean motion diff`: **`1.65`** (gerakan kamera & animasi 45 FPS kontinu di seluruh 8 shot)
  - `POPS`: seluruhnya merupakan transisi antar adegan terencana (`S1A->S1B`, `S1B->S2`, `S5->S6A`, fade-out subtitle akhir `f2324`) dan kedipan mata alami pada footage `px_41073_eye_blink.mp4`.
- **Proses Headless Chrome Tersisa:** **`0`** (`chrome-headless-shell` bersih).

## 2. Verifikasi Audio & Sinkronisasi Narasi ElevenLabs V4
- File original `assets/audio/source/narration-original.mp3` (`48.849s`, `44100 Hz Mono`) dipertahankan utuh tanpa modifikasi.
- Pemrosesan bersih `assets/audio/processed/narration-clean.wav` -> segmentasi berbasis deteksi jeda aktual (`ffmpeg silencedetect`) -> `narration-segments.json` (9 segmen kalimat) & `assets/audio/processed/narration-edited.wav` (`52.000s`) dengan jeda SFX natural tanpa memotong fonem maupun napas alami.
- Seluruh 9 lapisan (narasi dominan di tengah, musik dokumenter *sidechain-ducked*, roomtone dapur, foley pisau memotong bawang, 3x velvet whoosh, ambience mikroskopis non-literal, 2x aksen molekuler non-literal, 2x aksen saraf non-literal, 3x foley tetesan air mata refleks) ter-master seimbang di `public/audio/final-mix.mp3`.

## 3. Inspeksi Visual Still Lintas 6 Adegan (3 Putaran Polish)
- **Putaran 1 -> 2 (`v2`):** Perbaikan sudut bilah pisau 3D di `OnionCell3D.tsx`, framing `cameraRig.ts` agar molekul *syn*-propanethial-*S*-oxide dan kedua enzim (Alliinase + LFS) tampil penuh, serta perbaikan orientasi kubah kornea transparan & limbus konjungtiva agar iris cokelat radial & pupil terlihat jelas.
- **Putaran 2 -> 3 (`v3`):** Perbaikan kedalaman iris (`z = 1.49`) & pupil (`z = 1.52`) di `EyeAnatomy3D.tsx` & `LacrimalReflex3D.tsx` sehingga nol poke-through sklera (`qa/still_v3_f1935.png` lolos penuh).
- **Maskot Saku (`qa/still_f2385.png`):** 100% sesuai `Saku.md` tanpa `flipX`, 5 jari jelas, bahu membulat, subtitle `SakuSains. Kenali Dunia, Pahami Sains!` duduk rapi di bawah sepatu tanpa tumpang tindih.
