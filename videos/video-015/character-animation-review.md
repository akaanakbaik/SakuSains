# Character Animation Review — Saku (Video 015)

**Standard:** `Saku.md` + `motion-design-skill/disney-principles.md` + `naltech-motion-skills/cartoon-character-rig-v2.md` + `emilkowalski/choreograph`

## Visual Inspection Summary (Stills Pass 1 → Pass 2)
- **Pass 1 defects caught directly in rendered PNGs:**
  1. `S01/S02`: Subtitle wrapped to 3 lines on longer cues → tightened wording + adjusted `fontSize: 31` (`bottom: 365px` for main scenes, `bottom: 265px` for S10 outro).
  2. `S02`: Blown 3D bubble overlapped Saku's face → shifted Saku left (`x=385`) and launched bubble upward-right (`bx=0.32..0.58`, `by=0.18..0.78`) cleanly past the wand ring.
  3. `S04/S05/S07/S08`: Saku's feet touched the top edge of the subtitle box → raised Saku cleanly above subtitle clearance across all science scenes (`y=1170..1230`, `scale=0.58..0.62`).
  4. `S08/S07`: Equirectangular pole pinching & horizontal noise seam visible on the 3D sphere → replaced `atan(z,x)` UV lookup with continuous 3D surface coordinates `normalize(vLocalPos)` + switched to `THREE.FrontSide`.
  5. `S04/S05/S08`: Diagram callout leader lines briefly drew across label text → fixed SVG paint order (lines drawn before rounded dark card backgrounds) and added matte backing boxes for >= 10:1 contrast.
- **Pass 2 verification (10 re-rendered stills inspected directly via `read_file`):**
  - **Identity:** Hair sweeps right, matte black rounded-rectangular glasses, warm beige `#D9A77F` skin, `#F4F4F2` lab coat, `#263B59` navy shirt, `#41434A` pants, `#F5F5F5` sneakers, **5 clear fingers**, **zero `flipX`**.
  - **Expressiveness:** S01 sincere wave & apology (`apologetic_warm`), S02 wand blow (`blow_bubble` → `amazed` gaze tracking rising bubble), S04–S07 active pointing/explaining, S08 `playful_surprised` burst reaction, S09 calm synthesis, S10 `warm_smile` gaze-turn & `present_outro` gesture sweeping across all 7 accounts.
  - **Social Outro Account Verification (`f_4520.png` & `f_4680.png`):** Every single handle verified visually byte-for-byte:
    - Website: `sakusains.akaa.dev`
    - Facebook: `@sakusains`
    - TikTok: `@sakusains`
    - Instagram: `@sakusains`
    - YouTube: `@SakuSains`
    - Threads: `@sakusains`
    - X: `@sakusains1`
