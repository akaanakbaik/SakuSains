---
title: "Audio Cue Sheet — SakuSains Video 007"
date: 2026-12-06
tags:
  - sakusains
  - video-007
  - audio-cues
aliases:
  - Audio Cues Video 007
status: final-mixed-verified
---

# Audio Cue Sheet — SakuSains Video 007

- **Title:** Kenapa Makanan Terasa Hambar Saat Hidung Tersumbat?
- **Final Duration:** `52.0 detik` (`1560 frames` @ `30 FPS`, dalam target `50–55 detik`)
- **Narration File:** `public/audio/narration.mp3` (**Approved** — ElevenLabs V4 `51.148s`, terverifikasi dengar langsung)
- **Final Master File:** `public/audio/final-mix.mp3` (**Approved** — `-16.1 LUFS`, `LRA 3.4 LU`, `Peak -1.4 dBFS`, `48 kHz Stereo`, terverifikasi dengar langsung)
- **Music Direction:** Piano dokumenter hangat, tenang, mendukung rasa penasaran tanpa menutupi narasi
- **Standar Level `ALUR.md`:** SFX aksi, foley, dan transisi di-mix pada **`-8 dB` hingga `-12 dB`** relatif terhadap narasi agar **benar-benar terdengar jelas di speaker ponsel** (memperbaiki level terlalu pelan di Video 006). Aksen aktivasi saraf/molekul ditegaskan sebagai **sound design ilustratif non-diegetik**.

| Cue ID | Scene / Time | Layer | Sound Purpose | Source / Asset | Target Duration | License Status | Relative Mix Level & Fade |
|---|---|---|---|---|---:|---|---|
| `V01` | S1–S7 (`0.0s–52.5s`) | Narration | Penjelasan utama sains + tagline wajib terucap | ElevenLabs V4 manual (`voice.txt`) | `50–53s` | Pending (Owner) | Center, `highpass=80`, EQ kehadiran `+1.5 dB @ 3.2 kHz`, kompresi `2.4:1`, master `-16 LUFS` / `<= -1.0 dBTP` |
| `M01` | S1–S7 (`0.0s–52.5s`) | Music | Soundbed dokumenter hangat sepanjang cerita | `music_warm_ambient_freesound_379805.mp3` (`Andrewkn`, ID `379805`) | `52.5s` | Approved (CC0 1.0) | `-12 dB` di opening/outro, *sidechain-ducked* `6–8 dB` saat narasi bicara, fade-in `0.8s`, fade-out `1.6s` |
| `A01` | S1a (`0.8s–2.1s`) | Foley | Suara gigitan & kunyahan renyah saat menikmati makanan | `foley_bite_crunch_freesound_250106.mp3` (`phatcorns`, ID `250106`) | `1.3s` | Approved (CC0 1.0) | **`-9 dB`** (terdengar jelas), fade-in `0.05s`, fade-out `0.15s` |
| `A02` | S1b (`4.0s–5.8s`) & S6 (`38.2s–39.8s`) | Foley | Suara tarikan napas / hidung tersumbat saat flu | `foley_nose_sniff_freesound_652257.mp3` (`frenkfurth`, ID `652257`) | `1.8s` + `1.6s` | Approved (CC0 1.0) | **`-10 dB`**, fade-in `0.1s`, fade-out `0.25s`, sinkron dengan visual hidung tersumbat |
| `A03` | S2->S3 (`11.2s`) & S4->S5 (`29.2s`) | SFX | Transisi kamera sinematik masuk ke lidah 3D & naik ke otak 3D | `sfx_velvet_whoosh_freesound_877678.mp3` (`zenosounds`, ID `877678`) | `1.4s` × 2 | Approved (CC BY 4.0) | **`-10 dB`**, LPF lembut `5.5 kHz`, fade-in/out `0.15s` |
| `A04` | S4 (`19.4s–21.4s`) | SFX | Aliran udara halus mengikuti molekul aroma naik lewat jalur retronasal | `sfx_air_sweep_freesound_365155.mp3` (`original_sound`, ID `365155`) | `2.0s` | Approved (CC BY 3.0) | **`-10 dB`**, fade-in `0.2s`, fade-out `0.3s` |
| `A05` | S3 (`14.2s`), S4 (`25.8s`), S5 (`33.0s`) | Scientific Accent (Non-Diegetic) | Aksen aktivasi lembut saat 5 rasa dasar menyala, molekul menyentuh epitel, & sinyal menyatu di OFC | `sfx_activation_chime_freesound_878249.mp3` (`Qvantor`, ID `878249`) | `0.9s` × 3 | Approved (CC0 1.0) | **`-11 dB`** (ilustratif non-literal), fade-out halus `0.25s` |
| `A06` | S6 (`40.5s–40.9s`) | SFX | Benturan lembut teredam (*soft muffled impact*) saat lendir memblokir molekul aroma | `sfx_soft_impact_freesound_872227.mp3` (`KoimeMatsuchiya`, ID `872227`) | `0.43s` | Approved (CC0 1.0) | **`-8 dB`**, sinkron tepat pada frame blokade mukosa |

## Outstanding Audio Tasks
- [ ] Menunggu file `public/audio/narration.mp3` hasil generasi manual ElevenLabs V4 oleh pemilik proyek dari `videos/video-007/voice.txt`.
- [ ] Setelah `narration.mp3` tersedia: inspeksi `ffprobe` & dengar langsung, kalibrasi `shots.json` & `SUBTITLES` ke jeda bicara aktual, lakukan mastering `public/audio/final-mix.mp3` (`-16.0 LUFS` ±0.5 LU, Peak `<= -1.0 dBTP`), dan render final `output/kenapa-makanan-hambar-007.mp4`.
