# Audio Design — SakuSains Video 015

**Master Format:** `48 kHz`, Stereo (`2ch`), `AAC-LC 192 kbps` (video mux), `MP3 192 kbps` (`public/audio/final-mix.mp3`), `105.000s` exact.  
**Loudness Target:** `-16.0 ± 0.5 LUFS`, `LRA 2–6 LU`, True Peak `<= -1.5 dBTP`.

## Layer Hierarchy
| Layer | Role | Timing / Placement | Literal vs Non-Literal | Preview Gain / Ducking |
|---|---|---|---|---|
| **Narration (Pending MP3)** | Center focal voice | `assets/audio/source/narration-original.mp3` | Literal human voice | `0 dB` anchor (`sidechaincompress` trigger) |
| **Ambience (`amb_room_tone`)** | Warm daylight room continuity | `0–18.5s`, `88.5–105.0s` | Literal environment | Gentle `-18 dB` floor |
| **Bubble Blow (`foley_bubble_blow`)** | Saku blowing bubble wand (S02) | `13.2s` | Literal foley | Clear accent |
| **Water Ripple (`sfx_water_ripple`)** | Liquid film texture (S03, S07) | `18.6s`, `69.0s` | Literal liquid foley | Smooth low-mid texture |
| **Soft Whoosh (`sfx_whoosh_soft`)** | Selective scale transitions only | `17.9s`, `24.8s`, `67.9s`, `88.9s` | Stylized transition | Used sparingly (4 times, NOT every cut) |
| **Glass Harmonic (`sfx_glass_harmonic`)** | Optical wave / interference accent | `36.4s`, `52.8s` | **Non-literal / stylized design** | Soft, airy, low-passed |
| **Bubble Pop (`sfx_bubble_pop` + alt)** | Exact S08 rupture (`f = 3840`) | `85.33s` (`+0.04s` micro-drop) | Literal foley | Prominent crisp payoff |
| **Closing Chime (`sfx_chime_outro`)** | Social outro reveal & end accent | `96.4s`, `103.1s` | Stylized brand sting | Bright warm tail |
| **Music (`music_doc_ambient`)** | Warm documentary underscore | `0–105.0s` (`1.2s` in, `2.6s` out) | Non-literal underscore | Sidechain-ducked under narration in `--mode final` |

## Honest Headless Listening QA Note
This production runs on a headless Linux VPS without physical speakers or headphones. Audio quality is verified quantitatively via FFmpeg `ebur128=peak=true`, `silencedetect`, duration checks, and visual inspection of `qa/audio-spectrogram.png`. **Final human listening check** on phone speaker & headphones is recommended after the owner supplies the manual ElevenLabs V4 MP3.
