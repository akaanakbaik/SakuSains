---
title: "Audio Cue Sheet SakuSains Video 009"
date: 2026-12-07
tags:
  - sakusains
  - video-009
  - audio-cues
aliases:
  - Audio Cues Video 009
status: preview-bed-ready-awaiting-narration
---

# Audio Cue Sheet: SakuSains Video 009

- **Title:** Kenapa Luka Bisa Sembuh Sendiri?
- **Target Duration:** `52.0 detik` (`1560 frames` @ `30 FPS`, dalam target `50-55 detik`)
- **Narration File:** Pending manual upload ElevenLabs V4 oleh pemilik proyek (`assets/audio/source/narration-original.mp3` -> `public/audio/narration.mp3`)
- **Preview Audio Bed:** `public/audio/preview-mix.mp3` (7 lapisan audio berlisensi Freesound `CC0` & `CC BY`, disiapkan untuk preview visual dan akan di-remix ulang dengan *sidechain ducking* segera setelah `narration.mp3` tersedia)
- **Standar Level `ALUR.md`:** SFX aksi & foley di-mix jelas pada **`-8 dB` hingga `-12 dB`** relatif terhadap narasi agar terdengar hidup di speaker ponsel tanpa menutupi suara narator.

| Cue ID | Scene / Time (Est.) | Layer | Sound Purpose | Selected Asset | License | Status | Mix & Transition Notes |
|---|---|---|---|---|---|---|---|
| `V01` | S1-S5 (`0.3s - 51.5s`) | Narration | Penjelasan ilmiah utama + tagline wajib terucap | Pending (`public/audio/narration.mp3`) | Original (Owner) | Pending | Center, `highpass=80`, EQ `+1.8 dB @ 3.2 kHz`, kompresi `2.4:1`, tanpa mengubah MP3 asli |
| `M01` | S1-S5 (`0.0s - 52.0s`) | Music | Soundbed dokumenter hangat & suportif | `music_warm_ambient_freesound_379805.mp3` | CC0 1.0 | Approved | `-11 dB` saat jeda/outro, *sidechain-ducked* `6-8 dB` saat narasi bicara, fade-out `1.8s` |
| `A01` | S1 (`1.3s`) | Foley | Suara goresan kertas tipis pada pembukaan sehari-hari | `foley_paper_rip_freesound_676621.mp3` | CC0 1.0 | Approved | **`-9 dB`**, pendek & natural (`0.41s`), fade-out `0.08s` |
| `A02` | S1->S2 (`7.2s`), S2->S3 (`18.2s`), S3->S4 (`29.2s`), S4->S5 (`42.7s`) | SFX | Transisi kamera sinematik menyelam ke kulit & antar-fase biologis | `sfx_velvet_whoosh_freesound_877678.mp3` | CC BY 4.0 | Approved | **`-9.5 dB`**, LPF `5.5 kHz`, fade-in/out halus |
| `A03` | S2 (`8.2s - 14.5s`) | SFX / Physiological | Denyut & aliran darah halus di kapiler saat vasokonstriksi | `sfx_heartbeat_pulse_freesound_771972.mp3` | CC0 1.0 | Approved | **`-11 dB`**, LPF `220 Hz` lembut, fade-in `0.4s`, fade-out `0.6s` |
| `A04` | S2 (`14.8s`) | SFX (Non-Diegetic) | Impact lembut teredam saat sumbat trombosit menutup celah | `sfx_soft_impact_freesound_872227.mp3` | CC0 1.0 | Approved | **`-8.5 dB`**, sinkron tepat saat trombosit mengunci robekan |
| `A05` | S3-S4 (`20.0s - 34.0s`) | Ambience (Stylized Non-Diegetic) | Tekstur cairan biologis mikroskopis yang lembut (non-literal) | `amb_gentle_bubbles_freesound_787867.mp3` | CC0 1.0 | Approved | **`-17 dB`**, LPF `1.8 kHz`, latar organik sangat halus saat migrasi sel |
| `A06` | S2 (`16.8s`), S3 (`24.8s`), S4 (`36.5s`), S5 (`48.8s`) | Scientific Accent (Non-Diegetic) | Aksen lembut penanda jaring fibrin, keropeng pelindung, penutupan keratinosit, & penutup Saku | `sfx_activation_chime_freesound_878249.mp3` | CC0 1.0 | Approved | **`-10 dB`** (ilustratif non-literal), fade-out `0.25s` |

## Outstanding Audio Tasks
- Menunggu file MP3 ElevenLabs V4 dari pemilik proyek berdasarkan `videos/video-009/voice.txt`.
- Setelah MP3 tersedia: jalankan `ffprobe` + `silencedetect` + audit dengar langsung, buat `narration-clean.wav`, `narration-segments.json`, `narration-edited.wav`, dan master `public/audio/final-mix.mp3` (`-16.0 LUFS`, `Peak <= -1.0 dBTP`).
