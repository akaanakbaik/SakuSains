# Production Decisions — SakuSains Video 015

**Episode:** 015  
**Title:** Kenapa Gelembung Sabun Punya Banyak Warna?  
**Date:** 2026-12-30  
**Last Verified Commit:** `d3bf4db` (`main`)

## 1. Alignment With SakuSains Core Documents

Confirmed read and alignment with:
- `README.md` (canonical video catalog `video-001` through `video-014` + `web/` isolation)
- `Brand.md` (friendly, curious, accurate, neutral Indonesian science communication)
- `Saku.md` (official Saku mascot palette, proportions, glasses, hairstyle, zero `flipX`, flat solid colors)
- `ALUR.md` (hook, curiosity gap, gradual macro-to-micro progression, payoff, misconception correction, spoken closing tagline, audible SFX)
- `production-guide.md` v2.0 (lower-middle subtitle safe area `bottom: 420px`, `left/right: 84px`, max 2 lines, CPU-safe VPS rendering)
- `EFFECTSOUND.md` v2.0.0 (layered audio hierarchy, `sidechaincompress` ducking, `-16.0 ± 0.5 LUFS`, `TP <= -1.0 dBTP`, manual ElevenLabs V4 flow, honest headless listening QA note)
- `SKILL.md` v3.1.0 & `skill-registry.md` (deterministic Remotion + Three.js + GSAP + Lottie ownership, legal asset sourcing, Obsidian memory)
- `videos/video-014` (`production-report.md`, `package.json`, `scripts/`) (proven PID-1 `systemd-run` 45 FPS render pipeline, `720×1280` scaled `1.5×` SwiftShader strategy, Telegram notifier)

## 2. Explicit Owner Overrides for Video 015 (Hierarchy Tier 2)

Per Section 16.8 conflict resolution hierarchy (explicit owner instructions outrank historical episode defaults):

| Contract | Historical Default | Video 015 Mandatory Override | Source |
|---|---|---|---|
| Duration & Frames | 50–60s (`2,250–2,700` frames) | **105.000s / 4,725 frames @ 45 FPS** | Master Prompt §1 & §5 |
| Opening Segment | Direct cold open hook (0–5s) | Warm natural return & apology for absence since early December (0–18s) | Master Prompt §2 |
| Closing Slogan | `"SakuSains. Kenali Dunia, Pahami Sains!"` | **`"SakuSains, pelajari dunia, pahami sains!"`** | Master Prompt §14.1 |
| Outro Format | Single Saku closing card | Reusable **`SakuSainsSocialOutro`** with Saku interacting beside all 7 exact social accounts | Master Prompt §14–15 |
| Skill Audit Scope | 36–39 repos | **40 entries** including live checkout of `emilkowalski/skills` (`3ee2f065be`) and `KodekaTeam/superior-skills` (`8d3a3dc9e1`) | Master Prompt §16 |
| OwsCDN Upload | Upload final voiced MP4 | **Deferred** until owner supplies manual ElevenLabs V4 `narration-original.mp3` (never upload un-voiced video as final published output) | Master Prompt §11.4 & §30 |

## 3. Infrastructure & Voice Workflow Honesty

- **Active Agy session:** PID `3350177` running directly on `pts/0` under `sshd` (not inside `tmux`; preserved untouched). `/root/sakusains/start-agy-persistent.sh` exists for future persistent sessions.
- **Detached worker verification:** `sakusains-v015-worker-test.service` ran cleanly under PID 1 (`Slice=system.slice`), wrote 3 timestamped checkpoints (`RESILIENCE_TEST_OK`), and exited with zero duplicate processes.
- **Telegram verification:** Bot `@aka_asistenbot` (`id: 7362301284`) verified and startup message delivered (`message_id: 2410`). Zero tokens logged or committed.
- **Voice workflow:** ElevenLabs V4 manual UI only. No paid TTS API calls, no fake MP3s. Stage-1 preview master (`105.000s`, `-16.0 LUFS` Freesound SFX + ambience + documentary underscore) will be muxed into the full 4,725-frame render; Stage-2 `--mode final` is ready to ingest `assets/audio/source/narration-original.mp3`.
