# Skill Conflict Resolution — SakuSains Video 015

## 1. Priority Hierarchy (Section 16.8)

1. Safety, law, licensing, and credential protection.
2. Explicit Video 015 owner instructions (Master Execution Prompt).
3. SakuSains brand and character identity (`Brand.md`, `Saku.md`).
4. Scientific accuracy (dual-source verified optics and fluid physics).
5. Framework/runtime constraints (Remotion 4.0.240, Three.js 0.169, VPS CPU-only SwiftShader).
6. Creative direction and motion craft (`emilkowalski/skills`, `motion-design-skill`, `open-3d-skills`).
7. Generic UI/web guidelines (`antislop-ui` web rules, `taste-skill` landing-page rules).

## 2. Specific Conflicts Resolved

| Conflict | Side A | Side B | Resolution & Rationale |
|---|---|---|---|
| **Episode duration** | `ALUR.md` / `SKILL.md` v3.1.0 say `50–55s` (max `57–60s`) | Video 015 prompt mandates **exactly `105.000s` (`4,725 frames @ 45 FPS`)** | **Side B wins** (Tier 2). Video 015 renders exactly 4,725 frames. |
| **Closing slogan** | `ALUR.md` says `"Kenali Dunia, Pahami Sains!"` | Video 015 prompt §14.1 mandates **`"SakuSains, pelajari dunia, pahami sains!"`** | **Side B wins** (Tier 2). Applied in `voice.txt` and `SakuSainsSocialOutro` default prop. |
| **UI motion duration (`< 300ms`) vs film pacing** | `emilkowalski/emil-design-eng` & `improve-animations` cap interactive UI transitions at `< 300ms` | Documentary cinema & `motion-design-skill` need readable `400–1200ms` optical sweeps & character arcs | **Adapt by role.** Micro-callouts/badges/outro row entrances use fast strong ease-out (`220–360ms` equiv); camera moves, bubble sweeps, and character acting use cinematic eased timing (`600–2400ms`). |
| **Reduced motion & zero-idle rule vs QA anti-freeze** | `emilkowalski/emil-design-eng` & `antislop-ui` warn against endless loops | `animated-shorts/short_qa.py` flags any static hold `>= 12` frames as frozen | **Adapt for video.** Video is non-interactive MP4 (no `prefers-reduced-motion` media query at playback). Eliminate gimmicky looping UI bounce, keep purposeful micro-push-in (`0.12–0.22%/f`), breathing, and fluid bubble motion so frames stay naturally alive. |
| **Five-finger Saku vs 4-finger Rig V2** | `naltech-motion-skills` `cartoon-character-rig-v2.md` suggests 4-finger cartoon hands | `Saku.md` §12 explicitly mandates **5 clear fingers** on each hand | **Side B wins** (Tier 3). Saku keeps 5 anatomically clear fingers while adopting V2's neck-pivot rotation, gaze shift, and Z-order rules. |
| **Zero neon/rainbow palette vs soap bubble colors** | `antislop-ui` & `naltech-motion-skills` ban rainbow gradients and neon glow | Real soap bubbles physically reflect iridescent spectral hues | **Separate UI from physics.** Studio backgrounds, cards, diagrams, and Saku keep a calm matte palette (`2–3` colors + 1 warm amber accent). Iridescence appears **exclusively** on the soap bubble & physics spectrum bar, computed from spectral thin-film interference equations rather than RGB rainbow slop. |
| **Remotion vs GSAP vs Motion vs Lottie** | Multiple motion skills recommend different libraries | Duplicate drivers cause non-deterministic frame desync | **One owner per role:** Remotion owns master timeline (`useCurrentFrame()`), Three.js owns 3D scenes & GLSL, GSAP owns pure curve evaluation (`gsap.parseEase`), Lottie-web owns scrubbed SVG accents only; `motiondivision/motion` is NOT installed. |
| **No paid TTS vs ElevenLabs skill examples** | `elevenlabs-skills/text-to-speech` shows API code | Video 015 prompt §11 mandates manual ElevenLabs V4 web UI (no paid API) | **Side B wins** (Tier 2). Only V4 tagging/parameter guidance is used; `voice.txt` is manual copy-ready. |
| **Commercial license compliance** | `Imbad0202/academic-research-skills` (`CC BY-NC`), `mattypark/Motion-graphics-skill` (`All Rights Reserved`), `kisalora` (forced mark) | SakuSains is potentially monetized with clean brand identity | **Tier 1 wins.** None of these three repos are installed, copied, or templated. |
| **Audio true peak `-4 dBFS` vs `-1.0 dBTP`** | `motion-graphics/sound-effects` recommends `TP <= -4 dBFS` | `EFFECTSOUND.md` v2.0.0 targets `-16.0 ± 0.5 LUFS`, `TP <= -1.0 dBTP` | Target **`TP <= -1.5 dBTP`** (cleanly satisfies `EFFECTSOUND.md` with extra AAC compression headroom). |
| **OwsCDN upload vs un-voiced video** | `SKILL.md` v3.1.0 requires OwsCDN upload at end of final QA | Video 015 prompt §11.4 & §30 forbid claiming audio is final before owner's MP3 | **Defer OwsCDN upload** until owner supplies real ElevenLabs V4 MP3 and Stage-2 narrated master is muxed. |
