# Final Production Report — SakuSains Video 015

## A. Executive Summary
- **Title:** Kenapa Gelembung Sabun Punya Banyak Warna?
- **Production Status:** **Stage-1 Complete & Verified (awaiting manual ElevenLabs V4 MP3 for final voiced audio)**
- **Output MP4:** `/root/sakusains/SakuSains/videos/video-015/output/SakuSains_Video_015_Kenapa_Gelembung_Sabun_Punya_Banyak_Warna.mp4` (`50,493,098 bytes` / `48.15 MiB`)
- **Verified Specs (`ffprobe`):** `1080 × 1920` (`9:16`), `45/1 FPS`, `4,725` frames, `105.000 s`, H.264 High L4.0, `yuv420p`, BT.709, AAC-LC `48 kHz` stereo.
- **Audio Status:** Stage-1 CC0 Freesound SFX + ambience + music bed (`-16.2 LUFS`, `LRA 2.9 LU`, Peak `-1.5 dBFS`, `0` silences). **Not uploaded to OwsCDN** because final voiceover must be exported manually by the owner from ElevenLabs V4 using `voice.txt`.
- **Stage-2 Upgrade Time:** `< 30 seconds` (`npm run audio:final` + `ffmpeg -c:v copy` remux; no 4,725-frame re-render needed).

## B. Scientific Research
- **Core Mechanism:** Thin-film interference in a soap film (`n ≈ 1.33`, water core hundreds of nanometers thick sandwiched by two surfactant monolayers with hydrophilic heads inward and hydrophobic tails outward).
- **Optical Path & Phase:** Ray 1 reflecting at the air-to-film boundary undergoes a `180°` (`λ/2`) phase shift; Ray 2 reflecting at the film-to-air boundary undergoes `0°`. Optical path difference `2 n d cos θ_t` determines constructive vs destructive interference per wavelength.
- **Color Evolution & Rupture:** Gravity drainage, airflow, and Marangoni surface-tension effects continuously alter local thickness (`d`). Below ~`30 nm` near the crown, destructive interference across visible wavelengths forms a **Newton black film** before evaporation/perturbation ruptures the bubble.
- **Primary Sources:** OpenStax University Physics Vol. 3 Ch. 3.4, HyperPhysics, Cyril Isenberg (*The Science of Soap Films and Soap Bubbles*), UNSW physics references, APS PRL / AIP PoF literature (full URLs and limitations in `memory/research.md` and `memory/scientific-accuracy-checklist.md`).

## C. Skill Audit & Integration
- **Inventory Scope:** 40 entries from §16.1 (`#3` & `#40` deduplicated to 39 unique) + `elevenlabs/skills` = **40 unique repos evaluated** (`memory/skill-audit.md`).
- **Live Checkout:** `emilkowalski/skills` (`3ee2f065be`, MIT) cloned read-only into `memory/external-audit/emilkowalski-skills/`. Zero global skill overwrites.
- **Deeply Studied Directly in Session:** `emilkowalski/skills` (10 skills + 2 cheatsheets), `superior-skills` (16/20 + `AGENTS.md`), `antislop` (all 6), `open-3d-skills` (4 files), `motion-design-skill` (2), `naltech-motion-skills` (5), `remotion-skills`, `claude-remotion-skill`, `animated-shorts`, `claude-shorts`, `taste-skill` (3), `motion-graphics` (2), `claude-animation-skills` (3), `gsap-skills`, `blender-skills`, `anthropics/skills` (2), `obsidian-skills`, `elevenlabs-skills`.
- **Blocked / Excluded (Honesty & Compliance):**
  - Unreachable (HTTP 404): `ghost-editor`, `threejs-skills`.
  - License / Brand Restrictions (NOT installed, NOT copied): `Imbad0202/academic-research-skills` (`CC BY-NC 4.0`), `mattypark/Motion-graphics-skill` (`All Rights Reserved`), `fxrnands/kisalora-animation` (mandatory third-party mark).
  - Incompatible on VPS (metadata only): `fframes` (no Rust), `openfilm` (no GUI), `MotionClone` (no CUDA GPU), `gflow-cli` (external paid/auth API).
- **Conflict Resolution & Proof:** Logged in `memory/skill-conflict-resolution.md`, `memory/skill-integration-matrix.md`, and `memory/skill-usage-log.md`.

## D. Implementation Architecture
- **Three.js & GLSL:** Single-pass analytical Airy `ThinFilmBubbleShader.ts` (avoiding expensive multi-pass transmission on CPU SwiftShader), continuous `normalize(vLocalPos)` 3D coordinates (eliminating spherical pole pinch/seams), 3D `TubeGeometry` wave rays (`WaveInterferenceScene3D.tsx`), live `nm`/angle sweep (`ThicknessSweepScene3D.tsx`), surfactant bilayer (`FilmCrossSectionScene3D.tsx`), macro bubble + rupture (`SoapBubbleMacroScene3D.tsx`).
- **2D Graphics & Character:** Crisp SVG callouts (`OpticalDiagrams2D.tsx`), articulated Saku rig (`SakuCharacter.tsx` + `sakuMotion.ts` with wand prop, gaze shift, 6-frame blink @ 45 FPS, speech-cadence mouth), safe two-line subtitle bar (`SubtitleBar.tsx`).
- **Reusable Social Outro (`SakuSainsSocialOutro`):** Canonical source in `/root/sakusains/SakuSains/videos/shared/social-outro/`, hermetically vendored copy in `src/components/social-outro/`. Displays exact slogan `"SakuSains, pelajari dunia, pahami sains!"` and all 7 exact accounts (`sakusains.akaa.dev`, FB `@sakusains`, TT `@sakusains`, IG `@sakusains`, YT `@SakuSains`, Threads `@sakusains`, X `@sakusains1`).
- **Assets & Dependencies:** 3 licensed Pixabay visual assets, 9 Freesound CC0 audio files, `npm ci` lockfile parity (`201` packages).

## E. Rendering Performance
- **Pipeline:** Detached PID-1 `systemd-run` (`sakusains-video-015-final.service`, `nice 19`, `ionice idle`, `concurrency=1`, 12 resumable chunks). Survived an Agy server restart cleanly with zero lost frames.
- **Wall-Clock Duration:** `02:48:34Z` to `04:31:01Z` (`6,147s` = `1h 42m 27s` across 12 chunks, plus ~`2m` concat/mux). Slowest chunk: `chunk_3` (`f1125-1619`, surfactant bilayer, `2,080s`). Fastest: `chunk_11` (`f4320-4724`, social outro, `56s`).
- **Encoding:** `libx264` CRF 16, High L4.0, average video bitrate `3,637.27 kbps`, `48.15 MiB` final file.
- **Render-Time Resource Footprint (`resource-monitor.log`, `02:48:34Z-04:33:00Z`, `n=103`):**
  - RAM available: `min 2,621 MiB`, `avg 3,272.1 MiB`, `max 3,608 MiB` (comfortably above `1.2 GiB` target).
  - CPU busy: `min 12%`, `avg 50.6%`, `max 66%` (right inside `50-70%` target).
  - Swap used: `3,228-3,252 MiB` (stable).
  - Load 1m: `min 0.18`, `avg 2.78`, `max 5.17`.
- **Failures & Fixes:** Initial trailing `short_qa.py` call failed with `KeyError: 'a'` (fixed `shots.json` schema). Later stock `short_qa.py` run was OOM-killed trying to allocate ~`8 GB` for 4,725 frames (fixed by writing constant-memory `scripts/short_qa_streaming.py`, <120 MB RAM, completed in `43s`).

## F. QA Summary & Honest Gaps
- **Passed:** `ffmpeg -v error` decode exit `0`; exact `ffprobe` metadata (`1080×1920`, `45/1`, `4,725f`, `105.000s`, BT.709, AAC-LC `48 kHz` stereo); `0` black frames; `0` unplanned white frames; `0` silences below `-45 dB`; `-16.2 LUFS` / Peak `-1.5 dBFS`; 79 contact sheets generated and 15 key sheets inspected visually across all 12 shots (`qa-report.md`).
- **Explained Non-Defect Findings:**
  - `frozen spans [(3905, 3925), (3966, 3979), (3980, 4000)]`: Calm post-rupture beat on solid dark `#0B111A` backdrop (`sheet_3960.jpg`) before S11 cuts in at `f4005`; not a crash or stuck encoder.
  - `POPS [31, 144, 145, 153, 266, 267, 275, 405, 588, 4346]`: Verified subtitle entrances (`f31`), card slide-in (`f4346`), and Saku blinks/subtitle transitions.
- **Honest Unverified / Pending Items:**
  - Final spoken voiceover MP3 from ElevenLabs V4 manual UI is **pending owner upload**.
  - Human speaker/headphone listening QA **cannot be run on a headless VPS**.
  - An unrelated post-render RAM spike (`avail=208Mi` at `05:36:32Z`, `chrome=0`) preceded a server restart at `05:37Z`; it did not affect the completed MP4.

## G. Infrastructure & Restoration
- **Before (Baseline `02:32Z`):** `3,473-3,529 MiB` RAM avail, `84G` disk avail (`44%`), CPU avg busy `5.3%`, 11 Docker containers, 5 services active.
- **During Render (`02:48Z-04:33Z`):** `2,621-3,608 MiB` RAM avail, `84G` disk avail (`45%`), CPU avg busy `50.6%`.
- **After Restoration (`06:12Z-06:14Z`):** `4.0-4.9 GiB` RAM avail, `84G` disk avail (`45%`), zero `sakusains-video-015-*` units, zero lingering `chrome-headless-shell` processes, safe temp files cleaned (`/tmp/remotion-*`, `/tmp/puppeteer_dev_chrome_profile-*`, resilience test log). All 11 Docker containers and 5 core services (`docker`, `wings`, `nginx`, `mariadb`, `redis-server`) verified `active`/healthy.
- **Worker & Telegram:** PID-1 systemd worker resilience tested and proven in production (survived restart). Telegram bot `@aka_asistenbot` verified without secret exposure (milestone msgs `2410-2414` + detached render alerts + final `COMPLETE` alert).
- **Agy Persistence Note:** Current interactive Agy session runs on SSH `pts/0` (preserved untouched); detached render workers run independently under PID-1 `system.slice`.
