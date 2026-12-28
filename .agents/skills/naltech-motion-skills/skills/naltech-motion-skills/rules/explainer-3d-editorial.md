# Rule: 3D Editorial Explainer Stages

Create crisp newsroom / tech-journalism 3D explainer scenes (`1920x1080` landscape or `1080x1920` vertical) without heavy 3D asset bloat.

## 1. Core Stage Archetypes
1. **Perspective Monolith (`monolith`)**:
   - Vanishing-point perspective floor grid receding toward horizon (`y = 0.58 * H`).
   - Elevated 3D card/monolith with extruded side thickness, crisp top accent bar, bold hero stat/title, and subtle contact shadow on the grid floor.
2. **Timeline Pillars (`timeline`)**:
   - Stepped milestone cards connected by a crisp solid vertical rail (`01`, `02`, `03`) entering sequentially with staggered spring ease (zero neon glow).
3. **Side-by-Side Comparison (`compare`)**:
   - Left card (muted / old workflow) vs right card (highlighted single editorial accent border / new workflow) tilted subtly inward toward the viewer.

## 2. Camera & Depth Principles
- Maintain a **clean matte editorial studio canvas** (e.g., Solid Deep Pine `#04473A`, Warm Ivory `#F6F5F0`, or Matte Charcoal `#141416` — NEVER dark navy `#020611`/`#07111F` with glowing blue/cyan radial spotlights) paired with crisp solid high-contrast surfaces (`#F4F2F6` / `#FFFFFF` paper cards and `#1E344B` matte slate panels) so numbers and headlines remain razor-sharp even after heavy YouTube/TikTok compression.
- Add gentle parallax (`cameraX = sin(t * 0.7) * 14`) between the background perspective grid, midground monolith, and foreground lower-third.

## 3. Broadcast Lower-Third Overlay
- Always anchor a crisp lower-third caption strip near the bottom safe zone (`height ~74px`, dark translucent plate with high-contrast `#FFFFFF` text) so viewers watching on mute immediately understand every scene.
- Top HUD bar shows scene counter (`01 / 03 · SCENE LABEL`) on the left and `@handle` on the right.
