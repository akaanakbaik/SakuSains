---
title: "Audio Mix Report Final Video 010"
date: 2026-12-07
tags:
  - sakusains
  - video-010
  - audio-mix
aliases:
  - Audio Mix Report Video 010
status: final-master-verified
---

# Laporan Audio Mixing & Mastering Final — SakuSains Video 010

## 1. Ringkasan Master Final (`public/audio/final-mix.mp3`)
- **File Narasi Original (Utuh):** `assets/audio/source/narration-original.mp3` (`48.849s`, `44100 Hz Mono`, `-21.3 LUFS`, Peak `-1.0 dBFS`, ElevenLabs V4 `Afri`).
- **File Pengolahan Narasi:**
  - `assets/audio/processed/narration-clean.wav` (`highpass=80`, EQ kehadiran `-1.5 dB @ 260 Hz` & `+1.8 dB @ 3.2 kHz`, kompresi ringan `2.4:1`, resample `48000 Hz Stereo`).
  - `narration-segments.json` (9 segmen frasa hasil analisis `ffmpeg silencedetect -34dB d=0.22s`).
  - `assets/audio/processed/narration-edited.wav` (`52.000s`, lead-in `0.35s`, ruang napas SFX natural `0.25–0.40s` di jeda antar adegan, micro-fade `15 ms` tanpa memotong fonem/napas).
- **Hasil Pengukuran `ffmpeg ebur128` (`public/audio/final-mix.mp3`):**
  - Durasi & Format: **`52.032s`**, `48000 Hz`, `Stereo`, `192 kbps` (`1.25 MB`)
  - Integrated Loudness: **`-16.2 LUFS`** (lolos target `-16.0 ± 0.5 LU`)
  - Loudness Range (LRA): **`2.2 LU`**
  - True Peak: **`-1.7 dBFS`** (lolos target `<= -1.0 dBTP`, nol clipping)

## 2. Daftar 9 Lapisan Master Final
| Lapisan | Sumber & Lisensi | Posisi Waktu (detik) | Perlakuan Mixing |
|---|---|---|---|
| Narasi Utama | ElevenLabs V4 (`narration-edited.wav`) | `0.35-51.00s` | Dominan di tengah (`+2.6 dB` relatif sebelum loudnorm), jernih di speaker HP |
| Musik Latar Dokumenter (`A08`) | Freesound `379805` (`Andrewkn`, CC0 1.0) | `0.00-52.00s` | Fade-in `0.6s`, fade-out `1.8s`, *sidechain-ducked* `4.5:1` di bawah narasi |
| Ambience Dapur (`A01`) | Freesound `761024` (`IENBA`, CC0 1.0) | `0.00-6.50s`, `41.80-46.30s` | Room tone lembut, fade in/out halus |
| Foley Pisau Memotong Bawang (`A02`) | Freesound `716548` (`AudioPapkin`, CC0 1.0) | `0.05-3.25s`, `6.45-7.95s` | Terdengar jelas saat lead-in & belahan dinding sel bawang 3D |
| Whoosh Transisi (`A03`) | Freesound `877678` (`zenosounds`, CC BY 4.0) | `5.98s`, `20.10s`, `41.55s` | Lowpass `5.5 kHz`, ditempatkan tepat di jeda transisi antar adegan |
| Ambience Mikroskopis Non-Literal (`A04`) | Freesound `475718` (`Saltbearer`, CC BY 4.0) | `6.30-41.80s` | Bandpass `120-2300 Hz`, atmosfer subtil non-literal |
| Aksen Molekuler Non-Literal (`A05`) | Freesound `878601` (`Qvantor`, CC0 1.0) | `15.80s`, `19.10s` | Penanda artistik pembentukan *syn*-propanethial-*S*-oxide |
| Aksen Saraf Non-Literal (`A06`) | Freesound `879791` (`Qvantor`, CC0 1.0) | `27.50s`, `32.85s` | Penanda artistik aktivasi TRPA1 & impuls saraf trigeminal |
| Foley Air Mata Refleks (`A07`) | Freesound `853890` (`AleXZavesa`, CC BY 4.0) | `36.20s`, `38.50s`, `41.45s` | Tetesan air jernih sinkron kelenjar lakrimal membilas kornea |
