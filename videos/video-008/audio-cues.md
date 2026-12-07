---
title: "Audio Cue Sheet — SakuSains Video 008"
date: 2026-12-07
tags:
  - sakusains
  - video-008
  - audio-cues
aliases:
  - Audio Cues Video 008
status: final-mixed-verified
---

# Audio Cue Sheet — SakuSains Video 008

- **Title:** Kenapa Kita Bersin?
- **Final Duration:** `51.0 detik` (`1530 frames` @ `30 FPS`, dalam target `50–55 detik`)
- **Narration File:** `public/audio/narration.mp3` (**Approved** — ElevenLabs V4 `49.476s`, terverifikasi dengar langsung)
- **Final Master File:** `public/audio/final-mix.mp3` (**Approved** — `-16.0 LUFS`, `LRA 4.1 LU`, `Peak -1.3 dBFS`, `48 kHz Stereo`, terverifikasi dengar langsung)
- **Standar Level `ALUR.md`:** SFX aksi & foley di-mix jelas pada **`-8 dB` hingga `-11 dB`** relatif terhadap narasi agar terdengar hidup di speaker ponsel tanpa menutupi suara narator.

| Cue ID | Scene / Time | Layer | Sound Purpose | Selected Asset | License | Relative Level & Fade |
|---|---|---|---|---|---|---|
| `V01` | S1–S6 (`0.0s–52.5s`) | Narration | Penjelasan utama + tagline wajib terucap | Pending (`public/audio/narration.mp3`) | Original (Owner) | Center, `highpass=80`, EQ kehadiran `+1.8 dB @ 3.2 kHz`, kompresi `2.4:1` |
| `M01` | S1–S6 (`0.0s–52.5s`) | Music | Soundbed dokumenter hangat | `music_warm_ambient_freesound_379805.mp3` | CC0 1.0 | `-11 dB` jeda/outro, *sidechain-ducked* `6–8 dB` saat narasi bicara, fade-out `1.8s` |
| `A01` | S1 (`3.6s`) & S5 (`35.4s`) | Foley | Suara bersin manusia nyata pada hook & klimaks ekspulsi | `foley_human_sneeze_freesound_167641.mp3` | CC0 1.0 | **`-8.5 dB`**, fade-out `0.25s`, ditempatkan tepat pada jeda narasi & aksi ekspulsi |
| `A02` | S5 (`27.5s`) | Foley | Tarikan napas dalam pada fase inspirasi | `foley_deep_inhale_freesound_252225.mp3` | CC0 1.0 | **`-9 dB`**, fade-in `0.1s`, fade-out `0.25s`, sinkron dengan ekspansi paru 3D |
| `A03` | S2->S3 (`10.7s`) & S4->S5 (`25.9s`) | SFX | Transisi kamera sinematik masuk rongga hidung & ke paru-paru | `sfx_velvet_whoosh_freesound_877678.mp3` | CC BY 4.0 | **`-9 dB`**, LPF `5.5 kHz`, fade-in/out halus |
| `A04` | S3 (`12.2s`) | SFX | Aliran udara membawa debu/serbuk sari ke mukosa hidung | `sfx_air_sweep_freesound_365155.mp3` | CC BY 3.0 | **`-9.5 dB`**, fade-in `0.15s`, fade-out `0.4s` |
| `A05` | S3 (`16.2s`), S4 (`22.8s`), S6 (`48.5s`) | Scientific Accent (Non-Diegetic) | Aksen ilustratif aktivasi saraf trigeminal, batang otak, & penutup | `sfx_activation_chime_freesound_878249.mp3` | CC0 1.0 | **`-10 dB`** (ilustratif non-literal), fade-out `0.25s` |
| `A06` | S5 (`32.2s`) | SFX | Impact lembut teredam saat glotis menutup & tekanan memuncak | `sfx_soft_impact_freesound_872227.mp3` | CC0 1.0 | **`-8 dB`**, sinkron tepat pada puncak kompresi diafragma |
