# QA Report - SakuSains Video 015 (FINAL VOICED)

**Episode:** 015 - "Kenapa Gelembung Sabun Punya Banyak Warna?"  
**QA Date (UTC):** 2026-12-30  
**Output File:** `output/SakuSains_Video_015_Kenapa_Gelembung_Sabun_Punya_Banyak_Warna.mp4` (`54,201,021 bytes` / `51.69 MiB`)  
**Audio Stage:** **FINAL VOICED MASTER (ElevenLabs V4)** - `Afri - Young Social Media Creator_pvc_s50_sim75_v4.mp3` (`100.519s`, `time_stretch = 1.000`, 11 silence-midpoint slices placed cleanly into `105.000s`, POP locked to `"pecah!"` at `90.400s` / `frame 4068`).  
**Listening QA Note:** Three segments (`0-26s`, `60-94s`, `94-105s`) of `public/audio/final-mix.mp3` were audited directly via multimodal audio inspection (clear speech, smooth ducking, zero splice clicks, exact POP alignment on `"dan pecah!"`, clean chime outro). Final playback on the owner's phone/speakers is still recommended prior to platform upload.

---

## 1. Automated Verification Evidence

### A. Full Stream Decode Check
- `DECODE_EXIT=0` (0 warnings, 0 errors across all 4,725 video frames and 4,923 audio frames).

### B. `ffprobe` Metadata (`output/final-pipeline-result.txt`)
- Video: `h264 High L4.0`, `1080x1920`, `yuv420p`, `bt709` (`color_space`, `color_primaries`, `color_transfer`), `45/1 FPS`, `duration=105.000000`, `nb_frames=4725`.
- Audio: `aac LC`, `48000 Hz`, `2ch`, `duration=105.000000`, `nb_frames=4923`.
- Container: `duration=105.000000`, `size=54201021` (`51.69 MiB`).

### C. Streaming Frame-by-Frame QA (`output/short-qa-result.txt`)
- `SPECS 1080x1920 45/1 fps, 4725 frames, 105.000 s; audio: aac 48000 Hz 2ch`
- `LOUDNESS I: -16.3 LUFS | LRA: 3.0 LU | Peak: -1.3 dBFS`
- `SILENCES silence_start: 0; silence_end: 0.308146 | silence_duration: 0.308146` *(clean 0.31s cold opening lead-in before `"Halo, Sobat Sains!"` at `0.350s`; zero mid-video silences)*
- `FRAMES 4725; black []; unplanned white []; frozen spans >=12f []` *(ZERO black frames, ZERO unplanned white frames, ZERO frozen spans!)*
- `POPS (unplanned frame-diff spikes > 3x local median): [17, 206, 207, 208, 221, 222, 223, 432, 433, 434, 447, 448, 680, 4280]`
- `MOTION mean diff 0.69; frames with diff<0.3 (held): 1392 (29%)`
- Contact sheets generated: **79** (`qa/sheet_0000.jpg` .. `qa/sheet_4680.jpg`).

### D. Per-Shot Luma & Saturation Medians
| Shot | Frames | Mean Luma | Std | p2 | p98 | Sat |
|---:|---|---:|---:|---:|---:|---:|
| 1 | `0-609` | 0.817 | 0.173 | 0.126 | 0.899 | 0.075 |
| 2 | `610-1004` | 0.764 | 0.182 | 0.126 | 0.899 | 0.134 |
| 3 | `1005-1264` | 0.366 | 0.148 | 0.095 | 0.651 | 0.628 |
| 4 | `1265-1739` | 0.199 | 0.214 | 0.060 | 0.707 | 0.519 |
| 5 | `1740-2104` | 0.117 | 0.132 | 0.060 | 0.631 | 0.576 |
| 6 | `2105-2799` | 0.122 | 0.137 | 0.060 | 0.635 | 0.566 |
| 7 | `2800-3024` | 0.119 | 0.116 | 0.044 | 0.480 | 0.569 |
| 8 | `3025-3259` | 0.121 | 0.126 | 0.063 | 0.593 | 0.618 |
| 9 | `3260-3439` | 0.224 | 0.276 | 0.060 | 0.762 | 0.595 |
| 10 | `3440-4129` | 0.137 | 0.132 | 0.062 | 0.637 | 0.567 |
| 11 | `4130-4479` | 0.746 | 0.197 | 0.126 | 0.899 | 0.140 |
| 12 | `4480-4724` | 0.687 | 0.296 | 0.112 | 0.898 | 0.148 |

---

## 2. Contact-Sheet Visual Inspection (14 Representative Final Sheets)
Inspected across all 12 shots: `sheet_0000.jpg`, `sheet_0660.jpg`, `sheet_1020.jpg`, `sheet_1320.jpg`, `sheet_1800.jpg`, `sheet_2220.jpg`, `sheet_2880.jpg`, `sheet_3120.jpg`, `sheet_3300.jpg`, `sheet_3660.jpg`, `sheet_4020.jpg`, `sheet_4200.jpg`, `sheet_4500.jpg`, `sheet_4680.jpg`.
- **S01-S02 (`sheet_0000`, `sheet_0660`):** Warm studio opening, subtitle fades match speech start (`f16`), Saku holds wand and blows iridescent bubble cleanly without covering face.
- **S03 (`sheet_1020`):** Real Pixabay macro film swirl + smooth Saku entry.
- **S04 (`sheet_1320`):** Water core + dual surfactant monolayers with readable callouts.
- **S05-S06 (`sheet_1800`, `sheet_2220`, `sheet_2880`):** Two-reflection `TubeGeometry` rays, `λ/2` phase inversion, constructive/destructive cards, and smooth `125nm -> 760nm` Airy sweep (`5.0s`).
- **S07 (`sheet_3120`, `sheet_3300`):** Seamless spherical gravity drainage + Marangoni swirl paired with real macro footage.
- **S08 (`sheet_3660`, `sheet_4020`):** Newton black film (`< 30 nm`) peaks cleanly before exact **frame `4068` (`90.400s`) POP rupture** right on `"dan pecah!"` with active droplet burst until `f4129` (eliminating all prior Stage-1 frozen spans).
- **S09-S10 (`sheet_4200`, `sheet_4500`, `sheet_4680`):** Luminous synthesis bubble and compact `5.44s` reusable `SakuSainsSocialOutro` with amber highlight sweeping all 7 exact accounts (`sakusains.akaa.dev`, FB/TT/IG/Threads `@sakusains`, YT `@SakuSains`, X `@sakusains1`) and exact slogan `"SakuSains, pelajari dunia, pahami sains!"`.
- **Pop Indices Audit:** `[17, 206-208, 221-223, 432-434, 447-448, 680, 4280]` correspond strictly to clean subtitle pill fades (`f16`, `f211`, `f220`, `f437`, `f446`, `f4279`) and S02 bubble growth (`f680`).

---

## 3. Section 28 Final Checklist
- **A. Technical:** [x] `105.000s`, `4,725f`, `45 FPS`, `1080×1920`, H.264 High L4.0, `yuv420p`, BT.709, AAC-LC `48 kHz` stereo, `DECODE_EXIT=0`.
- **B. Science:** [x] Accurate thin-film interference (`n ≈ 1.33`, surfactant bilayer, `λ/2` shift, `2nd cos θ`, drainage + Marangoni, `< 30 nm` Newton black film, zero pigment myth).
- **C. Character Saku:** [x] Identity preserved, articulated gestures, wand prop, 6-frame blink @ 45 FPS, **36 exact voice-locked lip-sync spans (`SPEECH_SPANS`)**.
- **D. Visual:** [x] Analytical GLSL Airy shader, continuous 3D coordinates, licensed macro footage, safe 2-line subtitles.
- **E. Audio:** [x] ElevenLabs V4 MP3 integrated (`time_stretch = 1.000`), dual sidechain ducking, `-16.3 LUFS`, `LRA 3.0 LU`, Peak `-1.3 dBFS`, POP locked to `f4068`, zero mid-video silences, multimodal audio audit completed.
- **F. Social Outro:** [x] Exact slogan & all 7 exact accounts readable; reusable component in `videos/shared/social-outro/`.
- **G. Skill Integration:** [x] 40 §16.1 entries + `elevenlabs/skills` audited, license-gated, integrated, and logged.
- **H. Infrastructure:** [x] Monitor stopped, temp cleaned, 11 Docker containers + 5 services healthy (`3.0 GiB` RAM avail, `84G` disk free).
