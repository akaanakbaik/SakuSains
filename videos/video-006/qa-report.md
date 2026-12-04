---
title: "QA Report Final Video 006"
date: 2026-12-04
tags:
  - sakusains
  - video-006
  - qa
status: final-qa-passed
---

# Laporan Quality Assurance Final: SakuSains Video 006

> [!success] Status QA Final: LOLOS PENUH
> Seluruh aspek visual, animasi 2D/3D, integrasi real footage (Wikimedia Commons & Pixabay), narasi ElevenLabs V4 (`public/audio/narration.mp3`), master mix berlisensi Freesound (`public/audio/final-mix.mp3`), akurasi ilmiah, lisensi aset, tata letak subtitle, dan spesifikasi ekspor telah diverifikasi pada `output/kenapa-bisa-merinding-006.mp4` (`32.5 MB`, CDN: **https://cdn.owens.my.id/2GZ7THuY.mp4**).

---

## 1. Hasil Verifikasi Teknis (`short_qa.py` & `ffprobe`)

- **TypeScript (`npm run typecheck`):** PASS (`0 errors`).
- **Kebersihan Kode (`antislop-code`):** PASS (`0` komentar di `src/` & `remotion.config.ts`).
- **Resolusi & Aspect Ratio:** `1080 x 1920` (9:16), `30 FPS`, `1620 frames` (`54.000s` video / `54.058s` audio, dalam target `50–55 detik`).
- **Codec & Color:** `H.264 / AVC High Profile Level 4.0`, `CRF 16`, `yuv420p`, `BT.709`, `+faststart`, `32.5 MB`.
- **Audio & Loudness Mastering:** `AAC LC`, `48000 Hz`, `Stereo (2ch)`, **`-16.5 LUFS`** integrated, `LRA 3.2 LU`, **True Peak `-1.6 dBFS`** (aman di bawah batas `-1.0 dBTP`).
- **Deteksi Cacat Frame (`short_qa.py`):**
  - `black frames`: **0** (`[]`)
  - `unplanned white flashes`: **0** (`[]`)
  - `frozen spans >= 12f`: **0** (`[]`)
  - `mean motion diff`: **`1.19`** (gerak sinematik kontinu di seluruh 7 adegan).
  - `POPS`: `[972, 1290]` — keduanya merupakan transisi terencana (`f972`: perubahan status *SEBELUM -> SESUDAH* kontraksi arrector pili; `f1290`: perpindahan footage rubah arktik ke model pembanding bulu 3D).

---

## 2. Verifikasi Audio & Sinkronisasi

- File asli ElevenLabs V4 (`ElevenLabs_2026-12-04T13_19_20_Afri - Young Social Media Creator_pvc_s50_sim75_v4.mp3`, `53.394s`) disingkat ke `public/audio/narration.mp3` dan diperiksa langsung secara audio: nol tag `[...]` yang terbaca, pelafalan *arrector pili*, *folikel rambut*, dan *sistem saraf simpatik* jernih dan natural.
- Di-master ke `public/audio/final-mix.mp3` (`highpass=80`, EQ kehadiran vokal, kompresi `2.4:1`, 4 aset berlisensi Freesound dengan *sidechain ducking*, dinormalisasi ke `-16.4 LUFS` / `-1.7 dBFS`).
- Seluruh 7 shot (`shots.json`), 13 cue subtitle (`SUBTITLES`), match-cut musik ke kulit, pulsa simpatik konseptual, kontraksi *arrector pili*, dan animasi bulu 3D disinkronkan presisi ke batas jeda bicara aktual (`silencedetect`).

---

## 3. Checklist Quality Gate Final

- [x] Konsistensi Saku 100% sesuai `Saku.md` (tanpa `flipX`, 5 jari, bahu kapsul membulat, kedipan 4f).
- [x] Akurasi ilmiah 100% sesuai 5 sumber primer/otoritatif (*NCBI Bookshelf NBK470464*, *Int. J. Psychophysiol. 2022*, *PLoS ONE 2024*, *NIH Research Matters*, *Cell 2020*).
- [x] Real media & audio berlisensi valid (Wikimedia Commons, Pixabay, Freesound CC0/CC BY).
- [x] Subtitle aman di *lower-middle* (`bottom: 420px`, margin `84px`, maks 2 baris, kontras tinggi).
- [x] Nol API key atau secret di source code, dokumentasi, maupun Git.
- [x] Diunggah dan terverifikasi di Owens CDN (**https://cdn.owens.my.id/2GZ7THuY.mp4**) dan terdaftar di `README.md` root.
