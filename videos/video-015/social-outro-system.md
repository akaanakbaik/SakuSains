# Social Outro System — `SakuSainsSocialOutro` (Standard for Video 015+)

**Canonical Reusable Package:** `videos/shared/social-outro/`  
**Active Video 015 Vendored Copy:** `videos/video-015/src/components/social-outro/`

## 1. Exact Verified Account Catalog (`socialAccounts.ts`)

| Platform | Handle / URL (Exact Case) |
|---|---|
| Website | `sakusains.akaa.dev` |
| Facebook | `@sakusains` |
| TikTok | `@sakusains` |
| Instagram | `@sakusains` |
| YouTube | `@SakuSains` |
| Threads | `@sakusains` |
| X | `@sakusains1` |

## 2. Layout & Safe-Area Geometry (`1080 × 1920`)
- **Top Header (`top: 158px`, `left/right: 72px`):** Brand badge + slogan `"SakuSains, pelajari dunia, pahami sains!"` (`48px`, `fontWeight: 800`, `-0.025em` tracking).
- **Character Zone (Left Third):** Saku slides smoothly to `x = 236, y = 1085, scale = 0.94`, gazing right toward the card and sweeping his right hand to present the accounts.
- **Social Catalog Card (Right Side):** `left: 456, top: 438, width: 548`, dark matte slate `#171F2A` with crisp `2px` neutral border, zero neon glow. Each row carries a custom minimalist geometric SVG icon (`PlatformIcons.tsx`), `18px` platform label, and `27px` exact handle for easy phone readability.
- **Subtitle Zone:** Cleanly positioned below the card at `bottom: 265px` during S10 so zero overlap occurs with Saku's face or any of the 7 accounts.

## 3. Choreographed Timing (`emilkowalski/choreograph` Adapted)
1. `0.00–0.45s`: Slogan header fades + rises (`easeOutQuart`), establishing Lead.
2. `0.55–1.07s`: Catalog card enters (`translateX` + `scale(0.95 → 1.0)`, never `scale(0)`), while Saku shifts gaze toward it.
3. `0.95–1.68s`: Non-uniform staggered entrance for the 7 account rows (`0.95, 1.12, 1.26, 1.38, 1.49, 1.59, 1.68s`) so the list reads as a wave rather than a rigid metronome.
4. `2.20–6.40s`: Subtle amber highlight sweeps down through each account (`0.6s/row`) synchronized with Saku's pointing hand sweep.
5. `0.00–9.00s`: Gentle continuous living push-in (`scale 1.00 → 1.024`) avoids frozen spans in `short_qa.py`.

## 4. Configurable Props for Video 016+
`localFrame`, `fps`, `slogan`, `brandTitle`, `subtitleNote`, `accounts`, `accentColor`, `cardBg`, `cardBorder`, `inkPrimary`, `inkSecondary`, `cardLeft`, `cardTop`, `cardWidth`, `children` (slot for Saku).

## 5. Reuse Instructions for Future Episodes
1. Copy `videos/shared/social-outro/*` into `videos/video-XXX/src/components/social-outro/` (keeps TypeScript and Remotion Webpack hermetic).
2. Update handles only in `videos/shared/social-outro/socialAccounts.ts` when brand accounts change.
3. Render `<SakuSainsSocialOutro localFrame={frame - outroStart} fps={fps}><SakuCharacter /></SakuSainsSocialOutro>`.
