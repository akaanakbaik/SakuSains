---
title: "QA Report Preview Video 007"
date: 2026-12-06
tags:
  - sakusains
  - video-007
  - qa
status: preview-stills-passed
---

# Laporan Quality Assurance (Preview) — SakuSains Video 007

> [!note] Status Saat Ini
> Seluruh kode, aset berlisensi Pixabay & Freesound, `preview-mix.mp3` (7 lapisan audio), dan inspeksi visual 8 still lintas 7 adegan (Iterasi 1 -> Iterasi 2) telah **LOLOS**. Render preview penuh `output/preview-video-007.mp4` (`1080×1920`, `30 FPS`, `1575 frames`) + `short_qa.py` sedang berjalan. Video **belum** berstatus final sebelum `public/audio/narration.mp3` (ElevenLabs V4 manual) diunggah dan di-master ke `final-mix.mp3`.

## 1. Verifikasi Pra-Render & Kualitas Kode
- **TypeScript (`npm run typecheck`):** PASS (`0 errors`).
- **Kebersihan Kode (`antislop-code`):** PASS (`0` komentar di seluruh `src/` & `remotion.config.ts`).
- **Copywriting (`antislop` R-02):** PASS (`0` em-dash `—` pada `voice.txt`, `SUBTITLES`, `ScientificHUD`, dan `captionandtag.md`).
- **Keamanan Kredensial:** PASS (`0` API key/secret pada kode, log, dokumentasi, maupun Git).

## 2. Verifikasi Visual 8 Still (Iterasi 2 — Semua 7 Scene)
- **`still_45` (S1a Hook Makanan):** Ramen vertikal penuh + uap nyata + PiP memasak, subtitle 2 baris kontras tinggi dengan sorotan `hambar`.
- **`still_165` (S1b Hook Hidung Tersumbat):** Foto vertikal wanita flu/tisu, color grading sejuk-pudar, wajah bersih di atas subtitle.
- **`still_280` (S2 Pemandu Saku):** Saku 100% sesuai `Saku.md` (tanpa `flipX`, bahu membulat, 5 jari), sepatu lega di atas subtitle, latar studio bersih tanpa orb dekoratif.
- **`still_450` (S3 Lidah 3D):** Permukaan lidah organik halus + papila + 5 titik rasa tersebar merata (tanpa mitos peta lidah) + kredit `Sumber: NCBI Bookshelf / NIDCD NIH`.
- **`still_720` (S4 Jalur Retronasal 3D):** Potongan sagital mulut-nasofaring-hidung, 72 partikel aroma emas mengalir naik menuju epitel olfaktori horizontal di atap rongga hidung.
- **`still_1010` (S5 Otak 3D OFC):** Otak bergeometri halus + jalur sinyal lidah (coral) & hidung (emas) bertemu di OFC + label `Visualisasi konseptual` + `Sumber: Shepherd (Nature, 2006) & Small (2005)`.
- **`still_1290` (S6 Normal vs Tersumbat 3D):** Kedua sisi masuk 100% bingkai `9:16`; kiri aroma lolos, kanan diblokir lendir sage sementara sinyal lidah tetap menyala aktif.
- **`still_1510` (S7 Outro Saku):** Saku melambai ramah + lockup bersih **SakuSains / Kenali Dunia, Pahami Sains!**.
