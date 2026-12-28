# Rule: Anti-AI-Slop Design & Motion Standards

**Mandatory rule loaded for ALL video, motion graphic, thumbnail, and studio UI tasks.** Eliminate the telltale visual, motion, and copywriting tropes that immediately scream "generic AI template."

---

## 1. Color & Surface Discipline (Ban AI Slop — Strict!)

### Banned Patterns (NEVER Generate)
- **Dark-navy neon spotlight cliché**: Pitch-black or dark navy canvas (`#020611`, `#07111F`, `#0a0f1e`, `#0f172a`) washed with blue, cyan, or purple `radial-gradient` halos and faint sci-fi dot-matrix grids (`rgba(148, 184, 255, ...)`).
- **Glowing glassmorphism borders**: Translucent dark-blue cards outlined in glowing cyan/blue/purple (`border: 1-2px solid rgba(56,189,248,...)` + colored `box-shadow: 0 0 24px ...` or `text-shadow` neon halos).
- **Multi-color rainbow neon outlines in one frame**: Mixing cyan + coral/pink + neon green + glowing orange/yellow borders inside the same card or diagram (looks like cheap generic AI slides).
- **Multi-stop rainbow or purple-to-cyan gradients** on progress bars, headlines, buttons, or card backgrounds.
- **Tinted neon alert washes**: Translucent glowing green/red/blue glass panels with low-contrast colored text inside.
- **Stacked pill-on-pill-on-pill UI chrome**: Stacking a glowing brand pill + glowing emoji hook pill + glowing glass card + tilted glowing stamp on top of each other.
- **Raw OS emojis in headline pills/cards** (`🤖`, `🚀`, `🔥`): Use crisp editorial typography or custom monochrome/duotone SVG vector icons instead.

### Approved Editorial Palettes (Pick ONE per Project — Solid Surfaces, Zero Neon Glow)
1. **Deep Pine Editorial (Authoritative Dark-Ground + Crisp Solid Card — Proven Reference):**
   - Canvas: Solid Deep Pine `#04473A` (flat/matte, zero radial neon spotlight)
   - Primary Card Surface: Crisp Warm Off-White `#F4F2F6` with clean `#E2DFEA` hairline divider (zero outer glow)
   - Inner Contrast Inset: Solid Matte Slate Navy `#1E344B` with soft neutral shadow (`rgba(0,0,0,0.18)`)
   - Ink: `#1C2331` on light card, `#FFFFFF` on dark ground/inset
   - Single Accent: Warm Editorial Amber `#F5C518` (for key metric/CTA) or Soft Mint `#A7F3D0` (subtle brand mark only)
2. **Swiss Editorial Paper (Light-First — Highest Craft):**
   - Canvas: Warm Ivory `#F6F5F0`, Card: Pure White `#FFFFFF`, Hairline: `#DAD7CE`
   - Primary Ink: Matte Obsidian `#0D1117`, Secondary Ink: `#4B5563`
   - Single Accent: Disciplined Cobalt `#0A58DE` (semantic states only: Editorial Vermilion `#C83228`, Forest Emerald `#0E7C52`)
3. **Obsidian / Espresso Newsroom (Matte Dark-First — Zero Glow):**
   - Canvas: Matte Charcoal `#141416` or Warm Espresso `#1C1917`, Solid Contrast Card: Warm Paper `#F5F4F0` or Solid Slate `#1F2024`, Hairline: `#2E3036`
   - Primary Ink: Pure White `#FFFFFF` (on dark) / `#141416` (on paper card), Muted: `#9CA3AF`
   - Single Accent: One solid brand color (`#D97706`, `#0A58DE`, or `#DC2626`), zero blurred colored `box-shadow` halos.

**Contrast & Restraint Floor**:
- Every readable text element must pass **WCAG AA (>= 4.5:1 for body, >= 3:1 for large display >= 24px)**.
- **Max 1 Accent Color per Frame**: 1 matte ground + 1 crisp solid surface + at most 1 deliberate accent. Never color-code 3–4 nodes in neon cyan, pink, green, and orange simultaneously.
- **Solid Elevation Only**: Use flat crisp borders (`1px–2px` neutral) and soft neutral drop shadows (`rgba(0,0,0,0.12–0.22)`), never colored neon glow.

---

## 2. Typography & Layout Hygiene

- **Max 2 font families per composition**: One strong display/editorial serif or geometric headline font + one crisp sans-serif or monospace font for labels/metrics.
- **Tabular numbers for all counters & timers**: Always use monospace or `tabular-nums` so rolling metrics (`0% -> 92%`, `00:01 -> 00:30`) never jitter horizontally.
- **No uniform cookie-cutter card grids**: Vary visual rhythm across beats — pair one focal hero or asymmetric split (`16:9` + twin `9:16`, or wide ledger + stacked proof) instead of repeating identical 3-box grids on every scene.
- **Zero missing-glyph tofu boxes**: Never draw raw Unicode emojis inside Pillow / Canvas fonts that lack color emoji tables; draw crisp vector icons/badges or clean text instead.
- **Respect platform safe-zones**: Keep vital text out of top `200px` and bottom `340px` on `1080x1920` vertical reels.

---

## 3. Motion Anti-Slop (Cinema, Not PowerPoint)

| Slop Smell (Reject) | Editorial Standard (Apply) |
|---|---|
| Linear fades (`opacity: 0 -> 1` in `0.5s`) | Masked reveal + damped spring (`easeOutExpo` / `easeOutBack`) |
| Everything enters at the exact same frame | Staggered hierarchy: kicker (`0.00s`) -> headline (`0.08s`) -> focal visual (`0.18s`) -> proof/CTA (`0.30s`) |
| Static frozen hold between cuts | Subtle alive motion (`±3–4px` micro-drift or `1.00 -> 1.02` slow push) |
| Hard silent jumps between scenes | Beat-aligned audio whoosh/chime + clean voiceover sentence boundary (never cut mid-word) |
| Unscaled blurry preview vs export mismatch | Logical master coordinates scaled via `ctx.scale(outW / baseW, outH / baseH)` |

---

## 4. Copywriting Anti-Slop (Human Voice)

- **Ban filler AI buzzwords**: Avoid empty hype words (*"revolusioner"*, *"game-changer"*, *"di era digital saat ini"*, *"tingkatkan produktivitas tanpa batas"*).
- **Ban robotic punctuation & templates**: Avoid excessive em-dashes (`—`) stacked in every sentence and avoid repetitive 3-emoji bullet lists on every screen.
- **Show concrete specifics**: Replace vague claims with real, verifiable numbers and artifacts (`30fps H.264 + AAC 48kHz`, `10 template Word .docx`, `6 modular rules`, `skor ATS 28% -> 92%`).
- **Max 10–12 words per vertical beat**: Short, scannable lines beat walls of text on mobile screens.

---

## 5. Pre-Ship Anti-Slop Gate

Before exporting or sharing any final video/graphic, inspect at least **3 rendered frames** (`opening`, `midpoint`, `closing`) and verify:
1. Zero neon cyan/purple glow clichés or clashing multi-stop gradients.
2. Zero mid-word line wraps, clipped badges, or tofu emoji boxes.
3. Zero text-over-background contrast failures.
4. Clean voiceover/audio completion with no abrupt mid-syllable cutoffs.
