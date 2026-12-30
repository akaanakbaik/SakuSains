# SakuSains Video 015 — Kenapa Gelembung Sabun Punya Banyak Warna?

Scientific cinematic vertical documentary explaining thin-film interference in soap bubbles, hosted by Saku.

## Technical Specifications (Verified via `ffprobe`)
- **Duration:** `105.000 s` (`1m 45s`)
- **Frame Rate:** `45 FPS` native (`4,725` frames, `0-4724`)
- **Resolution / Aspect:** `1080 × 1920` (`9:16`)
- **Video:** H.264 High L4.0, `yuv420p`, BT.709, `+faststart` (`48.15 MiB`)
- **Audio:** AAC-LC, `48 kHz`, stereo, `-16.2 LUFS`, `LRA 2.9 LU`, Peak `-1.5 dBFS`
- **Current Output:** `output/SakuSains_Video_015_Kenapa_Gelembung_Sabun_Punya_Banyak_Warna.mp4`
- **Audio Stage:** **Stage-1 preview bed** (CC0 Freesound SFX + ambience + music bed; awaiting owner's manual ElevenLabs V4 MP3). Do **not** upload to OwsCDN as final published output until Stage 2 voice integration is done.

## Stage-2 ElevenLabs V4 Voice Integration (No Full Re-Render Needed!)
Because the full 4,725-frame video is already rendered cleanly at 105.000s, adding your final voiceover takes under 30 seconds:
1. Copy the entire contents of `voice.txt` into the **ElevenLabs V4** manual web UI.
2. Export the narration MP3 and save it to:
   ```text
   /root/sakusains/SakuSains/videos/video-015/assets/audio/source/narration-original.mp3
   ```
3. Mix voice + ducked SFX/ambience/music to `-16 LUFS`:
   ```bash
   cd /root/sakusains/SakuSains/videos/video-015
   npm run audio:final
   ```
4. Remux the final audio onto the already-rendered video stream without re-rendering frames:
   ```bash
   ffmpeg -y -i output/SakuSains_Video_015_Kenapa_Gelembung_Sabun_Punya_Banyak_Warna.mp4 \
     -i public/audio/final-mix.mp3 \
     -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -profile:a aac_low -ar 48000 -ac 2 -b:a 192k \
     -t 105.000 -movflags +faststart \
     output/SakuSains_Video_015_FINAL_WITH_VOICE.mp4
   ```
5. Review with human speakers/headphones and re-run `python3 scripts/short_qa_streaming.py` to confirm loudness and sync.

## Architecture Highlights
- `src/three/`: Analytical single-pass GLSL Airy thin-film shader (`ThinFilmBubbleShader.ts`), physics helper (`thinFilmPhysics.ts`), 4 custom 3D scenes (`SoapBubbleMacroScene3D`, `FilmCrossSectionScene3D`, `WaveInterferenceScene3D`, `ThicknessSweepScene3D`).
- `src/diagrams/OpticalDiagrams2D.tsx`: Clean SVG callouts and phase/interference wave legends.
- `src/components/SakuCharacter.tsx` + `sakuMotion.ts`: Upgraded articulated Saku rig (wand prop, gaze tracking, 6-frame blink @ 45 FPS, speech-cadence mouth).
- `src/components/social-outro/`: Hermetic copy of canonical reusable `videos/shared/social-outro/` (`SakuSainsSocialOutro`, exact 7 accounts, exact slogan `"SakuSains, pelajari dunia, pahami sains!"`).
- `scripts/master_audio.py`: Dual-mode audio mastering (`preview` / `final`).
- `scripts/short_qa_streaming.py`: Constant-memory (<120 MB RAM) streaming QA matching `animated-shorts/scripts/short_qa.py`.
- `scripts/run_final_detached.sh`: PID-1 chunked render pipeline with checkpoint resume.

## Key Documents
- `final-report.md` — Full production report (Sections A–G)
- `qa-report.md` — Full technical, visual, and Section 28 A–H QA checklist
- `storyboard.md` / `shotlist.md` / `shots.json` — Timeline & shot boundaries
- `voice.txt` / `voice-direction.md` / `pronunciation-guide.md` / `voice-timing.md`
- `social-outro-system.md` — Reusable outro documentation for Video 016+
- `memory/research.md`, `memory/scientific-accuracy-checklist.md`, `memory/skill-audit.md`, `memory/skill-integration-matrix.md`, `memory/skill-usage-log.md`, `memory/skill-conflict-resolution.md`
