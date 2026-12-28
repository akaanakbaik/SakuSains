# Rule: 9:16 Cartoon Podcast Shorts & Lip-Sync

Build high-retention faceless animated podcast clips (`1080x1920`, `30fps`) tailored for TikTok, Instagram Reels, and YouTube Shorts.

> **Recommended Character Engine (V2):** Always pair this rule with [`cartoon-character-rig-v2.md`](cartoon-character-rig-v2.md) for the upgraded **Storybook Editorial Cartoon Rig** (rounded-bean head, almond/half-moon eyes with directional gaze, real layered outfits, 4-finger hand gestures, warm cream podcast table, and full-bleed full-body cutaway worlds).

## 1. Vertical Safe-Zone Layout (`1080x1920`)
- **Top Safe Margin (`0..210px`)**: Reserved for platform search/following overlay. Place source credit / channel pill at `y = 148..200px` (top-left, vector mic icon — zero OS emojis).
- **Editorial Headline & Prop Zone (`250..840px`)**: Single punchy `1–3` word tilted cream/red editorial stamp (`y ≈ 275px`) + custom vector props (spinning wall clock, clapperboards, thought cloud, smartphone) — avoid cluttered 2-line AI "explain-the-joke" banners.
- **Stage Layer (`840..1295px`)**:
  - **Studio Mode (`seatMode="desk"`)**: 2 or 3 hosts behind a **warm cream podcast table (`y = 1296px`, `#F3F1E6`)** with dark tabletop boom mics and matte coffee mugs.
  - **Full-Bleed Cutaway Mode (`seatMode="fullBody"`)**: Switch the whole `1080x1920` canvas into the story world (NO clunky white picture-frame border box!) and keep full-body characters' shoes strictly **above `y = 1295px`** so legs never collide with bottom captions.
- **Word-Synced Caption Zone (`1330..1560px`)**: High-contrast speaker pill + bold stroked caption text with warm yellow highlight (`#FACC15`), sitting cleanly on the cream desk or below the cutaway floor line.
- **Bottom Safe Margin (`1580..1920px`)**: Reserved for platform username, audio ticker, and description overlay. Anchor subtle brand watermark near the very bottom (`y ≈ 1820px`).

## 2. Expressive Character Rig V2 & Acting (See `cartoon-character-rig-v2.md`)
- Keep thick consistent deep-ink outlines (`5.5px–6.5px` at `1080px` width) for crisp readability on small phone screens.
- Use modular V2 character features without redrawing external assets:
  - **Head & Face**: Elongated rounded-bean head rotated around neck `(0, 44)`, inner-curl ears, layered hair highlights, optional `braces` & glasses, 8 eye modes (`normal`, `happy`, `sleepy`, `sleeping`, `smug`, `spiral`, `wink`, `angry`), and directional gaze (`lookDir: "left" | "center" | "right"`).
  - **Outfits**: `hoodie` (drawstrings + kangaroo pocket), `jacket` (suede collar + white tee + brass buttons), `polo` (stripes + white collar), `tee`, `suit`.
  - **4-Finger Articulated Poses**: `rest`, `wave`, `point`, `hipPoint`, `giggleCover` (foreground Z-order), `rubEye` (foreground Z-order), `thumbsUp`, `handsOnHips`, `doubleFist`, `slapTable`.
  - **Comic Face FX**: Head-locked `gloom`, `sweat`, `sleepZzz`, and `dizzyStars`.
- **Frame-0 Cover Thumbnail Rule**: Never start frame `0` on black or `opacity: 0`. Compose Frame 0 as a bright, high-CTR hero poster (expressive characters + readable title inside the `4:5` / `1:1` profile-grid crop center) and export `out/<slug>_thumb.png`.

## 3. Zero-Swap Lip-Sync & Silent-Mouth Lock (30fps Envelope)
Map normalized RMS audio amplitude `a ∈ [0, 1]` at frame `f` strictly via a shared `getCharacterVoiceState(frame, fps, speakerId, transcript, rms)` helper:
- **Silent Listeners Stay CLOSED**: When `speaking === false && laughing === false`, lock mouth to its closed resting expression (`smile`, `wideGrin`, `smirk`, `wavy`, `grimaceTongue`) — never flap an inactive host's mouth!
- **Audible Laugh Only**: Set `laughing={true}` only when that character is genuinely heard laughing in the audio (`laughingSpeakers`).
- **Active Speaker Mouth Shapes** (`speaking || laughing`):
  - `a < 0.08`: Closed resting smile/line
  - `0.08 <= a < 0.25`: Small oval opening
  - `0.25 <= a < 0.55`: Medium speaking mouth with tongue/inner shadow
  - `a >= 0.55`: Wide expressive open mouth (laughter / emphasis)

If no external audio file is uploaded, drive a natural speech cadence envelope (`sin` + word-boundary pulses) strictly when `beat.speaker` is active.
