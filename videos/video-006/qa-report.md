---
title: "QA Report Preview Video 006"
date: 2026-12-04
tags:
  - sakusains
  - video-006
  - qa
status: preview-qa-passed-awaiting-narration
---

# Laporan Quality Assurance Preview: SakuSains Video 006

> [!info] Status QA Saat Ini: PREVIEW VISUAL & AUDIO BED LOLOS PENUH
> Seluruh aspek visual, animasi 2D/3D, integrasi real footage (Wikimedia Commons & Pixabay), audio bed berlisensi Freesound (`public/audio/preview-bed.mp3`), akurasi ilmiah, lisensi aset, tata letak subtitle, dan spesifikasi ekspor telah diverifikasi pada `output/preview-video-006.mp4` (`31 MB`). **Video final belum dinyatakan selesai** karena menunggu unggahan narasi manual ElevenLabs V4 (`public/audio/narration.mp3`) dari pemilik proyek.

---

## 1. Hasil Verifikasi Teknis (`short_qa.py` & `ffprobe`)

- **TypeScript (`npm run typecheck`):** PASS (`0 errors`).
- **Kebersihan Kode (`antislop-code`):** PASS (`0` komentar di `src/` & `remotion.config.ts`).
- **Resolusi & Aspect Ratio:** `1080 x 1920` (9:16), `30 FPS`, `1560 frames` (`52.000s` video / `52.053s` audio, dalam target `50–55 detik`).
- **Codec & Color:** `H.264 / AVC High Profile Level 4.0`, `CRF 16`, `yuv420p`, `BT.709`, `+faststart`, `31 MB`.
- **Audio Preview Bed:** `AAC LC`, `48000 Hz`, `Stereo (2ch)`, `-18.9 LUFS` integrated, `LRA 6.0 LU`, **True Peak `-2.1 dBFS`**, `SILENCES: none`. (Target final bersama narasi: `-16.0 LUFS`, true peak `<= -1.0 dBTP`).
- **Deteksi Cacat Frame (`short_qa.py`):**
  - `black frames`: **0** (`[]`)
  - `unplanned white flashes`: **0** (`[]`)
  - `frozen spans >= 12f`: **0** (`[]`)
  - `mean motion diff`: **`1.19`** (gerak sinematik kontinu di seluruh 7 adegan).
  - `POPS`: `[1060, 1335]` — keduanya merupakan transisi terencana (`f1060`: perubahan status *SEBELUM -> SESUDAH* kontraksi arrector pili; `f1335`: perpindahan adegan footage rubah arktik ke model pembanding bulu 3D).

---

## 2. Perbaikan Visual yang Diterapkan Setelah Inspeksi Still Iterasi 1

1. **Eliminasi Z-Fighting Epidermis vs Dermis (`SkinAnatomy3D.tsx`):** Puncak `dermisFrontGeo` diturunkan dari `0.72` ke `0.64` sehingga batas antara epidermis dan dermis bersih tanpa artefak z-fighting pada renderer headless `swangle`.
2. **Framing 3D Penampang Kulit & Perbandingan Bulu (`cameraRig.ts`, `MammalFur3D.tsx`):** Kamera ditarik ke jarak aman (`z = 5.05–5.85` untuk penampang kulit dan `z = 7.25` untuk perbandingan bulu mamalia vs manusia) agar seluruh batang rambut, otot arrector pili, kubah piloereksi, dan kedua blok perbandingan tampil utuh.
3. **Keterbacaan Subtitle & Posisi Saku (`SubtitleOverlay.tsx`, `timeline.ts`, `ScientificHUD.tsx`):** Ukuran font subtitle disetel ke `36px` (`maxWidth: 912`) sehingga seluruh 13 cue tetap ketat `<= 2 baris` pada `bottom: 420px` (margin `84px`), dan posisi Saku dinaikkan ke `y = 965` agar kakinya bersih di atas rel subtitle.

---

## 3. Checklist Quality Gate

- [x] Konsistensi Saku 100% sesuai `Saku.md` (tanpa `flipX`, 5 jari, bahu kapsul membulat, kedipan 4f).
- [x] Akurasi ilmiah 100% sesuai 5 sumber primer/otoritatif (*NCBI Bookshelf NBK470464*, *Int. J. Psychophysiol. 2022*, *PLoS ONE 2024*, *NIH Research Matters*, *Cell 2020*).
- [x] Real media berlisensi valid: 3 foto makro goosebumps Wikimedia Commons (`CC BY-SA 3.0` / `CC BY 2.0`), 2 video & 1 foto Pixabay (`Pixabay Content License`), dan 4 audio Freesound API v2 (`CC0` & `CC BY 4.0`).
- [x] Nol API key atau secret di source code, dokumentasi, maupun Git.
- [x] `videos/video-006/voice.txt` sudah di-push dan terverifikasi (`HTTP 200`) di GitHub.
- [ ] Menunggu `public/audio/narration.mp3` (ElevenLabs V4 manual) untuk integrasi audio final, sinkronisasi akhir, mastering `-16 LUFS`, render `output/kenapa-bisa-merinding-006.mp4`, dan QA final.
