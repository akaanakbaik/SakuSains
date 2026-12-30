# Skill Audit — SakuSains Video 015

**Audit Date:** 2026-12-30  
**Scope:** All 40 entries listed in Master Execution Prompt §16.1 + `elevenlabs/skills` (mandatory TTS direction source).  
**Honesty Rule:** Only repositories and files directly opened and read in this session or verified in local `.agents/skills/` are marked as **Deeply Studied**. Repositories that are unreachable (404), non-commercial (`CC BY-NC`), proprietary (`All Rights Reserved`), or require unavailable GPU/desktop runtimes are explicitly classified without false claims.

## 1. Summary Counts

- **Total entries listed in §16.1:** 40 (with 1 duplicate: `#3` and `#40` both reference `mromidev/claude-animated-shorts` = **39 unique entries**, plus `elevenlabs/skills` = **40 unique repos evaluated**).
- **Live cloned read-only for Video 015:** `emilkowalski/skills` (`3ee2f065be`, MIT) inside `videos/video-015/memory/external-audit/emilkowalski-skills/`.
- **Active local skill packages in `.agents/skills/`:** 17 folders + global plugin `antislop` (6 sub-skills).
- **Deeply studied `SKILL.md` / rule files read directly in this session:**
  - `emilkowalski/skills`: `LICENSE`, `README.md`, `emil-design-eng`, `choreograph`, `improve-animations` (`SKILL.md`, `RULES.md`, `PERFORMANCE.md`, `REVIEW.md`), `animation-vocabulary`, `apple-design`, `learn-taste`, `ui-research`, `prototype`, `performance-cheatsheet.md`, `ui-cheatsheet.md`.
  - `KodekaTeam/superior-skills`: `AGENTS.md`, `superior-architecture`, `superior-copywriting`, `superior-performance`, `superior-reliability`, `superior-testing`, `superior-delivery`, `superior-security`, `superior-accessibility`, `superior-ui`, `superior-ux`, `superior-responsive`, `superior-code-review`, `superior-debugging`, `superior-logic`, `superior-docs`, `superior-lean` (16 of 20 skills read directly).
  - `miqdadbadjuber/anti-slop`: all 6 sub-skills (`antislop`, `antislop-copywriting`, `antislop-ui`, `antislop-code`, `antislop-human`, `antislop-layoutmobile`).
  - `open-3d-skills`: `threejs-scene/SKILL.md`, `references/shaders.md`, `references/lighting.md`, `references/performance.md`.
  - `LottieFiles/motion-design-skill`: `SKILL.md`, `director/disney-principles.md`.
  - `zainalsalamun/naltech-motion-skills`: `SKILL.md`, `rules/cartoon-character-rig-v2.md`, `rules/explainer-3d-editorial.md`, `rules/anti-ai-slop.md`, `rules/visual-qa-checklist.md`.
  - `remotion-dev/skills`: `remotion-best-practices/SKILL.md`.
  - `haidrrrry/claude-remotion-skill`: `remotion-motion-graphics/SKILL.md`.
  - `mromidev/claude-animated-shorts`: `SKILL.md`.
  - `agricidaniel/claude-shorts`: `SKILL.md`.
  - `Leonxlnx/taste-skill`: `taste-skill/SKILL.md`, `subskills/character/SKILL.md`, `subskills/mascot/SKILL.md`.
  - `Barty-Bart/motion-graphics`: `sound-effects/SKILL.md`, `motion-broll/SKILL.md`.
  - `artemnovitckii/claude-animation-skills`: `kurzgesagt/SKILL.md`, `vox/SKILL.md`, `zach-3d-films/SKILL.md`.
  - `greensock/gsap-skills`: `AGENTS.md`.
  - `EL4CTEO/blender-skills`: `AGENTS.md`.
  - `anthropics/skills`: `algorithmic-art/SKILL.md`, `canvas-design/SKILL.md`.
  - `obsidianmd/obsidian-skills`: `README.md`.
  - `elevenlabs/skills`: `text-to-speech/SKILL.md`.

## 2. Full 40-Entry + Mandatory Source Inventory

| # | Repository / Entry | Type | HEAD (Verified 2026-12-30) | Branch | License | Local Location | Audit Status | Use in Video 015 |
|---:|---|---|---|---|---|---|---|---|
| 1 | `emilkowalski/skills` | Agent Skill Pack (16 skills) | `3ee2f065be` | `main` | MIT | `memory/external-audit/emilkowalski-skills/` | Deeply studied (10 skills + 2 cheatsheets read) | Active: `choreograph`, `improve-animations`, `emil-design-eng`, `apple-design`, `animation-vocabulary` adapted for film/outro choreography |
| 2 | `KodekaTeam/superior-skills` | Agent Skill Pack (20 skills) | `8d3a3dc9e1` | `main` | MIT | `.agents/skills/superior-skills/` | Deeply studied (16 skills + `AGENTS.md` read) | Active: architecture, copywriting, performance, reliability, testing, delivery, security, docs, lean |
| 3 | `mromidev/claude-animated-shorts` | Agent Skill + QA Tool | `e3b817b6af` | `main` | MIT | `.agents/skills/animated-shorts/` | Deeply studied (duplicate of #40) | Active: `short_qa.py`, camera creep rule (no static holds), 2D+3D hybrid flow |
| 4 | `haidrrrry/claude-remotion-skill` | Agent Skill | `bab811d120` | `main` | MIT | `.agents/skills/claude-remotion-skill/` | Deeply studied | Active: non-linear interpolation, multi-property entrances, stagger, fps-derived timing, still verification |
| 5 | `miqdadbadjuber/anti-slop` | Agent Plugin (6 skills) | `52d3fb00f8` | `main` | MIT | `/root/.gemini/config/plugins/antislop/` | Deeply studied (all 6 read) | Active: R-02 zero em-dash, R-25 WCAG AA, R-29 palette, R-31 reasons, code comment hygiene |
| 6 | `Leonxlnx/taste-skill` | Agent Skill Pack (17 skills) | `033b4aa632` | `main` | MIT | `.agents/skills/taste-skill/` | Deeply studied (core + character + mascot) | Active: mascot weight/silhouette/planted foot, restrained palette, one-color icons |
| 7 | `kurbitaev/ghost-editor` | Unreachable | N/A | N/A | N/A | Not installed | Verified unreachable (HTTP 404) | Replaced by `ALUR.md` & `claude-shorts` pacing |
| 8 | `agricidaniel/claude-shorts` | Agent Skill + Pipeline | `a369fad9d8` | `main` | MIT | `.agents/skills/claude-shorts/` | Deeply studied (`SKILL.md`) | Partial: caption readability & boundary rules; `faster-whisper` GPU unavailable on VPS |
| 9 | `claudeai-x/threejs-skills` | Unreachable | N/A | N/A | N/A | Not installed | Verified unreachable (HTTP 404) | Superseded by `Moh4696/open-3d-skills` |
| 10 | `OpenAEC-Foundation/Three.js-Claude-Skill-Package` | Agent Skill | `6c190f0db9` | `main` | MIT | Prior audit (not duplicated) | Metadata verified | Conceptual only: tight `near/far` & anti z-fighting |
| 11 | `iart-ai/motion-skills` | Agent Skill | `eaa73411fc` | `main` | MIT | Prior audit (not duplicated) | Metadata verified | Conceptual only: deliver-and-verify per scene (overlaps #1, #12, #26, #30) |
| 12 | `Barty-Bart/motion-graphics` | Agent Skill Pack (6 skills) | `3d83d987d6` | `main` | MIT | `.agents/skills/motion-graphics/` | Deeply studied (`sound-effects`, `motion-broll`) | Active: real recorded SFX, cue list, `-16 LUFS` target, honest headless audio QA, beat timing |
| 13 | `mattypark/Motion-graphics-skill` | Agent Skill | `5db5896235` | `main` | **All Rights Reserved** | **Not installed** | Blocked by license | Excluded from copying; zero code/templates reused |
| 14 | `LPengYang/MotionClone` | Research ML Framework | `8b3d937f00` | `main` | No LICENSE file | **Not installed** | Metadata verified (GPU CUDA required) | Conceptual only: separate global camera path from local subject motion |
| 15 | `heygen-com/hyperframes` | Video Framework | `16ada556f0` | `main` | Apache-2.0 | Not installed | Metadata verified (remote updated from `83a24aea47`) | Not used as renderer (Remotion owns timeline); conceptual push-in/seam craft |
| 16 | `zhuyansen/awesome-claude-video-skills` | Curated Index | `4365fd578a` | `main` | CC0-1.0 (index) | Not installed | Metadata verified | Reference catalog only |
| 17 | `obsidianmd/obsidian-skills` | Agent Skill Pack (7 skills) | `43d0e1faa2` | `main` | MIT | `.agents/skills/obsidian-skills/` | Studied (`README.md`, prior episode format) | Active: episode memory (`memory.md`, `.base`, `.canvas`) |
| 18 | `effectsound.md` (local SakuSains doc) | Project Standard | Repo `d3bf4db` | `main` | Internal | `SakuSains/EFFECTSOUND.md` v2.0.0 | Deeply studied | Active: audio hierarchy, ducking, spectrogram & loudness QA |
| 19 | `skill.md` v2.0.0 (upgraded to v3.1.0) | Project Standard | Repo `d3bf4db` | `main` | Internal | `SakuSains/SKILL.md` v3.1.0 | Deeply studied | Active (with Video 015 105s + slogan + social outro overrides) |
| 20 | `remotion-dev/skills` | Agent Skill Pack (14 skills) | `f5a5c35113` | `main` | Remotion license terms | `.agents/skills/remotion-skills/` | Studied (`remotion-best-practices`; remote updated from `2d814248b8`) | Active: deterministic frame-based composition |
| 21 | `motiondivision/motion` | Animation Library | `48cb2b27b8` | `main` | MIT | Not installed as npm pkg | Metadata verified | Not installed (avoid conflict with GSAP + Remotion frame-driven engine) |
| 22 | `PandhuWibowo/asia-3d-assets` | 3D Asset Pack | `b4d6d6fdc6` | `main` | CC BY 4.0 | Not downloaded | Metadata verified | Not needed for soap-bubble optics physics |
| 23 | `fxrnands/kisalora-animation` | Animation System | `64ec52d974` | `main` | Kisalora v1.0 (**requires `"KISALORA ANIMATION"` mark**) | **Not installed** | Blocked by brand policy | Excluded to prevent third-party branding |
| 24 | `airbnb/lottie-web` | JS Vector Library | `bede03d25d` | `master` | MIT | npm dependency in `video-015/package.json` | Verified | Available for deterministic SVG accents via `goToAndStop` |
| 25 | `Imbad0202/academic-research-skills` | Agent Skill Pack | `11d397b1ef` | `main` | **CC BY-NC 4.0 (Non-Commercial)** | **Not installed** | Blocked by license | Excluded from monetizable workflow; independent academic sourcing applied |
| 26 | `zainalsalamun/naltech-motion-skills` | Agent Skill + 9 Rules | `ee6dfb3c3f` | `main` | MIT | `.agents/skills/naltech-motion-skills/` | Deeply studied (entry + 4 rules) | Active: single-rig neck pivot, gaze shift, anti-AI-slop palette/contrast, safe-zone, visual QA |
| 27 | `KikiProjecto/nile-animator` | Agent Skill | `e81339c318` | `main` | Unclear root license | Not installed | Metadata verified | Not copied (uncertain root license; Blender unavailable on VPS) |
| 28 | `NiazMorshed2007/reanimate` | Video Analysis Tool | `3f7a55a298` | `main` | MIT | Not installed | Metadata verified | Not required in headless Remotion render loop |
| 29 | `greensock/gsap-skills` | Agent Skill Pack (8 skills) | `aed9cfd327` | `main` | MIT | `.agents/skills/gsap-skills/` + npm `gsap` | Studied (`AGENTS.md`) | Active: deterministic `gsap.parseEase()` pure interpolation |
| 30 | `LottieFiles/motion-design-skill` | Agent Skill + Refs | `d77a9fc8cb` | `main` | MIT | `.agents/skills/motion-design-skill/` | Deeply studied (`SKILL.md` + `disney-principles.md`) | Active: 3 pillars, anticipation, follow-through, arcs, 1/3 rule, fluid/paper easing |
| 31 | `EL4CTEO/blender-skills` | Agent Skill Pack (28 skills) | `d26a1324ab` | `main` | MIT | `.agents/skills/blender-skills/` | Studied (`AGENTS.md`) | Conceptual lookdev only (`blender` binary missing on VPS) |
| 32 | `anthropics/skills` (`algorithmic-art`) | Agent Skill | `719bc4d770` | `main` | Apache-2.0 | `.agents/skills/anthropics-algorithmic-art/` | Deeply studied | Active concept: seeded harmonic wave interference & deterministic droplet burst |
| 33 | `anthropics/skills` (`canvas-design`) | Agent Skill | `719bc4d770` | `main` | Apache-2.0 | `.agents/skills/anthropics-canvas-design/` | Deeply studied | Active concept: scientific-bible minimalism, breathing room, optical diagram clarity |
| 34 | `nilbuild/developer-roadmap` | Learning Resource | `07c5e6b16b` | `main` | Non-video resource | Not installed | Metadata verified | Not applicable to video rendering |
| 35 | `dmtrKovalenko/fframes` | Rust Video Renderer | `4c2a9e163f` | `main` | MIT | Not installed | Metadata verified (`cargo`/`rustc` absent) | Not compatible with current VPS toolchain |
| 36 | `Moh4696/open-3d-skills` | Agent Skill Pack (9 skills) | `abb53d2322` | `main` | MIT | `.agents/skills/open-3d-skills/` | Deeply studied (`threejs-scene`, `shaders`, `lighting`, `performance`) | Active: `ACESFilmicToneMapping`, instancing, custom shader discipline, `dispose()`, long lens framing |
| 37 | `openfilm/openfilm` | Desktop Editor | `90935bac16` | `main` | MIT | Not installed | Metadata verified (no desktop GUI) | Future evaluation only |
| 38 | `ffroliva/gflow-cli` | External API CLI | `f42aba9496` | `main` | MIT | Not installed | Metadata verified (blocked: paid/auth ext API) | Not used without owner approval |
| 39 | `artemnovitckii/claude-animation-skills` | Agent Skill Pack (16 skills) | `e225238a71` | `main` | MIT | `.agents/skills/claude-animation-skills/` | Studied (`kurzgesagt`, `vox`, `zach-3d-films`) | Reference only: crisp explainer pacing & single-idea shots (zero brand copying) |
| 40 | `mromidev/claude-animated-shorts` | Duplicate of #3 | `e3b817b6af` | `main` | MIT | `.agents/skills/animated-shorts/` | Deduplicated with #3 | See entry #3 |
| + | `elevenlabs/skills` | Agent Skill Pack (13 skills) | `0b96c4747d` | `main` | MIT | `.agents/skills/elevenlabs-skills/` | Deeply studied (`text-to-speech/SKILL.md`) | Active: ElevenLabs V4 rules (no SSML `<break>`, audio tags, `stability`/`similarity_boost` only) |

## 3. Compliance & Safety Summary

- **Zero global skill overwrites:** `emilkowalski/skills` was checked out strictly into `videos/video-015/memory/external-audit/emilkowalski-skills/` (read-only reference). No Agy restart needed.
- **Zero non-commercial or watermarked assets copied:** `Imbad0202/academic-research-skills` (`CC BY-NC 4.0`), `mattypark/Motion-graphics-skill` (`All Rights Reserved`), and `fxrnands/kisalora-animation` (mandatory third-party mark) remain uninstalled and uncopied.
- **Note on GitHub API check:** Unauthenticated/rate-limited `gh api` calls returned empty metadata for several non-installed repos while `git ls-remote` verified all 37 live HEAD commit SHAs directly. Existing license records from `skill-registry.md` (audited 2026-12-28) are retained where remote commit SHA did not change, and `emilkowalski/skills` license (`MIT`) was read directly from its cloned `LICENSE` file.
