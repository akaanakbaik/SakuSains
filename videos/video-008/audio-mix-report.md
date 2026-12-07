---
title: "Audio Mix Report Final — SakuSains Video 008"
date: 2026-12-07
tags:
  - sakusains
  - video-008
  - audio-mix
aliases:
  - Audio Mix Report Video 008
status: final-verified
---

# Audio Mix Report Final — SakuSains Video 008

- **File Sumber Asli:** `assets/audio/source/narration-original.mp3` (`49.476s`, `44.1 kHz`, Mono, ElevenLabs V4)
- **Salinan Kerja & Segmentasi:** `public/audio/narration.mp3` + `narration-segments.json` (`10` segmen jeda bicara aktual via `silencedetect` + audit dengar langsung)
- **File Master Final:** `public/audio/final-mix.mp3` (`51.000s`, `48 kHz`, Stereo, `192 kbps`)
- **Pengukuran EBU R128:** Integrated **`-16.0 LUFS`**, **`LRA 4.1 LU`**, **True Peak `-1.3 dBFS`** (`<= -1.0 dBTP`)
- **Rantai Proses:**
  - Narasi: `highpass=80`, EQ kehadiran (`-1.5 dB @ 260 Hz`, `+1.8 dB @ 3.2 kHz`), kompresi ringan `2.4:1`, offset pembuka `0.3s`.
  - Musik (`379805`, CC0): `-11 dB` saat jeda/outro, *sidechain-ducked* `ratio 4.5:1` saat narasi bicara, fade-out `1.7s`.
  - 6 Lapisan Foley & SFX Freesound (`CC0` & `CC BY`): `-8 dB` s.d. `-10 dB` relatif terhadap narasi, diaudit dengar langsung — seluruh aksi (bersin `4.35s` & `33.4s`, tarikan napas `25.4s`, kompresi glotis `31.8s`, transisi *whoosh*, aliran udara, aksen aktivasi) terdengar hidup tanpa menutupi suara narator.
