---
title: "Audio Mix Report (Stage 2 Final Master) - Video 011"
date: 2026-12-28
tags:
  - sakusains
  - video-011
  - audio-mix
status: final-master-verified
---

# Laporan Audio Mixing & Mastering Final (Stage 2) - Video 011

> **Status:** **FINAL MASTER INTEGRATED** — narasi asli ElevenLabs V4 (`Afri`) sudah ditarik dari GitHub (`ae0b049`), dipertahankan utuh di `assets/audio/source/narration-original.mp3`, disegmentasi akurat 10 ms RMS, dan di-mix bersama 9 layer Freesound berlisensi dengan *sidechain ducking* dan 2-pass `loudnorm`.

---

## 1. Spesifikasi Narasi Original (ElevenLabs V4)
- **File Sumber:** `public/audio/ElevenLabs_2026-12-28T09_00_05_Afri - Young Social Media Creator_pvc_s50_sim75_v4.mp3`
- **Salinan Arsip Utuh:** `assets/audio/source/narration-original.mp3` (`824,016 bytes`, `44100 Hz Mono`, `128 kbps`)
- **Durasi Asli:** **`50.442s`** (`2.269,9 frame @ 45 FPS`)
- **Loudness Awal:** `-21.1 LUFS`, `LRA 4.1 LU`, Peak `-0.7 dBFS`
- **Verifikasi Tag V4:** 12 segmen ucapan cocok 1-ke-1 dengan `voice.txt`; nol tag `[curiously]` / `[calmly]` / `[cheerfully]` yang terbaca keras; tagline penutup **"SakuSains. Kenali Dunia, Pahami Sains!"** hadir utuh pada `47.59–50.50s` (timeline video).

## 2. Pemrosesan & Segmentasi (`narration-segments.json`)
- **Metode Jujur:** `numpy 10ms RMS VAD (-36 dB, min_gap=0.18s)` diverifikasi silang dengan `ffmpeg silencedetect` (`-34 dB` & `-38 dB`), karena `whisper`/`faster-whisper`/`webrtcvad` tidak terpasang di VPS.
- **Narasi Bersih:** `assets/audio/processed/narration-clean.wav` (`highpass=80`, EQ `-1.5 dB @ 260 Hz`, `+1.8 dB @ 3.2 kHz`, kompresi `2.4:1`, `48 kHz Stereo`).
- **Lead-in & Resolve:** Lead-in `0.30s` (air mengalir) + narasi `50.442s` + tail musik resolve `1.258s` = **`52.000s` (`2.340 frame @ 45 FPS`)**.

## 3. Pengukuran Master Final (`public/audio/final-mix.mp3`)
- **Master WAV PCM:** `assets/audio/processed/audio-mix.wav` (`52.000s`, `48 kHz Stereo`)
- **File Bundel Remotion:** `public/audio/final-mix.mp3` (`52.032s`, `1.25 MB`, `192 kbps`, `48 kHz Stereo`)
- **Normalisasi:** **2-pass `ffmpeg loudnorm`** (`I=-16.0:TP=-1.5:LRA=5.5:linear=true`)
- **Hasil `ebur128=peak=true`:**
  - **Integrated Loudness:** **`-16.2 LUFS`** (target `-16.0 ± 0.5 LU`)
  - **Loudness Range (LRA):** **`2.1 LU`**
  - **True Peak:** **`-1.7 dBFS`** (aman `<= -1.0 dBTP`, nol clipping)
- **`silencedetect` (`-45 dB, d=0.35s`):** **`none`**
- **Inspeksi Visual (`qa/audio-spectrogram.png` & `qa/narration-waveform.png`):** Ucapan dominan jernih di tengah `0.30–50.50s`, tidak ada harmonik bertangga tajam dari `amb_micro_pad_855819` (`highpass=110, lowpass=680`), foley air & lather sejajar tepat di S1 (`0–8.6s`) dan S5 (`36.4–43.3s`).
- **Pengungkapan Jujur Listening QA:** Server VPS bersifat headless tanpa speaker fisik; pemeriksaan dengar fisik akhir di headphone/speaker ponsel tetap disarankan sebelum upload ke platform publik.

## 4. Peta Cue Final Tersinkronisasi
| Cue | Waktu (s) | Keterangan |
|---|---|---|
| `A01` Tap water 1 | `0.00–4.35` | Lead-in & S1A (*"air saja... masih licin?"*) |
| `A02` Soap pump | `4.10–5.70` | Masuk S1B (*"begitu pakai sabun"*) |
| `A03` Soap lather | `4.40–8.65` | S1B busa & pertanyaan pemicu |
| `A04` 5x Whoosh | `8.45, 17.40, 26.10, 42.75, 47.35` | Tepat di jeda antar segmen narasi |
| `A05` Ambience mikro (non-literal) | `8.40–36.80` | Warm pad `110–680 Hz` selama segmen 3D |
| `A06` Aksen tetes (non-literal) | `9.10, 18.10, 30.75` | Polaritas, hero surfaktan, tegangan antarmuka turun |
| `A07` Hands rubbing | `36.40–41.15` | Tepat S5A (*"Saat tangan digosok..."*) |
| `A08` Tap water rinse | `40.85–43.35` | Tepat S5B (*"lalu mudah terbawa saat dibilas"*) |
| `A09` Bubbles pop | `33.60, 41.25, 47.65` | Misel, bilas, dan Lottie outro |
| `A10` Music (`Deep Space`) | `0.00–52.00` | Sidechain-ducked (`ratio=4.8`, `attack=18ms`, `release=240ms`) |
