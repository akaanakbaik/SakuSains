---
title: "QA Report Final Video 005"
date: 2026-12-03
tags:
  - sakusains
  - video-005
  - qa
status: final-qa-passed
---

# Laporan Quality Assurance Final: SakuSains Video 005

> [!success] Status QA Final: LOLOS PENUH
> Seluruh aspek visual, animasi, sinkronisasi audio narasi ElevenLabs V4, loudness mastering, akurasi ilmiah, lisensi aset, tata letak subtitle, dan spesifikasi ekspor telah diverifikasi pada `output/kenapa-ikut-menguap-005.mp4` (CDN: **https://cdn.owens.my.id/NYgQ1q3D.mp4**).

---

## 1. Hasil Verifikasi Teknis (`short_qa.py` & `ffprobe`)

- **TypeScript (`npm run typecheck`):** PASS (`0 errors`).
- **Resolusi & Aspect Ratio:** `1080 x 1920` (9:16), `30 FPS`, `1620 frames` (`54.058s`, dalam target `50–55 detik`).
- **Codec & Color:** `H.264 / AVC High Profile Level 4.0`, `CRF 16`, `yuv420p`, `BT.709`, `34.4 MB` (`5.10 Mbps`).
- **Audio & Loudness Mastering:** `AAC LC`, `48000 Hz`, `Stereo (2ch)`, **`-16.4 LUFS`** integrated, `LRA 1.6 LU`, **True Peak `-1.7 dBFS`** (aman di bawah batas `-1.0 dBTP`), **`SILENCES: none`**.
- **Deteksi Cacat Frame (`short_qa.py`):**
  - `black frames`: **0** (`[]`)
  - `unplanned white flashes`: **0** (`[]`)
  - `frozen spans >= 12f`: **0** (`[]`)
  - `mean motion diff`: `1.11` (seluruh adegan hidup dan bergerak terarah).

---

## 2. Verifikasi Audio & Sinkronisasi

- File asli ElevenLabs V4 telah diganti namanya secara ringkas menjadi `public/audio/narration.mp3` (`58.12s` mentah, diperiksa langsung melalui pemutaran penuh — tidak ada tag `[...]` yang terbaca, artikulasi jelas dan ekspresif).
- Dioptimalkan ke `public/audio/final-mix.mp3` (`atempo=1.08`, `highpass=80`, EQ kehadiran vokal, kompresi 2.4:1, soundbed dokumenter lembut + transisi SFX dengan *sidechain ducking*, dinormalisasi ke `-16.4 LUFS`, `54.000s`).
- Seluruh 6 shot (`shots.json`), 15 cue subtitle (`SUBTITLES`), gestur menguap Raka & Saku, kemunculan 3 simpul otak 3D, dan kartu fakta empati disinkronkan presisi ke batas jeda bicara aktual.

---

## 3. Checklist Quality Gate Final

- [x] Konsistensi Saku 100% sesuai `Saku.md` (`flipX={false}`).
- [x] Animasi menguap bertahap natural, ruangan 3D beralas lantai & jendela sore menyala hangat, orbit otak 3D terbingkai penuh.
- [x] 6 foto manusia asli berlisensi valid (`CC BY 2.0` / `CC BY-SA 4.0`, Wikimedia Commons).
- [x] Akurasi ilmiah 100% sesuai bukti riset tanpa klaim menyesatkan.
- [x] Subtitle aman di *lower-middle* (`bottom: 420px`, margin `84px`, maks 2 baris, kontras tinggi).
- [x] Seluruh hashtag di `captionandtag.md` menggunakan huruf kecil semua.
- [x] Diunggah dan terverifikasi di Owens CDN (`https://cdn.owens.my.id/NYgQ1q3D.mp4`).
