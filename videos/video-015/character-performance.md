# Character Performance Plan — Saku (Video 015)

**Reference:** `Saku.md` (100% locked identity: `#D9A77F` skin, `#25272B` side-swept hair to Saku's right, `#252525` matte glasses, `#F4F4F2` lab coat, `#263B59` navy shirt, `#41434A` trousers, `#F5F5F5` sneakers, 5 clear fingers, **ZERO `flipX`**).

## Acting Principles Applied
- **Motion Design Skill (`disney-principles.md`):** Anticipation before every gesture (wand raise, point, outro reveal), follow-through on lab-coat lapels & hem, arcs for hand travel, weight shifts across hips.
- **Naltech Rig V2 (`cartoon-character-rig-v2.md`):** Head rotation strictly anchored at neck pivot `(0, -76)`, eye gaze `(gazeX, gazeY)` actually tracking objects on screen, closed resting mouth when silent (zero lip-flapping during SFX pauses).
- **Emil Kowalski (`choreograph`):** Never wave continuously; every gesture starts on a story beat, peaks on the key word, and settles calmly.

## Scene-by-Scene Performance Beats

| Scene | Frame Range | Screen Pos (`x, y, scale`) | Weight / Lean | Arms & Hand Poses | Face / Gaze | Prop / Interaction |
|---|---|---:|---|---|---|---|
| **S01** | `0–539` | `540, 995, 1.24` | Slight settle-in from left, gentle sway | Warm wave (`0–130`), soft palm-to-chest apology (`140–360`), welcoming open hand (`370–539`) | `warm_smile` → `apologetic_warm` → `warm_smile`; eye contact `(0, 0)` | None (intimate friend greeting) |
| **S02** | `540–809` | `475, 1005, 1.20` | Slight anticipation lean back then forward | Right hand raises bubble wand (`pinch_wand`); left steadies chest | `curious` → `blow_bubble` (`590–665`) → `amazed` tracking bubble upward `(0.45, -0.55)` | Vector soap-bubble wand with shimmering soap ring film |
| **S03** | `810–1124` | Corner reaction (subtle) / off-screen during full macro | Balanced | Brief `point_target` upward at macro bubble | `curious`, gaze `(0.3, -0.4)` | Real macro bubble footage hero |
| **S04** | `1125–1619` | `235, 1265, 0.72` | Slight lean right toward diagram | Right arm `point_target` up-right toward water core & surfactant heads | `explain_focused`, gaze `(0.65, -0.35)` | Interacts with 3D cross-section cutaway |
| **S05** | `1620–2339` | `845, 1275, 0.70` | Subtle weight shift left | Left arm `palm_up_explain` & tracks Ray 1 then Ray 2 | `explain_focused` → `amazed` at wave sum, gaze `(-0.65, -0.35)` | Observes 3D rays & 2D oscilloscope |
| **S06** | `2340–3059` | `225, 1275, 0.70` | Upright relaxed | Right arm `palm_up_explain` rising smoothly as thickness `d` increases | `curious` → `explain_focused`, gaze `(0.60, -0.32)` | Mirrors live thickness sweep `120 → 750 nm` |
| **S07** | `3060–3554` | `220, 1280, 0.66` | Subtle sway | Right arm `point_target` upward toward thinning crown | `curious` → `explain_focused`, gaze `(0.65, -0.50)` | Guides viewer to swirling top region |
| **S08** | `3555–4004` | `225, 1280, 0.68` | Anticipation crouch, tiny surprise bounce on pop | Hands open quickly (`both_open_wonder`) at exact pop frame `3840` | `curious` → `playful_surprised` (`3840–3940`) → `warm_smile` | Reacts directly to real bubble rupture |
| **S09** | `4005–4319` | `400, 1020, 1.12` | Calm balanced stance | `both_open_wonder` → relaxed open palm toward floating bubble | `warm_smile` / `amazed`, gaze `(0.25, -0.15)` | Single calm floating iridescent bubble |
| **S10** | `4320–4724` | `258, 1090, 0.94` | Smooth slide settle left | `wave_warm` on `"SakuSains"`, then right hand `present_outro` pointing at Social Catalog Card | `warm_smile`, gaze turns smoothly toward catalog `(0.75, -0.05)` then back to viewer `(0, 0)` | Directly presents 7-platform `SakuSainsSocialOutro` |
