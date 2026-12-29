---
title: "Final QA Report (15-Point Audit): SakuSains Video 013"
date: 2026-12-29
tags:
  - sakusains
  - video-013
  - qa-report
status: final-qa-passed
---

# Laporan QA Final: SakuSains Video 013 (*The Invisible Force*)

> **Status Akhir:** **PASS & UPLOADED TO OWSCDN**
> **URL Video Final (OwsCDN):** [https://cdn.owens.my.id/NOYLzZle.mp4](https://cdn.owens.my.id/NOYLzZle.mp4) (`HTTP/2 200`, `content-type: video/mp4`, `content-length: 33806574`, `expire=never`).

## 1. Verifikasi Teknis (`ffprobe`)
- **File Lokal:** `output/kenapa-magnet-menarik-besi-013.mp4` (`33,806,574 bytes`)
- **Video Stream:** `H.264 / AVC`, Profile `High`, Level `4.0` (`40`), **`1080×1920`**, **`yuv420p`**, **`BT.709`** (`color_space`, `color_transfer`, `color_primaries`), **`45/1 FPS`**, **`2.700 frame`**, **`60.000000s`**.
- **Audio Stream:** `AAC LC`, **`48000 Hz`**, Stereo (`2ch`), **`60.000000s`**, `2.814` frames.

## 2. Verifikasi Otomatis (`short_qa.py`) & Muxed Loudness
- **Black frames:** `[]` (**0**)
- **Unplanned white flashes:** `[]` (**0**)
- **Frozen spans (`>= 12f`):** `[]` (**0**)
- **Motion mean diff:** `0.58`
- **POPS (diff spikes):** `[1342, 2380, 2381]` (pergantian subtitle terencana di S5 dan S8)
- **Silences (`-45 dB`, `>= 0.35s`):** `none`
- **Muxed Loudness (`ebur128`):** **`I = -16.4 LUFS`**, **`LRA = 2.7 LU`**, **True Peak = `-1.8 dBFS`**

## 3. Inspeksi Visual Langsung
- **Pra-Render Stills:** 10 still awal + 5 still revisi `v2` (`120`, `610`, `1380`, `1875`, `2080`) diinspeksi; framing kamera `9:16` disempurnakan agar partikel medan, seluruh 9 domain S5, kontak paku-magnet S6, serta perbandingan Fe/Cu/Al S7 terbaca penuh tanpa terpotong.
- **Contact Sheets MP4 Final:** 6 contact sheet (`sheet_0060.jpg`, `sheet_0360.jpg`, `sheet_0600.jpg`, `sheet_1260.jpg`, `sheet_1860.jpg`, `sheet_2520.jpg`) diinspeksi visual; transisi antar-shot halus, subtitle lower-middle (`bottom: 420px`, maks 2 baris) tajam dan konsisten, Saku 100% sesuai `Saku.md` tanpa `flipX`.

## 4. Audit 15 Poin
1. Akurasi ilmiah & sumber primer (OpenStax, Feynman, HyperPhysics, MagLab): **PASS**
2. Pemisahan fakta vs visualisasi konseptual (`Visualisasi konseptual` di layar): **PASS**
3. Kepatuhan `Saku.md` (5 jari, kacamata matte, palet solid, tanpa `flipX`): **PASS**
4. Determinisme frame Remotion (`useCurrentFrame()`, PRNG ber-seed): **PASS**
5. Hygiene kode (`0` komentar & `0` em-dash di `src/`): **PASS**
6. `npm run typecheck` (`0` errors): **PASS**
7. Format & durasi (`1080×1920`, `45 FPS`, `2.700f`, `60.000s`, `BT.709`, `yuv420p`): **PASS**
8. Subtitle lower-middle `bottom: 420px`, maks 2 baris, WCAG AA+: **PASS**
9. Kualitas audio teknis (`-16.4 LUFS`, `LRA 2.7 LU`, `Peak -1.8 dBFS`, spectrogram bersih): **PASS (headless)**
10. Kepatuhan lisensi aset (`9` CC0 + `2` CC BY 4.0 beratribusi, `0` CC BY-NC): **PASS**
11. `short_qa.py` (`0` black, `0` white, `0` frozen `>=12f`): **PASS**
12. Inspeksi visual still & contact sheet MP4 final: **PASS**
13. Ketahanan VPS & SSH (`systemd-run` PID-1, `0` orphan Chrome, 11 Docker sehat): **PASS**
14. Upload OwsCDN & verifikasi `HEAD` (`HTTP/2 200`, `33806574 bytes`): **PASS**
15. Kejujuran headless listening QA: VPS tanpa speaker fisik, sehingga **pemilik proyek tetap disarankan melakukan *listening check* akhir pada headphone dan speaker ponsel sebelum publikasi**.
