# Audio Design - SakuSains Video 015 (FINAL VOICED)

**Master Format:** `48 kHz`, Stereo (`2ch`), `AAC-LC 192 kbps` (video mux), `MP3 192 kbps` (`public/audio/final-mix.mp3`), `105.000s` exact.  
**Measured Final Output:** **`-16.3 LUFS`**, **`LRA 3.0 LU`**, **Peak `-1.7 dBFS` MP3 / `-1.3 dBFS` AAC**, `0` mid-video silences (clean `0.308s` cold opening lead-in).

## Layer Hierarchy (Final Locked Sync)
| Layer | Role | Timing / Placement | Literal vs Non-Literal | Gain / Ducking |
|---|---|---|---|---|
| **Narration (`narration-original.mp3`)** | Center focal voice (ElevenLabs V4) | 11 silence-midpoint slices (`0.350-103.269s`, `time_stretch = 1.000`) | Literal voice | `volume=1.18` anchor (`sidechaincompress` trigger) |
| **Ambience (`amb_room_tone`)** | Warm daylight room continuity | `0-22.5s`, `91.5-105.0s` | Literal environment | Gently ducked (`ratio=2.4`) under voice |
| **Bubble Blow (`foley_bubble_blow`)** | Saku blowing bubble wand (S02) | `15.20s` | Literal foley | In non-pop SFX bed |
| **Water Ripple (`sfx_water_ripple`)** | Liquid film texture (S03, S07) | `22.50s`, `67.50s` | Literal liquid foley | Smooth low-mid texture |
| **Soft Whoosh (`sfx_whoosh_soft`)** | Selective scale transitions only | `22.15s`, `27.95s`, `67.10s`, `91.60s` | Stylized transition | Used sparingly (4 times, NOT every cut) |
| **Glass Harmonic (`sfx_glass_harmonic`)** | Optical wave / interference accent | `38.65s`, `62.20s` | Non-literal stylized | Soft, airy, low-passed |
| **Bubble Pop (`sfx_bubble_pop` + alt)** | Exact S08 rupture (`f = 4068`) | **`90.400s`** (`+0.042s` micro-drop) | Literal foley | **Un-crushed** prominent payoff right on `"dan pecah!"` |
| **Closing Chime (`sfx_chime_outro`)** | Social outro reveal & end accent | `99.65s`, `103.05s` | Stylized brand sting | **Un-crushed** warm resolve tail |
| **Music (`music_doc_ambient`)** | Warm documentary underscore | `0-105.0s` (`1.0s` in, `2.8s` out) | Non-literal underscore | Sidechain-ducked (`threshold=0.025, ratio=5.0`) |

## Listening Verification Note
Three segments (`0-26s`, `60-94s`, `94-105s`) of `public/audio/final-mix.mp3` were audited directly via multimodal audio review alongside `qa/audio-spectrogram.png` (`ebur128`, `silencedetect`). Speech is clear, ducking is smooth, zero splice clicks were heard, and the bubble POP lands cleanly on `"dan pecah!"`. Final playback on the owner's phone/speakers is still recommended prior to public upload.
