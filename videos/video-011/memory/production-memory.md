---
title: "Production Memory Detail — Video 011"
date: 2026-12-28
tags:
  - sakusains
  - video-011
  - memory
  - lessons-learned
status: final-uploaded-owscdn
---

# Catatan Memori Produksi & Pelajaran Kunci — Video 011

## 1. Pelajaran Audit Skill (`skill-registry.md`)
- Selalu baca **isi file `LICENSE` penuh**, jangan mengandalkan pencarian keyword sederhana:
  - `PandhuWibowo/asia-3d-assets` ternyata **CC BY 4.0** (bukan CC-NC).
  - `Imbad0202/academic-research-skills` benar-benar **CC BY-NC 4.0**.
  - `fxrnands/kisalora-animation` mewajibkan watermark `"KISALORA ANIMATION"` pada properti bertulisan.
  - `mattypark/Motion-graphics-skill` adalah **All rights reserved**.
  - `kurbitaev/ghost-editor` dan `claudeai-x/threejs-skills` sudah **HTTP 404**.

## 2. Pelajaran Teknis & Visual QA
- **Lottie-web di Remotion headless:** File Lottie v5 wajib menyertakan wrapper `ty: "gr"` + `ty: "tr"` serta properti `e`, `i`, `o` pada keyframe animasi, dan harus diinisialisasi di `useLayoutEffect` dengan `delayRender`/`continueRender` agar terlihat sinkron pada frame pertama/still.
- **Spectrogram Audio QA:** Inspeksi visual `qa/audio-spectrogram.png` berhasil menangkap harmonik bertangga `2–18 kHz` dari `amb_micro_pad_855819.mp3`; perbaikan `highpass=110, lowpass=680` membersihkannya.
- **2-Pass `loudnorm`:** Lebih akurat dibanding single-pass (`-16.4 LUFS`, Peak `-1.4 dBFS`, bebas risiko clipping).
- **LeaderCallout 2D di Atas 3D Glossy:** Selalu gunakan backing pill gelap semi-opaque di belakang teks callout agar garis diagonal tidak menembus teks dan kontras tetap tinggi di atas permukaan amber minyak maupun biru air.
- **Distribusi Fibonacci 3D:** Mengelilingi tetesan minyak teremulsi dengan distribusi Fibonacci 3D (18 surfaktan) jauh lebih meyakinkan dari segala sudut kamera dibanding cincin 2D datar.

## 3. Hasil Final & Verifikasi QA
- **Narasi ElevenLabs V4:** `assets/audio/source/narration-original.mp3` (`50.442s`, `44.1 kHz Mono`, `-21.1 LUFS`) -> `narration-segments.json` (12 segmen, `0.30s` lead-in) -> master sidechain-ducked `public/audio/final-mix.mp3` (`52.032s`, `48 kHz Stereo`).
- **Video Final (`output/kenapa-sabun-hilangkan-minyak-011.mp4`):** `29,919,303 bytes` (`28.5 MB`), `1080×1920`, **`45/1 FPS`**, **`2.340 frame`**, **`52.000s`**, `H.264 High L4.0`, `yuv420p`, `BT.709`, `+faststart`, `AAC LC 48 kHz Stereo`, **`-16.3 LUFS`**, **`LRA 2.1 LU`**, **Peak `-1.4 dBFS`**, `SILENCES: none`, `black []`, `white []`, `MOTION mean diff 2.25`.
- **Contact Sheets:** 39 sheet dihasilkan; 6 sheet representatif (`0000`, `0480`, `1080`, `1620`, `1980`, `2220`) diinspeksi visual dan lolos penuh. `frozen span [(1974, 2021)]` terkonfirmasi sebagai jeda baca disengaja (~1.04s) pada kartu kiri *Air Saja* di Shot 6.
- **Distribusi OwsCDN:** Diunggah via `https://cdn.owens.my.id/api.php` (`expire=never`) ke [https://cdn.owens.my.id/2klyxLjM.mp4](https://cdn.owens.my.id/2klyxLjM.mp4) (`HTTP/2 200`, `content-type: video/mp4`, `content-length: 29919303`, cocok byte-per-byte). Respons mentah berisi `deleteToken` disimpan lokal di `output/owscdn-upload.json` (`chmod 600`, ter-gitignore).
- **Pelajaran Render:** `systemd-run` cgroup v2 (`CPUQuota=180%`, `MemoryMax=2600M`) aman untuk render chunk resumable tahan putus SSH, tetapi untuk `short_qa.py` (memuat seluruh 2.340 frame numpy ke RAM ~1.8 GB) jalankan di luar `MemoryHigh=1800M` agar tidak ter-throttle.
