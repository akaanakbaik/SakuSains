# Asset Manifest — SakuSains Video 015

Every external visual asset is verified from legal Pixabay Content License sources (commercial use allowed, zero watermarks). Raw originals stay in `assets/media/`; transcoded `45 FPS` clips live in `public/media/`.

| Asset Label | Provider & ID | Creator | Source URL | License & Attribution | Raw Res / Bytes | Format | Local Public Path | Scene(s) | Status |
|---|---|---|---|---|---|---:|---|---|---|
| `macro_soap_film_swirl` | Pixabay `220649` | `19168820` | `https://pixabay.com/videos/id-220649/` | Pixabay Content License (attribution optional) | `3840×2160` (`52,225,815 B`) | MP4 (`1080×1920`, `45 FPS`, muted) | `public/media/macro_soap_film_swirl.mp4` | S03 (`810–989`) | Verified |
| `macro_soap_film_interference` | Pixabay `220646` | `19168820` | `https://pixabay.com/videos/id-220646/` | Pixabay Content License (attribution optional) | `3840×2160` (`42,247,151 B`) | MP4 (`1080×1920`, `45 FPS`, muted) | `public/media/macro_soap_film_interference.mp4` | S07B (`3360–3554`) | Verified |
| `real_soap_bubbles_daylight` | Pixabay `10306184` | `Alexas_Fotos` | `https://pixabay.com/photos/soap-bubbles-summer-day-10306184/` | Pixabay Content License (attribution optional) | `4478×3016` (`70,180 B`) | JPEG (`1080×1920`) | `public/media/real_soap_bubbles_daylight.jpg` | S03 (`990–1124`) | Verified |

## Procedural & Original Assets (Owned by SakuSains)
- **3D Soap Bubble & Thin-Film Slab:** Custom GLSL `ThinFilmBubbleShader.ts` (Airy reflectance `n = 1.33`, CIE 1931 D65 9-band spectral integration). Clearly labeled as simulation/pedagogical visualization, never claimed as laboratory footage.
- **Saku Character Rig:** Vector SVG component faithful to `Saku.md` (`SakuCharacter.tsx` + `sakuMotion.ts`).
- **Social Platform Icons:** Minimalist custom geometric SVG icons in `videos/shared/social-outro/PlatformIcons.tsx`.
