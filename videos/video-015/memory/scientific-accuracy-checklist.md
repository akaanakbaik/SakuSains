# Scientific Accuracy Checklist — SakuSains Video 015

Every box is cross-checked against `memory/research.md`, narration (`voice.txt`), 3D/GLSL code, and 2D diagrams.

- [x] **No pigment myth:** Clearly states soap bubbles are transparent and contain no rainbow pigment.
- [x] **Sandwich film structure:** Water core (`n ≈ 1.33`) between two surfactant monolayers (hydrophilic heads inward, hydrophobic tails outward).
- [x] **Surfactant role accurate:** Lowers surface tension and stabilizes film via elasticity (Gibbs-Marangoni) + repulsion.
- [x] **Realistic thickness scale:** Labels ~100–800 nm during colorful phase and `< 30 nm` for local black film.
- [x] **Two reflected rays explicitly shown:** Ray 1 (air → film outer surface) and Ray 2 (refracted into film, reflected at inner film → air boundary, exiting parallel).
- [x] **Phase shift explicitly included:** Ray 1 undergoes `180°` (`λ/2`) phase inversion (`n_air < n_film`); Ray 2 undergoes `0°` shift (`n_film > n_air`).
- [x] **Exact equations verified:** Constructive `2 n d cos(θ_t) = (m + 1/2) λ`; Destructive `2 n d cos(θ_t) = m λ`.
- [x] **Viewing angle & refractive index included:** Both `ThinFilmBubbleShader.ts` and `thinFilmPhysics.ts` compute Snell's law `cos(θ_t)` using `n = 1.33`.
- [x] **Constructive & destructive interference demonstrated:** Both 3D wave ribbons and 2D wave-sum oscilloscopes show in-phase addition vs out-of-phase cancellation.
- [x] **Pedagogical label applied:** Color-coded waves and magnified molecules are explicitly marked *Visualisasi pedagogis*.
- [x] **Color shifting accurately explained:** Gravity drainage + airflow + Marangoni currents shift local thickness `d(x,y,t)`, NOT moving pigment.
- [x] **Non-uniform thickness:** Full 3D bubble exhibits vertical gravity gradient + organic thickness variation, not uniform flat color.
- [x] **Black film scoped accurately:** Explained as a local ultra-thin region (`< ~30 nm`) where all visible wavelengths destructively interfere — never generalized to the whole bubble.
- [x] **Rupture mechanism balanced:** Thinning, evaporation, and disturbances destabilize the film before rapid retraction & droplet burst.
- [x] **No false footage claims:** Real licensed macro footage is distinguished from custom 3D physics visualization.
