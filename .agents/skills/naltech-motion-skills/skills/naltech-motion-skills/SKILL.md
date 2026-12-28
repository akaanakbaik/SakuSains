---
name: naltech-motion-skills
description: Open-source Agent Skill with built-in Anti-AI-Slop design standards for building cinematic motion graphics, 9:16 lip-sync cartoon podcast shorts, and 3D editorial explainer videos in code (Remotion, HTML Canvas, GSAP, Three.js, and local WebCodecs MP4 + AAC 48kHz audio export). Trigger whenever creating programmatic promo videos, animated podcast clips, kinetic typography reels, or browser-rendered MP4 video tools.
metadata:
  author: zainalsalamun
  version: "1.3.0"
  homepage: "https://animasi.naltech.web.id"
  compatibility: "Claude Code, OpenAI Codex, Antigravity, Cursor"
---

# Naltech Motion Skills — Agent Skill

Build real, broadcast-grade programmatic videos in code without After Effects and without cloud GPU render queues. This skill follows the modular router pattern: load only the specific rule file(s) needed for your active video format.

## When to Use This Skill

Use this skill when the user asks to:
- Turn a **rough 1-sentence topic or content struggle** (no script/prompt yet) into 3 story angles, a locked storyboard, and a ready `.mp4` video.
- Build a **9:16 vertical cartoon podcast clip** with expressive characters, audio lip-sync, cutaway props, and word-highlighted captions.
- Build a **kinetic typography / product promo motion graphic** (`9:16`, `16:9`, or `1:1`) that moves like edited cinema rather than a PowerPoint slide deck.
- Build a **3D editorial explainer video** (perspective monoliths, timeline pillars, side-by-side comparisons, lower-thirds) using Canvas 2D perspective or Three.js / Remotion.
- Export deterministic **`.MP4` (H.264 + AAC 48kHz stereo)** directly in the browser via WebCodecs + `mp4-muxer`, or via FFmpeg / Remotion CLI.

## Modular Rule Router (Load On Demand)

Read only the rule files relevant to the current task:

| Task / Format | Rule File to Load |
|---|---|
| **MANDATORY (All tasks):** Anti-AI-Slop palette, typography, motion & copywriting standards | [rules/anti-ai-slop.md](rules/anti-ai-slop.md) |
| **Blank-page / no-script topics:** 1 topic -> 3 story angles -> locked beat JSON (zero gacha) | [rules/idea-to-script.md](rules/idea-to-script.md) |
| Kinetic motion graphics, spring physics, beat-sync, avoiding slide-deck slop | [rules/motion-choreography.md](rules/motion-choreography.md) |
| 9:16 Cartoon Podcast shorts, safe-zones, studio desk, full-bleed cutaways & Frame-0 cover | [rules/cartoon-podcast-9x16.md](rules/cartoon-podcast-9x16.md) |
| **NEW (v1.3):** Storybook Editorial Character Rig V2 (bean-head, almond eyes, outfits, 4-finger hands, full-body cutaways & zero-swap silent-mouth lock) | [rules/cartoon-character-rig-v2.md](rules/cartoon-character-rig-v2.md) |
| 3D Editorial Explainer stages (Monolith, Timeline, Comparison, lower-third) | [rules/explainer-3d-editorial.md](rules/explainer-3d-editorial.md) |
| Audio synthesis, 48kHz stereo mixing, RMS lip-sync envelopes, `.WAV` & `.SRT` | [rules/audio-aac-lipsync.md](rules/audio-aac-lipsync.md) |
| Zero-server browser MP4 rendering (`WebCodecs` + `mp4-muxer` + WebM fallback) | [rules/browser-webcodecs-mp4.md](rules/browser-webcodecs-mp4.md) |
| Frame-by-frame visual QA, typography contrast, and export verification | [rules/visual-qa-checklist.md](rules/visual-qa-checklist.md) |

## Non-Negotiable Core Standards

1. **Deterministic Time Driving (`renderFrame(t)`)**: Every visual element must be a pure function of timestamp `t` (seconds) or frame index `f` at `30fps`. Never depend on `Date.now()` or CSS animations during export.
2. **Real Audio Always Included**: Silent exports feel broken. Mix voiceover (user MP3/WAV or TTS) with subtle royalty-free synthesized BGM and beat-aligned SFX at `48kHz` stereo before muxing.
3. **Platform Safe-Zones**: For `9:16` (`1080x1920`), keep headlines below `y = 220px`, captions above `y = 1480px`, and clear the right `140px` TikTok/Reels action rail.
4. **Clean Editorial Palette (Zero AI Slop)**: Always enforce [rules/anti-ai-slop.md](rules/anti-ai-slop.md) — pick one disciplined dark or light base (Swiss Ivory or Matte Obsidian), one high-contrast accent, and zero neon cyan/purple gradients.
5. **Verify Rendered Frames**: Always inspect rendered keyframe stills and verify audio stream presence before declaring a video done.

## End-to-End Execution Pipeline (0 -> Verified `.MP4`)

When the user asks you to create a video (rather than a static web UI), **do not stop at unrendered React/HTML code** — deliver a real, playable `.mp4` file in `./out/<slug>.mp4`:

1. **Select Rules & Design Direction**: Always load [rules/anti-ai-slop.md](rules/anti-ai-slop.md). If the user has only a rough topic or feels stuck on ideas/prompts, load [rules/idea-to-script.md](rules/idea-to-script.md) first to generate 3 story angles and lock a beat JSON before loading the matching format rules (`cartoon-podcast-9x16.md` + `cartoon-character-rig-v2.md`, `motion-choreography.md`, `explainer-3d-editorial.md`, `audio-aac-lipsync.md`).
2. **Build Audio & Timing First**:
   - If the user provides an `.mp3`/`.wav`, measure its exact duration, extract word/beat timings, and compute a 30fps lip-sync RMS envelope (`rules/audio-aac-lipsync.md`).
   - If no audio file is provided, generate voiceover audio first (e.g. `edge-tts` / available local TTS) or write a clean procedural BGM + SFX `48kHz` stereo `.wav` track so total duration and beat timestamps are locked before animation coding.
3. **Scaffold & Render Deterministically**:
   - **CLI / Remotion or Headless Canvas (`out/<slug>.mp4`)**: Scaffold a minimal workspace (`remotion` project or Python/Playwright frame renderer driven by `renderFrame(t)`), encode video + `48kHz` stereo AAC audio (`-c:v libx264 -pix_fmt yuv420p -c:a aac -ar 48000 -movflags +faststart`), and export directly to `./out/<slug>.mp4`.
   - **Interactive Browser Tool**: If the user explicitly asks for a browser-based video generator UI, implement `rules/browser-webcodecs-mp4.md` (`WebCodecs` + `mp4-muxer`) and verify a real exported `.mp4`.
4. **Run Mandatory QA Before Replying**: Follow [rules/visual-qa-checklist.md](rules/visual-qa-checklist.md) — inspect opening (`~1s`), midpoint (`~50%`), and closing (`~85%`) rendered frames plus `ffprobe` stream info (confirming H.264 video + AAC 48kHz audio), fix any clipping/overlap/slop, then report the final `.mp4` path to the user.
