# Visual References & Art Direction — SakuSains Video 015

**Design Read (antislop Part 3):**  
Reading this as: cinematic vertical scientific documentary (`9:16`, `1080×1920`, `45 FPS`) for curious Indonesian learners (elementary through university and general public), in a clean matte editorial × physically authentic optical macro style, dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

## 1. Color System & R-31 One-Line Reasons

| Role | Color | Hex | One-Line Reason (`R-31`) |
|---|---|---|---|
| Host Daylight Studio Base | Warm Paper Mist | `#EAE6DE` | Warm daylight gives Saku's sincere return a calm, welcoming friend-to-friend atmosphere without sterile pure white |
| Host Studio Depth Tint | Soft Cool Slate | `#D5E0EA` | Gentle cool top wash provides natural sky context for translucent soap bubbles without purple/neon gradients |
| Optical Lab Base | Deep Matte Charcoal-Blue | `#0F141B` | Low-luminance matte optical bench makes subtle thin-film interference colors physically legible (real soap films shine best over dark backgrounds) |
| Optical Lab Surface | Solid Slate Panel | `#1A222D` | Separates 2D physics readouts and social outro cards cleanly without excessive glassmorphism or glowing borders |
| Primary Brand Ink | Deep Charcoal | `#1E242D` | Exceeds 11:1 WCAG AAA contrast on warm light surfaces and matches Saku's `#303238` outline family |
| Primary Light Ink | Crisp Off-White | `#F4F4F2` | Matches Saku's lab coat white and exceeds 14:1 contrast on `#0F141B` dark optical scenes |
| Deliberate Single Accent | Optical Warm Amber | `#E8A838` | Used sparingly for key subtitle highlights, phase-shift marker, and active callout dots (contrasts cool cyan/blue water layers) |
| Bubble Spectral Colors | Physics-Driven Airy RGB | Computed live | Generated strictly by `ThinFilmBubbleShader` (`n=1.33`, Airy reflectance × CIE 1931 D65), NEVER arbitrary neon RGB gradients |
| Saku Character Palette | Exact `Saku.md` Hexes | `#D9A77F`, `#25272B`, `#F4F4F2`, `#263B59`, `#41434A`, `#F5F5F5`, `#303238` | Preserves permanent brand mascot identity without drift or `flipX` |

## 2. Typography

- **Primary UI / Subtitle / Diagram Font:** `'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif` — clean geometric Indonesian-friendly legibility on small phone screens, crisp tabular digits via `fontVariantNumeric: "tabular-nums"`.
- **Optical Symbols / Formula Accent:** `'JetBrains Mono', ui-monospace, monospace` used sparingly strictly for numeric readouts (`120 nm`, `θ = 28°`, `n ≈ 1.33`, `2nd cos θ_t`) so changing digits never jitter horizontally.

## 3. Cinematography Language

- **Focal feel:** Long macro lens feel (`FOV 34–38°` in Three.js) to avoid distorted wide-angle bubbles.
- **Scale bridge continuity:** Host blows a 2D-to-3D soap bubble (S02) → matches real macro bubble footage (S03) → pushes into the curved film skin (S04 cross-section) → zooms to optical ray path (S05) → pulls to variable thickness slab (S06) → expands to full swirling bubble (S07) → crowns to black film + pop (S08) → returns warmly to Saku (S09–S10).
- **Anti-freeze camera rule:** Every shot carries motivated creeping push-in or gentle arc (`>= 0.14%/frame` subtle shift or living subject motion) so zero static holds `>= 12` frames occur while avoiding dizzying handheld shake.
- **Lighting (Blender/Open-3D principles):** Key softbox warm white (`#FFF4E2`), cool sky fill (`#B7D2EB`), crisp rim highlight (`#E8F1FA`), matte environment bounce so soap-film speculars read like curved thin glass/water rather than opaque plastic spheres.

## 4. Anti-AI-Slop Guardrails

- Zero radial purple-cyan neon spotlights.
- Zero background graph-paper grids (only minimal optical axis reference lines inside the actual S05 ray diagram where scientifically required).
- Zero fake glow halos on cards, text, or buttons.
- Zero glassmorphism stacking (only subtle dark plate on `SubtitleBar` and one crisp solid translucent card on `SakuSainsSocialOutro`).
- Zero emoji icons anywhere in UI overlays, callouts, or social outro.
- Soap-film iridescence appears ONLY on the physical bubble, film slab, and mathematically linked spectrum bar.
