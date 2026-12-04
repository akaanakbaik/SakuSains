---
title: "Audio Cue Sheet — SakuSains Video 006"
date: 2026-12-04
tags:
  - sakusains
  - video-006
  - audio-cues
aliases:
  - Audio Cues Video 006
status: final-mixed-verified
---

# Audio Cue Sheet — Video 006

- **Title:** Kenapa Kita Bisa Merinding? (*Respons Kecil yang Tersembunyi di Kulit*)
- **Target Duration:** `54.0 detik` (`50–55 detik`)
- **Narration File:** `public/audio/narration.mp3` (**Approved** — ElevenLabs V4 `53.394s`, terverifikasi dengar langsung)
- **Final Master File:** `public/audio/final-mix.mp3` (**Approved** — `-16.4 LUFS`, `LRA 3.2 LU`, `Peak -1.7 dBFS`, `48 kHz Stereo`)
- **Music Direction:** Hangat, dokumenter sains modern, minim perkusi agresif, *emotional swell* lembut pada Scene 2 lalu mereda tenang di bawah narasi
- **Overall Sound Character:** Natural, intim, terukur, tanpa efek sci-fi berlebihan; sinyal simpatik dan kontraksi mikro diperlakukan sebagai **sound design ilustratif non-diegetik**, bukan rekaman suara biologis literal

| Cue ID | Scene / Time | Layer | Sound Purpose | Search Query / Source | Target Duration | Selected Asset | License Status | Mix / Transition Notes |
|---|---|---|---|---|---:|---|---|---|
| `V01` | S1–S7 (`0.0s–52.0s`) | Narration | Penjelasan utama sains | ElevenLabs V4 manual (`voice.txt`) | `51–53s` | Pending (`public/audio/narration.mp3`) | Original (Owner) | Center mono/stereo, `highpass=80`, EQ ringan, target master `-16 LUFS`, true peak `<= -1 dBTP` |
| `A01` | S1 (`0.0s–6.5s`) & S6 (`40.5s–45.0s`) | Ambience | Angin dingin halus saat kulit merinding & salju rubah arktik | Freesound: `gentle cold wind ambience` | `6.5s` + `4.5s` | `ambience_cold_wind_freesound_845502.mp3` (`TSP-Talk`, ID `845502`) | Approved (CC0 1.0) | `-26 dB` di bawah narasi, fade-in `0.8s`, crossfade lembut keluar ke musik |
| `A02` | S2–S7 (`5.5s–52.0s`) | Music | *Musical swell* hangat saat mendengar musik lalu menjadi soundbed dokumenter stabil | Freesound: `warm ambient piano pad emotional` | `46.5s` | `music_warm_ambient_freesound_379805.mp3` (`Andrewkn`, ID `379805`) | Approved (CC0 1.0) | Naik lembut di S2 (`-18 dB`), *sidechain-ducked* `8–10 dB` di bawah narasi (`-24 dB`), fade-out halus `1.5s` di akhir S7 |
| `A03` | Transisi S3->S4 (`19.3s`) & S5->S6 (`40.3s`) | SFX | Transisi sinematik lembut masuk ke lapisan kulit & berpindah ke mamalia | Freesound: `soft cinematic whoosh transition` | `1.6s` (×2) | `sfx_velvet_whoosh_freesound_877678.mp3` (`zenosounds`, ID `877678`) | Approved (CC BY 4.0) | Dipotong 1.6s halus, `-20 dB`, LPF lembut `4.5 kHz` agar tidak kasar di speaker HP |
| `A04` | S6 (`44.5s–48.0s`) | Foley | Gerakan halus bulu mamalia mengembang di udara dingin | Freesound: `soft fabric brush rustle` | `3.5s` | `foley_fur_rustle_freesound_584866.mp3` (`Kawgrim`, ID `584866`) | Approved (CC0 1.0) | Sangat lembut (`-25 dB`), fade-in/out `0.5s`, disinkronkan dengan animasi puff `MammalFur3D` |
| `A05` | S5 (`32.2s–35.0s`) | Scientific Accent (Non-Diegetic) | Aksen pulsa ilustratif lembut saat sinyal simpatik konseptual & kontraksi arrector pili | Sintesis sine lembut low-pass (ilustratif, non-literal) | `2.4s` | Dibuat saat final mix (`assets/audio/processed/`) | Original | Sangat halus (`-24 dB`), ditegaskan sebagai desain suara ilustratif, bukan suara saraf sebenarnya |

## Outstanding Audio Tasks

- [ ] Menunggu unggahan `public/audio/narration.mp3` dari pemilik proyek (ElevenLabs V4 Web UI dari `videos/video-006/voice.txt`).
- [ ] Setelah `narration.mp3` tersedia: inspeksi `ffprobe` & dengar langsung, kalibrasi `shots.json` dan `SUBTITLES` ke jeda bicara aktual, lakukan final mix (`-16 LUFS` stereo, true peak `<= -1.0 dBTP`), lalu render final `output/kenapa-bisa-merinding-006.mp4`.
