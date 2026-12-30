# Scientific Research — SakuSains Video 015

**Title:** Kenapa Gelembung Sabun Punya Banyak Warna?  
**Topic:** Optics — Wave Interference — Thin-Film Interference & Soap Film Fluid Mechanics  
**Access Date:** 2026-12-30  
**Methodology:** Independent multi-source academic literature synthesis (zero non-commercial skill templates copied).

## 1. Research Questions

1. Apa struktur fisik lapisan film gelembung sabun, dan mengapa gelembung bukan bola padat berwarna?
2. Bagaimana dua berkas cahaya pantul pada batas film menghasilkan warna melalui interferensi?
3. Apa peran perubahan fase saat refleksi pada batas udara-sabun vs sabun-udara?
4. Bagaimana ketebalan film ($d$), indeks bias ($n$), dan sudut bias ($\theta_t$) menentukan panjang gelombang yang diperkuat atau dilemahkan?
5. Mengapa pola warna pada gelembung sabun selalu bergerak dan berubah-ubah?
6. Mengapa bagian paling tipis dapat tampak gelap (*black film*) dan bagaimana gelembung akhirnya pecah?

## 2. Authoritative Sources

| ID | Author / Institution | Year | Title & Section Used | URL | Verification Focus |
|---|---|---|---|---|---|
| S1 | OpenStax (Ling, Sanny, Moebs — Rice University) | 2016/2023 | *University Physics Volume 3*, Ch. 3.4 *Interference in Thin Films* | `https://openstax.org/books/university-physics-volume-3/pages/3-4-interference-in-thin-films` | Reflection phase shift ($180^\circ$ / $\lambda/2$ at higher $n$), constructive/destructive conditions for soap films in air |
| S2 | Rod Nave, HyperPhysics (Georgia State University) | n.d. (ongoing) | *Thin Film Interference — Soap Bubble* | `http://hyperphysics.phy-astr.gsu.edu/hbase/phyopt/soapfilm.html` | $n_{\text{soap}} \approx 1.33$, phase inversion at front surface, black-film limit as $t \to 0$ |
| S3 | Cyril Isenberg (University of Kent / Dover) | 1992 | *The Science of Soap Films and Soap Bubbles* (via SoapBubble.dk optical formulation) | `https://soapbubble.dk/en/articles/color-formation` | Oblique incidence optical path $2 n d \cos\theta_t$, reflection intensity $I_r = 4 I_i R \cos^2(\frac{2\pi}{\lambda} n d \cos\theta_t + \frac{\pi}{2})$, black film |
| S4 | UNSW School of Physics (Physclips / Sydney) | n.d. | *Soap Bubbles and Thin Films* | `https://www.animations.physics.unsw.edu.au/` | Aqueous core, gravity drainage, shifting bands from nanometer-to-micrometer thickness variation |
| S5 | ICTS (International Centre for Theoretical Sciences) / Wikipedia Soap Film Physics | 2020–2026 | Surfactant sandwich structure, amphiphilic orientation, Gibbs-Marangoni elasticity, Newton black film | `https://en.wikipedia.org/wiki/Soap_film` | Hydrophilic heads inward in water, hydrophobic tails outward, Marangoni self-healing flow, 5–30 nm black film |
| S6 | *Physical Review Letters* (APS) & *Physics of Fluids* (AIP) | 2017–2024 | Bubble thinning, evaporative cooling, and Taylor-Culick film rupture velocity ($U = \sqrt{2\gamma/\rho h}$) | `https://journals.aps.org/prl/` / `https://pubs.aip.org/aip/pof` | Rupture initiation by drainage + evaporation + disturbances, expanding rim, film droplets |

## 3. Core Scientific Findings (Established Facts)

### 3.1 Structure of a Soap Film (No Pigment)
- A soap bubble is a hollow pocket of air enclosed by an ultra-thin liquid **sandwich film**: a core layer of water (often with trace stabilizers such as glycerol) sitting between **two monolayers of surfactant molecules**.
- Surfactants are amphiphilic: **hydrophilic (water-loving) heads** face inward into the water core; **hydrophobic (water-fearing) tails** point outward toward the air on both the outer and inner surfaces.
- Surfactants lower the surface tension of water and provide electrostatic/steric repulsion plus **Gibbs-Marangoni elasticity** so the thin film does not immediately collapse.
- Film thickness spans roughly **tens of nanometers to over 1,000 nanometers (1 µm)**, which directly overlaps the visible light spectrum (~380–700 nm).
- Refractive index of the soap solution is approximately **$n \approx 1.33$** (close to pure water; air is $n \approx 1.00$).

### 3.2 Thin-Film Interference & Reflection Phase Shifts
When white light strikes the bubble wall at angle of incidence $\theta_i$, it reflects from two boundaries:
1. **Boundary 1 (Outer Surface, Air $\to$ Soap, $n_1 = 1.00 < n_2 \approx 1.33$):** Ray 1 reflects from a medium of higher refractive index and undergoes a **$180^\circ$ ($\lambda/2$) phase shift** (inversion).
2. **Boundary 2 (Inner Surface, Soap $\to$ Air, $n_2 \approx 1.33 > n_3 = 1.00$):** The refracted ray enters the film (Snell's law: $\sin\theta_i = n\sin\theta_t$), travels across and reflects from a lower-index medium with **$0^\circ$ phase shift**, then exits parallel to Ray 1.

The extra **optical path difference (OPD)** traveled by Ray 2 inside the film is:
$$\Delta = 2 n d \cos\theta_t$$

Because **exactly one** ray receives a $\lambda/2$ phase shift on reflection:
- **Constructive interference (bright / reinforced color):**
  $$2 n d \cos\theta_t = \left(m + \frac{1}{2}\right)\lambda, \quad m = 0, 1, 2, \dots$$
- **Destructive interference (dim / canceled color):**
  $$2 n d \cos\theta_t = m\lambda, \quad m = 0, 1, 2, \dots$$

For a physically accurate multi-bounce soap-film shader, the **Airy formula** gives exact spectral reflectance per wavelength:
$$R(\lambda) = \frac{r_1^2 + r_2^2 + 2 r_1 r_2 \cos(\delta)}{1 + r_1^2 r_2^2 + 2 r_1 r_2 \cos(\delta)}, \quad \delta = \frac{4\pi n d \cos\theta_t}{\lambda}$$
with $r_1 = \frac{n_0 - n_1}{n_0 + n_1} \approx -0.141$ and $r_2 = \frac{n_1 - n_0}{n_1 + n_0} \approx +0.141$ (normal incidence baseline). Because $r_1$ and $r_2$ have opposite signs, the $\pi$ phase inversion is naturally encoded, so $d \to 0 \implies R(\lambda) \to 0$ across all visible wavelengths.

### 3.3 Why Colors Shift and Swirl
- A soap bubble NEVER has uniform thickness everywhere.
- **Gravity drainage** pulls liquid downward, tending to thin the top and thicken the bottom.
- **Airflow** and the **Marangoni effect** (surface tension gradients created when a stretched area runs low on surfactant) pull liquid back upward and sideways in swirling eddies.
- Because both local thickness $d(x,y,t)$ and viewing angle $\theta_t$ change continuously, different visible wavelengths meet the constructive/destructive conditions moment by moment. The moving colors are **changing optical interference**, not moving pigment.

### 3.4 Black Film & Why Bubbles Pop
- When the thinnest region (often the upper crown of an older bubble) drains down to roughly **5–30 nm** ($d \ll \lambda$), the optical path difference approaches zero while the $180^\circ$ phase shift at the front surface remains.
- All visible wavelengths interfere **destructively** in reflection, making that local patch look dark or nearly invisible (**common black film** / **Newton black film**). *Important caveat:* This applies specifically to ultra-thin regions, NOT the entire young bubble.
- Continued **evaporation** (which also cools the film), thinning, and mechanical/airflow disturbances push the film past stability. Surface tension then violently retracts the film edge at roughly the **Taylor-Culick velocity** ($U = \sqrt{2\gamma/\rho h}$), breaking the rim into tiny droplets.

## 4. Facts vs. Analogies vs. Visual Simplifications

| Category | Item in Video 015 | Honest Classification |
|---|---|---|
| Established Fact | No pigment; water core between two surfactant monolayers ($n \approx 1.33$) | Verified physics (S1, S2, S5) |
| Established Fact | Ray 1 gets $\lambda/2$ ($180^\circ$) phase shift; Ray 2 gets $0^\circ$; OPD $= 2 n d \cos\theta_t$ | Verified optics (S1, S2, S3) |
| Established Fact | Colors shift via drainage, airflow, Marangoni flow, and viewing angle | Verified fluid optics (S3, S4, S5) |
| Established Fact | Thinning below ~30 nm forms local dark *black film* via total destructive interference | Verified (S2, S3, S5) |
| Visual Simplification | Macroscopic wave ribbons and discrete wavelength colors in S05 | Pedagogical representation (labeled on-screen: *Visualisasi pedagogis*) |
| Visual Simplification | Surfactant molecules scaled up dramatically as spheres + tails in S04 | Pedagogical cutaway (labeled with approximate nm scale) |
| Educational Analogy | Film wall as a "lapisan sandwich super tipis" | Everyday Indonesian analogy aiding intuition without altering physics |
| Excluded Detail | Exact polarization-split Fresnel $r_s/r_p$ curves for oblique angles | Omitted from narration for clarity; shader uses unpolarized scalar Airy reflectance with Snell's law $\cos\theta_t$ |

## 5. Claims Safe for Narration vs. Forbidden Claims

### Safe Claims
- "Gelembung sabun itu sebenarnya bening dan tidak punya pigmen warna."
- "Dindingnya berupa lapisan air amat tipis, hanya ratusan nanometer, yang diapit dua lapis molekul surfaktan."
- "Cahaya memantul dua kali: dari permukaan luar dan permukaan dalam film."
- "Pantulan dari batas luar mengalami pembalikan fase setengah gelombang, sedangkan pantulan dari dalam tidak."
- "Dua pantulan ini bertemu: sebagian warna saling menguatkan, sebagian lain saling melemahkan."
- "Warna yang kita lihat bergantung pada ketebalan film dan sudut pandang."
- "Karena air tertarik gravitasi dan tergeser udara serta tegangan permukaan, ketebalannya terus berubah sehingga polanya bergerak."
- "Di bagian paling tipis, di bawah sekitar tiga puluh nanometer, hampir semua cahaya tampak saling meniadakan sehingga tampak gelap (*black film*)."

### Forbidden Claims (Zero Tolerance)
- Saying soap bubbles contain rainbow pigment or paint.
- Saying the colors come only from prism refraction/dispersion.
- Showing interference with only one light ray or omitting the reflection phase shift.
- Drawing colored particles shooting out of the bubble.
- Claiming the whole bubble has uniform thickness or identical patterns on every bubble.
- Claiming the entire bubble turns black at once (only the ultra-thin region forms black film).
- Presenting 3D shader/cross-section simulations as raw laboratory footage.
