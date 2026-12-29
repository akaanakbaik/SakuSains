---
title: "Audio Mix Report (Gerbang 2 Final Master): Video 012"
date: 2026-12-28
tags:
  - sakusains
  - video-012
  - audio-mix
status: final-master-verified
---

# Laporan Audio Mixing & Mastering Final: Video 012

> **Status:** **FINAL MASTER VERIFIED** (`public/audio/final-mix.mp3`, **`60.024s`**, **`48 kHz Stereo`**, **`1.44 MB`**, **`-16.2 LUFS`**, **`LRA 3.8 LU`**, **Peak `-1.7 dBFS`**, `SILENCES: none`).

---

## 1. Spesifikasi Narasi Original (ElevenLabs V4)
- **File Sumber (tidak diubah):** `assets/audio/source/narration-original.mp3` (diunggah pemilik proyek pada commit `061eb35`: `ElevenLabs_2026-12-28T15_02_55_Afri - Young Social Media Creator_pvc_s50_sim75_v4.mp3`).
- **Format Asli:** `MP3`, `44100 Hz`, `Mono`, `128 kbps`, **`838,226 bytes`**, durasi **`51.331s`**.
- **Loudness Awal:** **`-20.2 LUFS`**, `LRA 5.6 LU`, True Peak **`-1.3 dBFS`**.
- **Segmentasi & Verifikasi Naskah:** `numpy 10ms RMS VAD (-36 dB, min_gap=0.20s)` diverifikasi silang dengan `ffmpeg silencedetect` (`-34 dB` & `-38 dB`) mendeteksi **20 segmen bicara** yang cocok 1-ke-1 dengan seluruh **124 kata lisan** di `voice.txt`. Tidak ada tag `[...]` yang ikut terbaca. *(Catatan jujur: `whisper`/`faster-whisper`/`webrtcvad` tidak terpasang di VPS.)*

## 2. Penataan Timeline Tepat `60,000 detik` (Tanpa Speed/Pitch Stretch)
Narasi asli (`51.331s`) **tidak dipercepat atau diperlambat**. Jeda napas sinematik disisipkan **hanya di batas diam antar klausa** dengan *micro-fade* `15 ms`:
- Lead-in `0.65s` (biji jatuh & sizzle panci)
- `+1.15s` setelah *"Kok bisa?"* (macro zoom pemanasan 3D)
- `+0.70s` setelah *"sedikit air."* (hold cutaway + Saku)
- `+1.05s` setelah *"gel panas."* (ketegangan mendekati ~180°C)
- **`+1.95s`** setelah *"kulit pun retak!"* (**ruang hero SFX**: `A08` crack -> `A09` POP -> `A10` puff lompatan)
- `+0.75s` setelah *"melontarkan popcorn."* (transisi footage slow-mo)
- `+0.35s` setelah *"kulit pecah."* (transisi perbandingan biji gagal)
- `+0.55s` setelah *"sudah retak."* (transisi mangkuk popcorn)
- `+0.40s` setelah *"ekspansi pati."* (jeda bersih sebelum tagline)
- Resolve & hold akhir: **`58.881s -> 60.000s`** (akhir energi vokal ~`58.48s` -> **`1.52s` ekor bersih**)

## 3. Hasil Mastering 6-Bus (`scripts/master_audio.py`)
- **Master PCM WAV:** `assets/audio/processed/audio-mix.wav` (**`60.000s` tepat**, `48 kHz Stereo`)
- **MP3 Bundel Remotion:** `public/audio/final-mix.mp3` (`60.024s`, `192 kbps`, `48 kHz Stereo`, `1.44 MB`)
- **Normalisasi:** **2-pass `ffmpeg loudnorm`** (`I=-16.0:TP=-1.5:LRA=5.5:linear=true`)
- **Sidechain Ducking Musik:** `threshold=0.025:ratio=4.8:attack=18:release=240`, notch `-2.8 dB @ 2.4 kHz`
- **Hasil `ebur128=peak=true`:**
  - **Integrated Loudness:** **`-16.2 LUFS`** (target `-16.0 ± 0.5 LU`)
  - **Loudness Range (LRA):** **`3.8 LU`**
  - **True Peak:** **`-1.7 dBFS`** (aman `<= -1.0 dBTP`, nol clipping)
- **`silencedetect` (`-45 dB, d=0.35s`):** **`none`**

## 4. Perbaikan Spectrogram QA & Pengungkapan Jujur Listening QA
- **Temuan Putaran 1 (`qa/audio-spectrogram.png`):** Inspeksi visual menangkap kebocoran energi frekuensi tinggi (`15–19 kHz`) selama `20.6–32.0s` dari `sfx_steam_hiss_415287.mp3` akibat filter `lowpass=6200` satu pass.
- **Perbaikan Putaran 2:** Menerapkan double lowpass **`highpass=480, lowpass=4600, lowpass=4600`** dan menurunkan level `sh1`/`sh2` (`0.16`/`0.22`). Inspeksi ulang spectrogram mengonfirmasi pita `15–19 kHz` sudah bersih total, sementara transient POP utama (`32.0s`) dan mini-POP edukatif (`42.5s`) tetap tajam dan terpisah jelas dari retakan kulit (`31.82s`).
- **Pengungkapan Jujur Listening QA:** Server VPS bersifat headless tanpa speaker fisik; seluruh verifikasi dilakukan melalui `ffprobe`, `ebur128`, `silencedetect`, `numpy` RMS VAD, serta inspeksi visual `qa/audio-spectrogram.png` dan `qa/narration-waveform.png`. Pemilik proyek tetap disarankan melakukan *listening check* fisik pada headphone dan speaker ponsel sebelum publikasi.
