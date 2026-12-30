# Production Blueprint: SakuSains Video 014

**Judul:** Kenapa Cicak Bisa Menempel di Dinding, Bahkan Berjalan Terbalik?  
**Durasi Final:** `60.000 detik` (tepat `2.700 frame` @ `45 FPS` native)  
**Resolusi:** `1080 × 1920` (`9:16` vertikal)  
**Gaya:** Dokumenter Sains Sinematik (*Real Footage × 3D Scientific Reconstruction × Clean 2D Diagrams × Saku Mascot*)

## 1. Anti-Slop Design Read & Keputusan Visual (R-31)

> Reading this as: vertical science documentary short for Indonesian students and general audiences, in a warm macro-nature & clean laboratory-reconstruction visual language, dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

| Elemen | Keputusan | Alasan 1 Baris (R-31) |
|---|---|---|
| **Palet Utama** | Deep Slate Charcoal `#161B20` (latar mikro), Warm Sandstone `#D9CBB6` (dinding/teks sekunder), Organic Gecko Olive-Taupe `#8E886F` (kulit/jaringan), Accent Keratin Amber `#E2A84B` (sorotan kata kunci, setae, skala) | Memisahkan jelas antara dunia nyata yang hangat, struktur biologis organik, dan fokus ilmiah tanpa warna neon/AI slop |
| **Tipografi** | `'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif` | Geometris humanis dengan keterbacaan sangat tinggi di layar ponsel pada ukuran subtitle 36px |
| **Subtitle** | `bottom: 420px`, `left/right: 84px`, maks 2 baris, kartu gelap semi-transparan `#10141A` (92%) dengan border tipis | Mematuhi standar safe-zone TikTok/Reels/Shorts (`xmhE0imh.jpg`) dan kontras WCAG AA (>12:1) |
| **Pencahayaan 3D** | `RoomEnvironment` PMREM IBL + warm key light + cool rim light + soft hemisphere + `ACESFilmicToneMapping` | Menampakkan kontur mikroskopis lamellae, setae, dan spatulae secara nyata tanpa kesan plastik |
| **Karakter Saku** | 100% `Saku.md` (kulit `#D9A77F`, rambut `#25272B`, kacamata hitam matte `#252525`, jas `#F4F4F2`, baju dalam navy `#263B59`, tanpa `flipX`), hanya muncul di **Shot 02** dan **Shot 08** | Menjaga konsistensi maskot sebagai pemandu yang hadir seperlunya |
| **Kamera** | Transisi ruang kontinu dunia nyata -> kaki -> lamellae -> setae -> spatulae -> antarmolekul -> peeling -> kembali ke dunia nyata | Menghindari lompatan visual acak dan menjaga orientasi anatomi penonton |
| **Transparansi Ilmiah** | Badge kecil `Rekonstruksi Ilmiah 3D` dan sumber (`Autumn et al., 2000/2002/2006`) muncul pada adegan mikroskopis | Membedakan jelas antara rekaman nyata dan rekonstruksi CGI berbasis penelitian |

## 2. Pembagian Teknologi (Arsitektur Bersih)

- **Footage Nyata (`<OffthreadVideo>`):** Shot 01, Shot 02, Shot 08 (sumber Pixabay Video 4K/HD berlisensi).
- **Three.js (`@remotion/three`):** **Hanya di-mount pada Shot 03–07** (`frame 390–2405`) agar Shot 01/02/08 ringan dan render CPU `swangle` cepat.
  - `GeckoFootLamellaeScene3D` (Shot 03)
  - `SetaeForestScene3D` (Shot 04)
  - `SpatulaeVanDerWaalsScene3D` (Shot 05 & 06)
  - `PeelingBiomechanicsScene3D` (Shot 07)
- **2D Motion & Diagram:** SVG `stroke-dashoffset` draw-on callouts, skala logaritmik kontinu, diagram perbandingan bukan lem/pengisap, pengukur sudut `<30°` vs `>30°`, GSAP `parseEase` deterministik, Lottie-web SVG (`scale-ring.json`).
- **Audio:** Freesound CC0/CC BY multi-layer + ElevenLabs V4 manual (`voice.txt`).

## 3. Proyeksi Budget Render CPU-Safe VPS
- Baseline: 4 vCPU EPYC 7713, avg CPU busy 8%, RAM avail 3.76 GiB, no GPU.
- Video 013 merender 2.700 frame full-3D pada `720×1280` (~10,5 jam). Di Video 014, `ThreeCanvas` hanya aktif ~2.015 frame (~74% durasi) sementara Shot 01/02/08 (~685 frame) hanya video + overlay 2D cepat.
- Target cgroup: `CPUQuota=180%`, `MemoryHigh=2000M`, `MemoryMax=3000M`, `Nice=19`, `IOSchedulingClass=idle`, `--concurrency=1`, `ffmpeg -threads 2`.
- Resolusi `ThreeCanvas` (`720×1280` scaled `1.5×`) akan diuji benchmark per frame pada Phase 11; jika proyeksi terlalu lama, akan dioptimalkan ke `540×960` scaled `2×` tanpa mengorbankan detail geometri/pencahayaan.
