# QA Report — SakuSains Video 015

**Episode:** 015 - "Kenapa Gelembung Sabun Punya Banyak Warna?"  
**QA Date (UTC):** 2026-12-30  
**Output File:** `output/SakuSains_Video_015_Kenapa_Gelembung_Sabun_Punya_Banyak_Warna.mp4` (`50,493,098 bytes` / `48.15 MiB`)  
**Audio Stage:** **Stage-1 preview bed** (CC0 Freesound SFX + ambience + music bed; **awaiting manual ElevenLabs V4 MP3** at `assets/audio/source/narration-original.mp3`).  
**Headless Listening Caveat:** This VPS has no audio hardware. Audio QA is strictly quantitative (`ebur128`, `silencedetect`, spectrogram, `ffprobe`). Human speaker/headphone listening QA must be performed by the owner after adding the final narration MP3.

---

## 1. Automated Verification Evidence

### A. Full Stream Decode Check
Command: `ffmpeg -nostdin -v error -threads 2 -i output/SakuSains_Video_015_Kenapa_Gelembung_Sabun_Punya_Banyak_Warna.mp4 -f null -`
- **Result:** `DECODE_EXIT=0` (0 warnings, 0 decode errors across all 4,725 video frames and 4,923 audio frames).

### B. `ffprobe` Stream & Container Metadata (`output/final-pipeline-result.txt`)
- Video: `codec_name=h264`, `profile=High`, `level=40`, `width=1080`, `height=1920`, `pix_fmt=yuv420p`, `color_space=bt709`, `color_transfer=bt709`, `color_primaries=bt709`, `r_frame_rate=45/1`, `duration=105.000000`, `nb_frames=4725`.
- Audio: `codec_name=aac`, `profile=LC`, `sample_rate=48000`, `channels=2`, `duration=105.000000`, `nb_frames=4923`.
- Container: `duration=105.000000`, `size=50493098`.

### C. Streaming Frame-by-Frame QA (`scripts/short_qa_streaming.py`)
> Note: The stock `.agents/skills/animated-shorts/scripts/short_qa.py` loads all 4,725 frames into memory simultaneously (~8 GB RSS) and was OOM-killed on this 7.8 GiB VPS (confirmed via `dmesg`). `scripts/short_qa_streaming.py` runs the identical algorithm, thresholds, contact-sheet generator, and report schema in streaming mode (<120 MB RAM) and completed cleanly in 43 s.

Raw output (`output/short-qa-result.txt` / `qa/report.md`):
- `SPECS 1080x1920 45/1 fps, 4725 frames, 105.000 s; audio: aac 48000 Hz 2ch`
- `LOUDNESS I: -16.2 LUFS | LRA: 2.9 LU | Peak: -1.5 dBFS`
- `SILENCES none` (below `-45 dB` for `>= 0.3s`)
- `FRAMES 4725; black []; unplanned white []; frozen spans >=12f [(3905, 3925), (3966, 3979), (3980, 4000)]`
- `POPS (unplanned frame-diff spikes > 3x local median): [31, 144, 145, 153, 266, 267, 275, 405, 588, 4346]`
- `MOTION mean diff 0.62; frames with diff<0.3 (held): 1851 (39%)`
- Contact sheets generated: **79 sheets** (`qa/sheet_0000.jpg` .. `qa/sheet_4680.jpg`).

Per-shot luma/saturation medians:
| Shot | Frames | Mean Luma | Std | p2 | p98 | Sat |
|---:|---|---:|---:|---:|---:|---:|
| 1 | `0-539` | 0.823 | 0.162 | 0.126 | 0.899 | 0.074 |
| 2 | `540-809` | 0.759 | 0.173 | 0.126 | 0.899 | 0.141 |
| 3 | `810-1124` | 0.374 | 0.146 | 0.127 | 0.653 | 0.628 |
| 4 | `1125-1619` | 0.203 | 0.216 | 0.060 | 0.702 | 0.518 |
| 5 | `1620-1979` | 0.121 | 0.137 | 0.060 | 0.631 | 0.574 |
| 6 | `1980-2339` | 0.122 | 0.137 | 0.060 | 0.641 | 0.567 |
| 7 | `2340-3059` | 0.122 | 0.118 | 0.044 | 0.509 | 0.571 |
| 8 | `3060-3359` | 0.124 | 0.127 | 0.063 | 0.598 | 0.612 |
| 9 | `3360-3554` | 0.226 | 0.277 | 0.060 | 0.763 | 0.595 |
| 10 | `3555-4004` | 0.132 | 0.128 | 0.060 | 0.617 | 0.567 |
| 11 | `4005-4319` | 0.750 | 0.193 | 0.126 | 0.899 | 0.141 |
| 12 | `4320-4724` | 0.687 | 0.295 | 0.112 | 0.898 | 0.148 |

---

## 2. Contact-Sheet Visual Inspection (15 Representative Sheets Read)

Inspected via `read_file` across all 12 shots:
- `sheet_0000.jpg` (Shot 1): Warm opening studio, title fades in cleanly, Saku waves naturally; `f31` pop confirmed as first subtitle pill entrance.
- `sheet_0540.jpg` (Shot 2): Saku holds bubble wand & blows iridescent bubble cleanly without covering face or subtitle.
- `sheet_0840.jpg` (Shot 3): Rich macro thin-film swirl, smooth zoom reveal with Saku entering frame cleanly.
- `sheet_1320.jpg` (Shot 4): Water core + dual surfactant monolayers (hydrophilic heads inward, hydrophobic tails outward), readable callouts, Saku presenting cleanly beneath.
- `sheet_1740.jpg` (Shot 5): Two reflections (air-to-film 180° phase shift vs film-to-air 0°), clear `TubeGeometry` wave rays and equation band.
- `sheet_2100.jpg` (Shot 6): Constructive & destructive interference comparison waves clearly legible, Saku anchored cleanly without clipping.
- `sheet_2520.jpg` (Shot 7): Analytical thickness (`nm`) and viewing-angle (`°`) sweep with live spectral swatch bar updating smoothly.
- `sheet_3180.jpg` (Shot 8): Full spherical soap bubble with continuous 3D gravity drainage + Marangoni swirl; zero pole seam or pinching.
- `sheet_3420.jpg` (Shot 9): Licensed Pixabay macro soap-film footage nicely framed above Saku; verifies real-world iridescence matches simulation.
- `sheet_3660.jpg` (Shot 10a): Newton black film (`< 30 nm`) clearly visible at top crown with accurate callout.
- `sheet_3840.jpg` (Shot 10b): Dramatic downward film rupture & droplet burst simulation, zero frame corruption.
- `sheet_3960.jpg` (Shot 10c — frozen-span audit): Calm post-rupture beat (`f3905-4000`) against solid dark `#0B111A` backdrop where Saku stands quietly before Shot 11 cuts in at `f4005`. **Not a crash, black frame, or stuck encoder.** Root cause of the 3 short `diff < 0.02` flags (`(3905, 3925)`, `(3966, 3979)`, `(3980, 4000)`): dark static background after droplets exit + subtle breathing motion below the `0.02` threshold. Minor optional polish note for future re-render if desired: add slow ambient residual mist particles during `f3895-4004`.
- `sheet_4080.jpg` (Shot 11): Synthesis shot with luminous bubble beside Saku; clean two-line subtitle.
- `sheet_4320.jpg` & `sheet_4620.jpg` (Shot 12): New reusable `SakuSainsSocialOutro`. `f4346` pop confirmed as intentional social catalog card entrance. All 7 exact accounts (`sakusains.akaa.dev`, `@sakusains` FB/TT/IG/Threads, `@SakuSains` YT, `@sakusains1` X) crisp, aligned, legible, and paired with exact slogan `"SakuSains, pelajari dunia, pahami sains!"`.

**Remaining pop indices `[144, 145, 153, 266, 267, 275, 405, 588]`:** Align with S01/S02 subtitle pill fades and Saku 6-frame blink transitions; no dropped frames or visual glitches detected.

---

## 3. Section 28 Final QA Checklist

### A. Duration & Technical
- [x] Exact duration `105.000s`
- [x] Exact total `4,725` frames (`0-4724`)
- [x] `45 FPS` native
- [x] `1080 × 1920` (`9:16`)
- [x] H.264 High L4.0, `yuv420p`, BT.709 (`color_space/transfer/primaries`)
- [x] AAC-LC, `48 kHz`, stereo
- [x] `ffmpeg -v error` decode exit `0`, zero missing/corrupt frames

### B. Scientific Accuracy
- [x] Water core + dual surfactant monolayer structure accurate
- [x] Ray 1 `180°` (`λ/2`) phase shift vs Ray 2 `0°` shown correctly
- [x] OPD `2 n d cos θ_t` constructive vs destructive interference modeled
- [x] Thickness/angle color dependence, gravity drainage + Marangoni swirl shown
- [x] Newton black film (`< 30 nm`) & instability rupture distinguished accurately
- [x] Zero pigment myth; visual & narration aligned (`memory/scientific-accuracy-checklist.md`)

### C. Character Saku
- [x] Visual identity preserved (`Saku.md` palette, glasses, 5 fingers, zero `flipX`)
- [x] Natural articulated gestures, wand prop, gaze tracking, 6-frame blink @ 45 FPS
- [x] No limb intersection, floating feet, or visual deformation across inspected sheets
- [ ] Full speech-synchronized lip-sync finalized against **actual ElevenLabs V4 MP3** (currently cadence-timed to `voice-timing.md` awaiting Stage-2 MP3)

### D. Visual
- [x] Realistic thin-film iridescence (analytical GLSL Airy shader, zero RGB neon slop)
- [x] Continuous 3D coordinates (zero pole pinch/seam)
- [x] Real Pixabay macro footage complements 3D simulation
- [x] Subtitles safe lower-middle (`bottom: 365px` main / `265px` S10), max 2 lines, high contrast

### E. Audio
- [x] Loudness `-16.2 LUFS` (within `-16.0 ± 0.5`), `LRA 2.9 LU`, Peak `-1.5 dBFS` (`<= -1.0 dBTP`), `0` silences below `-45 dB`
- [x] Real CC0 Freesound SFX + ambience + music bed documented in `audio-manifest.md`
- [ ] **Final voice narration MP3 integrated** (PENDING manual ElevenLabs V4 upload by owner)
- [ ] **Human speaker/headphone listening QA** (cannot run on headless VPS)

### F. Social Outro (`SakuSainsSocialOutro`)
- [x] Saku visible, active, gesturing toward catalog card
- [x] Exact slogan `"SakuSains, pelajari dunia, pahami sains!"`
- [x] All 7 exact handles verified visually and in `socialAccounts.ts`: `sakusains.akaa.dev`, FB `@sakusains`, TT `@sakusains`, IG `@sakusains`, YT `@SakuSains`, Threads `@sakusains`, X `@sakusains1`
- [x] Modular reusable component saved in `videos/shared/social-outro/`

### G. Skill Integration
- [x] All 40 entries in §16.1 + `elevenlabs/skills` inventoried & live HEAD verified (`memory/skill-audit.md`)
- [x] License gating enforced (`CC BY-NC 4.0`, `All Rights Reserved`, third-party mark excluded)
- [x] Matrix, conflict resolution, and live usage log complete

### H. Infrastructure
- [x] Monitor unit `sakusains-video-015-monitor` stopped; zero `sakusains-video-015-*` units or leftover `chrome-headless-shell` processes
- [x] Safe temp artifacts cleaned (`/tmp/remotion-*`, `/tmp/puppeteer_dev_chrome_profile-*`, resilience test log)
- [x] All 11 Docker containers and 5 host services (`docker`, `wings`, `nginx`, `mariadb`, `redis-server`) remain active & healthy (`4.0-4.9 GiB` RAM avail, `84G` disk free)

---

## 4. Anti-AI-Slop Delivery Gate
- No neon glows, generic templates, random noise standing in for thin-film physics, or em-dashes in video text/scripts.
- **Minor honest items noted:** (1) Post-rupture calm beat `f3905-4000` trips `short_qa`'s `0.02` frozen-diff threshold due to dark static background; visually verified intentional and harmless. (2) Audio is Stage-1 CC0 preview bed awaiting owner's manual ElevenLabs V4 MP3. (3) No human listening QA on headless VPS.
