---
title: "Audio Cues Video 010"
date: 2026-12-07
tags:
  - sakusains
  - video-010
  - audio-cues
aliases:
  - Audio Cues Video 010
status: preview-bed-ready
---

# Audio Cue Sheet — SakuSains Video 010

- **Title:** Kenapa Mata Kita Berair Saat Memotong Bawang?
- **Target Duration:** `55.000 detik` (`2.475 frame @ 45 FPS`, maks 57.0 detik)
- **Narration File:** Pending manual ElevenLabs V4 upload (`assets/audio/source/narration-original.mp3` -> `public/audio/narration.mp3`)
- **Preview Audio Bed:** `public/audio/preview-bed.mp3` (8 lapisan berlisensi Freesound tanpa narasi untuk preview visual & QA)
- **Music Direction:** Tenang, hangat, dokumenter sains modern, tidak menutupi narasi (`-11 dB` saat jeda, sidechain-ducked `-7 dB` saat narasi aktif)
- **Overall Sound Character:** Natural dapur pada pembuka & penutup, transisi udara halus ke dunia mikroskopis, aksen ilmiah non-literal yang subtil dan artistik (bukan suara mekanis sci-fi)

| Cue ID | Scene / Time | Layer | Sound Purpose | Source / Asset ID | Target Duration | Selected Asset | License Status | Mix / Transition Notes |
|---|---|---|---|---|---:|---|---|---|
| A01 | S1 (`0.00-6.50s`) & S6A (`47.0-51.0s`) | Ambience | Suasana ruangan dapur tenang alami | Freesound `761024` (`IENBA`) | `6.5s` / `4.0s` | `fs_761024_roomtone.mp3` | Approved (CC0 1.0) | `-18 dB`, fade-in `0.3s`, crossfade lembut ke S2 |
| A02 | S1A (`0.25-3.40s`) & S2 (`7.20-8.60s`) | Foley | Pisau memotong bawang renyah di talenan | Freesound `716548` (`AudioPapkin`) | `3.15s` / `1.40s` | `fs_716548_chopping_onion.mp3` | Approved (CC0 1.0) | `-9 dB`, sinkron gerak pisau nyata & belahan dinding sel 3D |
| A03 | S1->S2 (`6.10s`), S3->S4 (`25.40s`), S5->S6 (`46.50s`) | SFX | Whoosh transisi udara halus makro -> mikro -> mata | Freesound `877678` (`zenosounds`) | `1.35s` x3 | `fs_877678_velvet_whoosh.mp3` | Approved (CC BY 4.0) | `-10 dB`, fade in/out `0.18s`, lowpass lembut `6 kHz` |
| A04 | S2-S5 (`6.50-47.00s`) | Scientific Ambience (non-literal) | Atmosfer mikroskopis lembut non-literal | Freesound `475718` (`Saltbearer`) | `40.5s` | `fs_475718_micro_ambience.mp3` | Approved (CC BY 4.0) | `-19 dB`, bandpass `120-2400 Hz`, jelas hanya sebagai suasana artistik |
| A05 | S3 (`18.20s` & `21.80s`) | Scientific Accent (non-literal) | Penanda pembentukan *syn*-propanethial-*S*-oxide | Freesound `878601` (`Qvantor`) | `1.20s` x2 | `fs_878601_soft_chime.mp3` | Approved (CC0 1.0) | `-11 dB`, non-literal, sinkron momen enzim LFS menghasilkan C3H6OS |
| A06 | S4 (`30.50s` & `34.20s`) | Scientific Accent (non-literal) | Aksen aktivasi reseptor TRPA1 & impuls saraf trigeminal | Freesound `879791` (`Qvantor`) | `1.00s` x2 | `fs_879791_neural_accent.mp3` | Approved (CC0 1.0) | `-10 dB`, non-literal, sinkron gelombang biru di saraf trigeminal |
| A07 | S5 (`40.40s`, `42.20s`, `44.00s`) | Foley | Tetesan & bilasan air mata refleks pada kornea | Freesound `853890` (`AleXZavesa`) | `0.95s` x3 | `fs_853890_water_drop.mp3` | Approved (CC BY 4.0) | `-9 dB`, lembut dan jernih, sinkron tetesan keluar dari kelenjar lakrimal |
| A08 | S1-S6 (`0.00-55.00s`) | Music | Skor latar dokumenter sains tenang & hangat | Freesound `379805` (`Andrewkn`) | `55.0s` | `fs_379805_listen_music.mp3` | Approved (CC0 1.0) | `-11 dB` (preview bed); sidechain-ducked `-7 dB` di bawah narasi final, fade-in `0.8s`, fade-out `1.8s` |

## Mix Notes & Outstanding Audio Tasks
- Prinsip non-literal (`EFFECTSOUND.md`): `A04`, `A05`, dan `A06` adalah aksen artistik konseptual untuk membantu penonton mengikuti proses mikroskopis dan saraf, bukan klaim bahwa molekul atau impuls saraf terdengar oleh telinga manusia.
- **Menunggu Upload MP3 ElevenLabs V4:** Setelah pemilik proyek mengunggah `narration-original.mp3`, akan dibuat `narration-clean.wav`, `narration-segments.json`, `narration-edited.wav`, dan `public/audio/final-mix.mp3` (`-16.0 LUFS`, True Peak `<= -1.0 dBTP`, `48 kHz Stereo`).
