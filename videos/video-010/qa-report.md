---
title: "QA Report Preview Video 010 (45 FPS)"
date: 2026-12-07
tags:
  - sakusains
  - video-010
  - qa
aliases:
  - QA Report Video 010
status: preview-qa-passed
---

# Laporan Quality Assurance (Preview 45 FPS) — SakuSains Video 010

> [!success] Status QA Preview: LOLOS PENUH (Siap Integrasi MP3 Narasi ElevenLabs V4)
> Seluruh aspek ilmiah, 4 modul 3D deterministik pada **45 FPS native**, integrasi real footage Pixabay, 8 lapisan audio berlisensi Freesound (`public/audio/preview-bed.mp3`), subtitle lower-middle (`bottom: 420px`), kepatuhan anti-slop, serta spesifikasi ekspor broadcast telah diverifikasi pada `output/preview-video-010.mp4` (`29.0 MB`, `55.061s`, `45/1 FPS`).
>
> **Catatan Tahap Final:** Video ini adalah **render preview pra-narasi** (belum menyertakan MP3 narasi ElevenLabs V4). Video final 45 FPS + master audio `-16.0 LUFS` akan dirender setelah pemilik proyek mengunggah file MP3 ElevenLabs V4 dari `voice.txt`.

## 1. Hasil Verifikasi Teknis (`ffprobe` & `short_qa.py`)
- **TypeScript (`npm run typecheck`):** PASS (`0 errors`).
- **Kebersihan Kode (`antislop-code`):** PASS (`0` komentar di `src/` & `remotion.config.ts`).
- **Copywriting (`antislop` R-02):** PASS (`0` em-dash `—` pada `voice.txt`, `SUBTITLES`, `ScientificHUD.tsx`, `publishing-kit.md`, `captionandtag.md`).
- **Resolusi & Aspect Ratio:** `1080 x 1920` (9:16).
- **Frame Rate & Durasi:** **`45/1 FPS`** native, **`2.475 frames`**, **`55.061s`** (aman di bawah batas maksimal `57.0 detik` / `2.565 frame`).
- **Codec & Color Space:** `H.264 High Profile Level 4.0`, `CRF 16`, `yuv420p`, `BT.709` (`color_space=bt709`, `color_primaries=bt709`, `color_transfer=bt709`), `+faststart`, `30,460,123 bytes` (`29.0 MB`).
- **Audio Preview Bed:** `AAC LC`, `48000 Hz`, `Stereo (2ch)`, Integrated **`-19.3 LUFS`** (headroom aman untuk narasi final), `LRA 5.7 LU`, True Peak **`-1.5 dBFS`** (`<= -1.0 dBTP`), `SILENCES: none`.
- **Deteksi Cacat Frame (`short_qa.py`):**
  - `black frames`: **0** (`[]`)
  - `unplanned white flashes`: **0** (`[]`)
  - `frozen spans >= 12f`: **0** (`[]`)
  - `mean motion diff`: **`1.60`** (gerakan kamera & animasi 45 FPS kontinu di seluruh 8 shot)
  - `POPS`: `[169, 171, 232, 308, 2101]` seluruhnya transisi antar adegan terencana (`S1A->S1B`, `S1B->S2`, `S5->S6A`) dan kedipan alami mata di footage `px_41073_eye_blink.mp4`.
- **Proses Headless Chrome Tersisa:** **`0`** (`chrome-headless-shell` bersih).

## 2. Inspeksi Visual Still Lintas 6 Adegan (3 Putaran Polish)
- **Putaran 1 -> 2 (`v2`):** Memperbaiki sudut bilah pisau di `OnionCell3D.tsx`, memperluas framing kamera `cameraRig.ts` agar molekul *syn*-propanethial-*S*-oxide dan kedua enzim (Alliinase + LFS) tampil penuh di atas subtitle, serta memperbaiki orientasi kubah kornea transparan & cincin limbus konjungtiva agar iris cokelat radial dan pupil terlihat jelas di balik kornea.
- **Putaran 2 -> 3 (`v3`):** Memperbaiki posisi kedalaman iris (`z = 1.49`) dan pupil (`z = 1.52`) di `EyeAnatomy3D.tsx` & `LacrimalReflex3D.tsx` sehingga tidak ada poke-through sklera di sekitar pupil (`qa/still_v3_f1935.png` lolos 100%).
- **Maskot Saku (`qa/still_f2385.png`):** 100% sesuai `Saku.md` tanpa `flipX`, 5 jari jelas, bahu membulat, subtitle `SakuSains. Kenali Dunia, Pahami Sains!` duduk rapi di bawah sepatu tanpa tumpang tindih.

## 3. Verifikasi Akurasi Ilmiah
- Mekanisme *Allium cepa* -> `Alliinase` -> `LFS` -> ***syn*-propanethial-*S*-oxide** ($\text{C}_3\text{H}_6\text{OS}$, stereokimia *syn*/*Z*) -> aktivasi reseptor **TRPA1** pada saraf sensorik kornea -> **saraf trigeminal (CN V)** -> batang otak -> **saraf fasialis (CN VII)** -> **kelenjar lakrimal** -> air mata refleks pembilas terverifikasi akurat tanpa mitos asam sulfat atau gas berwarna palsu.
