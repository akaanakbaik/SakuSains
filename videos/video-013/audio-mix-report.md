---
title: "Audio Mix & Mastering Report: SakuSains Video 013"
date: 2026-12-29
tags:
  - sakusains
  - video-013
  - audio-report
status: phase-2-verified-headless
---

# Laporan Mastering Audio: SakuSains Video 013

## 1. Inspeksi Narasi Sumber (`narration-original.mp3`)
- **Sumber:** ElevenLabs V4 manual Web UI, suara `Afri - Young Social Media Creator` (`s50_sim75_v4`)
- **Format & Durasi:** MP3, `44.1 kHz`, Mono, `128 kbps`, **`54.674s`** (`891,725 bytes`)
- **Metrik Awal:** `I = -21.3 LUFS`, `LRA = 4.1 LU`, `Peak = -1.7 dBFS`, `DC offset = -0.000275`, `Flat factor = 0.000000`, `Noise floor = -80.7 dB`
- **Segmentasi / VAD:** Metode fallback jujur Python `numpy` 10ms RMS VAD (`-36 dB`, `min_gap=0.18s`) disilang-cek dengan `ffmpeg silencedetect=n=-34dB:d=0.18` (Whisper/MFA tidak terpasang di VPS). Hasil: 20 sub-segmen ucapan yang memetakan 100% ke 9 paragraf `voice.txt`, **tanpa time-stretch (`atempo = 1.0`)**.

## 2. Pengukuran Master Final (`public/audio/final-mix.mp3`)
- **Pipeline:** `scripts/master_audio.py` (14 input bus, `sidechaincompress` pada musik, 2-pass `loudnorm=I=-16.2:TP=-1.8:LRA=4.5:linear=true`, `alimiter=limit=0.84:level=disabled`, `48 kHz Stereo 192 kbps`).
- **Durasi File MP3:** `60.024s` (dipotong tepat `60.000s` saat mux MP4 final).
- **Integrated Loudness:** **`-16.4 LUFS`** (sesuai target `-16.0 ± 0.5 LUFS`).
- **Loudness Range (LRA):** **`2.7 LU`** (sesuai target `2–6 LU`).
- **True Peak:** **`-1.9 dBFS`** (jauh lebih aman dari batas `<= -1.0 dBTP`).
- **Silences (`-45 dB`, `>= 0.35s`):** **`NONE`**.

## 3. Inspeksi Visual Spectrogram (`qa/audio-spectrogram.png`)
Spectrogram `1280×512` (`showspectrumpic=mode=combined`) telah diinspeksi langsung:
- Energi vokal jernih dan merata hingga `~15 kHz` tanpa flat-top clipping maupun hum frekuensi rendah.
- Transien kontak logam **snap** terlihat jelas di celah sunyi **`~41.6s`** tanpa menabrak vokal.
- Transien tap tembaga (`~46.2s`) dan aluminium (`~47.4s`) terpisah rapi.
- Ekor musik dan chime penutup meluruh halus dari `58.1s` hingga `60.0s` dengan noise floor bersih (`< -90 dB`).

## 4. Kejujuran Listening QA (Headless VPS)
Server produksi bersifat **headless tanpa speaker fisik**. Oleh karena itu, seluruh verifikasi audio di atas dilakukan melalui pengukuran teknis (`ffprobe`, `ebur128`, `astats`, `silencedetect`, `numpy` VAD) dan inspeksi visual `qa/audio-spectrogram.png`. Saya **tidak** mengklaim telah mendengarkan file audio secara akustik. Pemilik proyek sangat disarankan melakukan *listening check* akhir memakai headphone dan speaker ponsel sebelum publikasi.
