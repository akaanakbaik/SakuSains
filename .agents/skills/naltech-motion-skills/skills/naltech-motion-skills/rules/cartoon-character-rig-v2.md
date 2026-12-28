# Rule: Storybook Editorial Cartoon Character Rig V2 (Desk + Full-Body)

Upgrade flat/generic circle-head podcast avatars into high-craft **Storybook Editorial Cartoon** characters (`1080x1920`, `30fps`) with expressive faces, real layered outfits, 4-finger articulated hand gestures, and seamless switching between **podcast desk** and **full-bleed full-body cutaway worlds**.

---

## 1. Anatomy & Proportions (Unified Single Rig — Zero Detached Parts)

Every character MUST be rendered as a **single unified vector/SVG/Canvas rig** anchored at origin `(0, 0)` (head center) with consistent deep-ink outlines (`#161922`, `5.5px–6.5px` stroke width at `1080px` canvas width):

1. **Elongated Rounded-Bean Head (`172×190`, `rx: 76`)**:
   - Soft inner ear curls on both sides (`translate(±86, -42)`).
   - Subtle curved cartoon nose + warm cel-shade along the right contour.
   - **Layered Hair / Headgear** clipped cleanly to the head silhouette, with a subtle top highlight sheen (`#3B4254` on dark hair) or backwards/front baseball cap, peci, hijab, or bob.
   - **Neck Pivot Rule**: Rotate the entire head group (ears, face, eyes, glasses, mouth, hair, and face FX) ONLY around the neck joint `(0, 44)` (`rotate(headTilt, 0, 44)`). Never rotate the whole body around `(0, 0)` (which detaches the waist from the desk or legs).
2. **Expressive Almond / Half-Moon Eyes + Directional Gaze**:
   - Support 8 distinct eye modes:
     - `normal` (almond sclera + dark pupil + white catchlight + natural blink every ~3.5–4s)
     - `happy` (joyful upward curved arcs `^ ^`)
     - `sleepy` (half-lidded horizontal upper eyelids)
     - `sleeping` (closed downward arcs `u u`)
     - `smug` (diagonal half-lidded roasting stare)
     - `spiral` (concentric dizzy spirals)
     - `wink` (one `>` eye + one open expressive eye)
     - `angry` (slanted brows + furrowed crease)
   - **Directional Gaze (`lookDir: "left" | "center" | "right"`)**: Shift pupils `±7px` horizontally so hosts actually look at the person speaking or getting roasted instead of staring blankly forward.
3. **Glasses & Braces (Optional Character Identity)**:
   - Thick rounded-square or circular frames centered cleanly across the eye bridge so pupils remain clearly visible inside the lenses.
   - Optional metallic `braces` across wide toothy grins for instantly recognizable youth/comedic personas.
4. **Detailed Real Outfits (`outfit` Presets)**:
   - `hoodie`: Back hood collar behind neck, two vertical cream drawstrings with ink outlines, trapezoid kangaroo pocket, ribbed hem.
   - `jacket`: Open front revealing inner white/cream T-shirt, folded contrast suede lapels, chest flap pocket with brass snap, vertical brass buttons, waistband.
   - `polo`: Bold horizontal stripes, white vertical buttoned placket with 2 buttons, crisp white collar flaps, contrast dark sleeves.
   - `suit`: Crisp white V-shirt + knotted contrast tie clipped inside torso.
   - `tee`: Clean crew-neck with subtle cel-shading.
   - **Sleeve Consistency Rule**: Derive one shared `sleeveColor` (e.g. dark `#1E222B` for striped polo, `shirtColor` for hoodie/jacket) and apply it across **every** arm pose so sleeves never suddenly change color mid-gesture.

---

## 2. Articulated Arms, 4-Finger Hands & Foreground Z-Order

Never leave characters with frozen arms glued to their sides. Render curved rounded-cap sleeves (thick ink outer stroke `36px` + colored inner fill `25px`) ending in clean **4-finger cartoon hands** (`down`, `open`, `pointLeft`, `pointRight`, `thumbUp`, `fist`):

- **Standard Arm Poses (`armPose`)**:
  - `rest` — relaxed arms with cuffs beside torso
  - `waveLeft` / `waveRight` — sinusoidal friendly wave
  - `pointLeft` / `pointRight` — extended pointing arm across to co-host
  - `hipPointLeft` / `hipPointRight` — one hand on hip + other arm pointing (classic roasting stance)
  - `thumbsUpLeft` / `thumbsUpRight` — confident approval gesture
  - `handsOnHips` — proud full-body stance
  - `doubleFist` / `slapTable` — hyped or comedic table slam
- **Face-Touching Foreground Poses (CRITICAL Z-ORDER)**:
  - `giggleCover` — right hand curving inward over the mouth corner while giggling
  - `rubEye` — left fist curving inward up to the eye/cheek (tired, embarrassed, defeated)
  - **Z-Order Rule**: Render normal/low arms **behind** the torso/head, but render `giggleCover` and `rubEye` **AFTER the head group** so the forearm and hand cleanly overlap the chin/cheek without getting clipped behind the face!

---

## 3. Dual Stage Modes: Podcast Desk vs. Full-Bleed Full-Body Cutaways

### Mode A: Editorial Podcast Desk (`seatMode="desk"`)
- **Matte Acoustic Studio Wall**: Soft vertical panel bands in curated mood palettes (matte charcoal `#343742`, muted plum `#423452`, slate teal `#345B6E` — zero neon glow).
- **Warm Cream Podcast Table (`y = 1296px`)**: Full-width `#F3F1E6` table surface with `#E6E2D3` top lip, 2 dark matte tabletop boom microphones, and 2 matte coffee mugs near the outer edges.
- **Caption Fit**: Place word-synced captions cleanly ON the cream table surface (`y = 1340..1540px`) so dialogue never overlaps the characters' torsos or microphones.

### Mode B: Full-Bleed Full-Body Cutaway Worlds (`seatMode="fullBody"`)
- **NO Clunky Picture-Frame Boxes**: Never trap cutaway illustrations inside a tiny white-bordered rectangle! Switch the entire `1080×1920` canvas into the cutaway world (e.g. warm peach polka-dot studio wall with spinning clock & clapperboards, midnight starry dream sky with puffy clouds, deep navy counter-attack floor, or mint-teal smartphone prop backdrop).
- **Full-Body Legs & Footwear**:
  - `shorts`: Short trousers + bare calves + two-tone sneakers.
  - `trousers`: Full-length pants + either solid sneakers or **patterned cream socks/slippers** (`shoeStyle: "patterned"`).
- **Mandatory Full-Body Caption Clearance (`feet <= 1295px`)**:
  - Position full-body characters and horizon/ground lines (`y ≈ 1165–1245px`) so every character's shoes rest cleanly **above `y = 1295px`**, leaving `y = 1340..1560px` 100% unobstructed for the speaker badge and word-synced captions!

---

## 4. Built-In Comic Face FX & Editorial Top Headline Stamps

- **Head-Locked Comic Face FX** (always rendered inside the rotated head group so they move in lockstep):
  - `gloom`: Vertical purple-grey shading bars across the forehead (defeat / existential dread).
  - `sweat`: Glossy cyan teardrop with white highlight on the temple.
  - `sleepZzz`: Floating stacked `Z z z` drifting upward (avoid stacking simultaneously with a thought-cloud `"ZZZ..."` text).
  - `dizzyStars`: Elliptical halo + 3 orbiting golden 5-point stars above the crown.
- **Tilted Editorial Headline Stamp (`EditorialHeadlineStamp`)**:
  - Single punchy `1–3` word tilted pill (`rotate(-1.6deg)`) at `y = 270..285px` in warm cream (`#FAF6E8`) or editorial vermilion (`#DC3522`) with thick `#161922` ink outline and hard offset shadow.
  - **Auto-Fit Width Formula (Zero Overflow)**:
    ```ts
    const fontSize = text.length > 18 ? 48 : text.length > 14 ? 54 : 60;
    const w = Math.min(920, Math.max(460, Math.round(text.length * fontSize * 0.78 + 116)));
    ```

---

## 5. Strict Zero-Swap Lip-Sync & Silent-Mouth Lock

Never hardcode `speaking={true}` or pass global audio amplitude to non-speaking characters:

1. **Single Source of Truth (`getCharacterVoiceState`)**: Drive EVERY character's `{ speaking, laughing, mouthOpen }` from the exact same `TRANSCRIPT` array used by the bottom captions + the pre-computed `30fps` RMS envelope.
2. **Silent-Mouth Lock**: When `speaking === false && laughing === false`, lock the mouth strictly to a **closed resting shape** (`smile`, `wideGrin`, `smirk`, `wavy`, `grimaceTongue`, or `yawn` only when sleeping) — NEVER flap or open a listener's mouth just because the joke is funny!
3. **Audible-Laugh Only**: Enable `laughing={true}` ONLY on transcript segments where that specific character is genuinely heard laughing in the audio track (`laughingSpeakers: [...]`).
4. **Cross-Talk Only When Real**: Use `coSpeakers: [...]` only when two speakers genuinely overlap in the audio.
