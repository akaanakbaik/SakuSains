---
title: "Audio Cue Sheet (Final Mix): SakuSains Video 013"
date: 2026-12-29
tags:
  - sakusains
  - video-013
  - audio-cues
status: phase-2-mastered
---

# Audio Cue Sheet: SakuSains Video 013

Seluruh cue diterapkan pada `scripts/master_audio.py` dan disatukan menjadi `public/audio/final-mix.mp3` (`60.024s` MP3 container -> dipotong tepat `-t 60.000` saat mux MP4 final).

| Cue ID | Mulai | Berakhir | Sumber Aset (Freesound ID) | Jenis | Gain Relatif & Filter Utama | Adegan |
|---|---|---|---|---|---|---|
| `NARR` | `0.550s` | `58.374s` | ElevenLabs V4 `Afri` (`narration-original.mp3`, `atempo=1.0`) | Narasi utama | `highpass=80`, `-1.5 dB @ 260 Hz`, `+1.5 dB @ 3.2 kHz`, `comp 2.4:1`, anchor `0 dB` | S1–S8 |
| `SFX_01` | `0.350s` | `2.800s` | `foley_nail_slide` (`423662`, CC0) | Literal Foley | `vol=0.38`, `120–6500 Hz`, fade in/out | S1 hook |
| `SFX_02` | `1.100s` | `1.880s` | `foley_magnet_glide` (`329358`, CC0) | Literal Motion | `vol=0.28`, `120–4500 Hz` | S1 pendekatan |
| `SFX_03` | `10.100s` | `17.500s` | `sfx_field_shimmer` (`846668`, CC0) | **Non-Literal Design** | `vol=0.20`, `160–4200 Hz`, fade `0.9/1.6s` | S3 medan magnet |
| `SFX_04` | `16.400s` | `18.430s` | `sfx_micro_transition` (`349698`, CC0) | **Non-Literal Transition** | `vol=0.42`, `140–5000 Hz` | S3→S4 masuk mikro |
| `AMB_05` | `16.800s` | `34.000s` | `amb_micro_crystal` (`367480`, CC0) | **Non-Literal Ambience** | `vol=0.14`, `70–1400 Hz`, fade `1.2/2.2s` | S4–S5 mikrostruktur |
| `SFX_06` | `27.100s` | `31.500s` | `sfx_domain_shift` (`884397`, CC BY 4.0) | **Non-Literal Design** | `vol=0.22`, `220–4800 Hz`, fade `0.5/1.3s` | S5 rotasi domain |
| `SFX_07` | `33.300s` | `35.330s` | `sfx_micro_transition` reversed (`349698`, CC0) | **Non-Literal Transition** | `vol=0.38`, `180–5600 Hz`, `areverse` | S5→S6 kembali makro |
| `SFX_08a` | `40.700s` | `41.650s` | `foley_nail_slide` (`423662`, CC0) | Literal Foley | `vol=0.45`, `120–6800 Hz` | S6 luncuran pra-snap |
| `SFX_08b` | `41.580s` | `42.780s` | `foley_magnet_snap` (`259553`, CC0) | Literal Foley (Payoff) | `vol=0.72`, `110–8500 Hz` tepat frame `1872` | S6 kontak logam |
| `SFX_09a` | `46.200s` | `47.050s` | `foley_copper_tap` (`810185`, CC BY 4.0) | Literal Foley | `vol=0.44`, `highpass=150` | S7 tembaga (Cu) |
| `SFX_09b` | `47.400s` | `48.050s` | `foley_aluminum_tap` (`406261`, CC0) | Literal Foley | `vol=0.38`, `highpass=220` | S7 aluminium (Al) |
| `SFX_10` | `58.050s` | `59.650s` | `sfx_closing_chime` (`878249`, CC0) | Brand Identity | `vol=0.44`, `highpass=180`, fade out `0.7s` | S8 ekor tagline |
| `MUS_01` | `0.000s` | `60.000s` | `music_science` (`503244`, CC0) | Music Bed | `vol=0.26`, `65–6500 Hz`, `sidechaincompress` (`ratio=4.5`) | S1–S8 |
