---
title: "Audio Mix Report Final — SakuSains Video 009"
date: 2026-12-07
tags:
  - sakusains
  - video-009
  - audio-mix
aliases:
  - Audio Mix Report Video 009
status: final-verified
---

# Audio Mix Report Final — SakuSains Video 009

- **File Sumber Asli:** `assets/audio/source/narration-original.mp3` (`51.409s`, `44.1 kHz`, Mono, ElevenLabs V4 — dipertahankan utuh tanpa modifikasi)
- **Salinan Kerja & Segmentasi:** `public/audio/narration.mp3`, `assets/audio/processed/narration-clean.wav`, `assets/audio/processed/narration-edited.wav`, dan `narration-segments.json` (`13` segmen frasa berdasarkan `silencedetect` + audit dengar langsung)
- **File Master Final:** `public/audio/final-mix.mp3` (`52.536s`, `48 kHz`, Stereo, `192 kbps`)
- **Pengukuran EBU R128 (pada `final-mix.mp3` & MP4 final):** Integrated **`-16.1 LUFS`**, **`LRA 2.4 LU`**, **True Peak `-1.7 dBFS`** (`<= -1.0 dBTP`)
- **Rantai Proses:**
  - Narasi: `highpass=80`, EQ kehadiran (`-1.5 dB @ 260 Hz`, `+1.8 dB @ 3.2 kHz`), kompresi ringan `2.4:1`, offset pembuka `0.30s`.
  - Musik (`379805`, CC0): `-11 dB` saat jeda/outro, *sidechain-ducked* `ratio 4.5:1` saat narasi bicara, fade-in `0.8s`, fade-out `1.8s`.
  - 6 Lapisan Foley & SFX Freesound (`CC0` & `CC BY`): foley kertas (`1.40s`), 4× *velvet whoosh* transisi (`9.05s`, `20.45s`, `31.65s`, `45.35s`), denyut pembuluh darah (`12.40s–18.70s`), soft impact sumbat trombosit (`16.95s`), ambience cairan non-literal (`21.00s–36.50s`), dan 4× aksen penanda fase (`19.60s`, `29.80s`, `38.60s`, `48.45s`) — seluruhnya diaudit dengar langsung dan terdengar jelas di speaker ponsel tanpa menutupi narasi.
