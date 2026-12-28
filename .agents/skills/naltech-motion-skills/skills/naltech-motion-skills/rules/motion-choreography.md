# Rule: Motion Choreography & Kinetic Typography

Prevent programmatic videos from looking like flat PowerPoint slides.

## 1. Motion Curves & Physics
- Avoid linear interpolation (`t`) for entrances or camera moves. Use damped springs or cubic/expo out curves:
  ```ts
  export const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  export const easeOutBack = (t: number, s = 1.45) =>
    1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
  export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
  ```
- **Stagger hierarchy**: Enter kicker (`0.00s`) -> headline (`0.08s`) -> primary visual/metric (`0.18s`) -> supporting rule/CTA (`0.30s`).
- **Alive hold**: Nothing should freeze completely dead between cuts. Apply micro-drift (`±4px` vertical float or `1.00 -> 1.02` slow camera push) during hold phases.

## 2. Six High-Retention Editorial Templates
1. **Hook Statement**: Giant masked-reveal headline + accent underline sweep + crisp sub-headline.
2. **Counter Metric**: Fast eased number roll-up (`0 -> target`) in tabular monospace (`font-variant-numeric: tabular-nums`) + unit callout.
3. **Bar Chart Comparison**: Sequential horizontal/vertical bars growing with spring overshoot + bold delta badge.
4. **Before vs After Split**: High-contrast two-column comparison card with strike-through vs active highlight.
5. **3-Step Process**: Numbered editorial ledger rows sliding in one beat at a time (`01`, `02`, `03`).
6. **Promo Price Plate**: Clean crossed-out regular price -> bold promo price + solid high-contrast CTA plate.

## 3. Aspect Ratio Scaling Rule
- Design master coordinates in logical units (`1080x1920` for `9:16`, `1920x1080` for `16:9`, `1080x1080` for `1:1`).
- When rendering to a preview canvas at half resolution, scale the Canvas 2D context once via `ctx.scale(outW / baseW, outH / baseH)` so typography, line widths, and padding stay identical between preview and final Full HD export.

## 4. Anti-Slop Checklist
- Max **2 font families** per video (e.g., strong serif/display headline + clean sans/mono metadata).
- Max **12 words per beat** on vertical `9:16` frames.
- Never place low-contrast colored text on tinted neon backgrounds. Verify >= 4.5:1 text contrast.
