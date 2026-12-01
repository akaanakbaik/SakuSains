# Visual Direction & Anti-Slop Design Read: Video 003

## 1. Anti-Slop Three Dials
- **ENERGY: 2 (Balanced-Cinematic)** — Hangat, komunikatif, dan sinematik seperti miniatur dokumenter sains; tidak berisik dengan efek acak dan tidak kaku seperti slide presentasi.
- **RHYTHM: 3 (Varied)** — Setiap adegan memiliki perubahan skala, sudut kamera, dan komposisi yang termotivasi (Extreme CU meja makan -> Medium Shot interaksi -> Continuous 3D Dive -> Oblique Side Cutaway -> Vertical Neural Tracking -> Macro Top-Oblique Glottis -> Full-System Orbit -> Return to World).
- **MOTION: 3 (Choreographed)** — Gerakan deterministik berbasis `useCurrentFrame()` dengan kurva easing terukur, anticipation/recoil pada cegukan, kontraksi fisiologis akurat, dan tidak ada static hold datar.

## 2. Purpose-Gate Justifications (Anti-Slop R-31)
- **2D + 3D Hybrid Split:** Karakter Raka dan Saku tetap 2D vektor bersih sesuai `Saku.md` agar identitas maskot dan ekspresi wajah tajam; organ anatomi (sangkar rusuk, paru-paru, diafragma, lambung, jalur saraf, laring/glotis) dibangun dalam 3D procedural Three.js (`@remotion/three`) agar volume, bentuk kubah ganda, hubungan spasial, dan rotasi kamera benar-benar membantu pemahaman mekanisme.
- **Color Palette (Core + Accent):**
  - *Dunia Nyata (Adegan 1, 2, 8):* Latar interior krem hangat (`#F4EFE6`), aksen kayu meja (`#C89F74`), biru air jernih (`#6CB4EE`) untuk nuansa keseharian yang ramah.
  - *Ruang Anatomi 3D (Adegan 3 - 7):* Latar ruang medis dalam biru-slate gelap terkontrol (`#0F1A2B` ke `#16263D`, cukup terang agar siluet dan kedalaman terbaca jelas), warna jaringan biologis natural (paru-paru dusty rose `#D48A8A`, otot diafragma & interkostal terakota-merah otot `#C65A52`, tendon sentral gading `#E8DDD0`, tulang rusuk gading hangat `#E5DEC9`, jalur saraf emas-amber lembut `#F2C14E`, aliran udara biru-sian jernih `#5AC8FA`).
- **Lighting (3D):** Key light hangat dari depan-atas-kanan, fill light sejuk dari kiri untuk membaca kontur, rim light belakang untuk memisahkan organ dari latar, ditambah hemisphere ambient agar tidak ada area gelap mati. Tidak ada neon glow berlebihan atau material plastik mengilap.
- **Typography & Labels:** Satu keluarga font sans-serif bersih (`Inter`, `Plus Jakarta Sans`, `system-ui`), label anatomi ringkas dengan garis penunjuk tipis hanya untuk istilah kunci.
- **Subtitle Standard:** Posisi lower-middle `bottom: 400px`, margin horizontal `84px`, kontras tinggi (`#FFFFFF` di atas latar gelap semi-transparan `rgba(12, 20, 36, 0.84)` dengan aksen kuning hangat `#FDE047` hanya pada kata kunci), maksimal 2 baris.

## 3. Karakter
- **Saku (Maskot Resmi):** Mengikuti 100% spesifikasi `Saku.md` (kulit `#D9A77F`, rambut `#25272B`, kacamata persegi membulat hitam matte `#252525`, jas lab putih `#F4F4F2`, kaus dalam navy `#263B59`, celana charcoal `#41434A`, sepatu putih `#F5F5F5`, sambungan bahu kapsul membulat).
- **Raka (Karakter Pendukung Adegan 1, 2, 8):** Remaja/dewasa muda kasual dengan kaus olive-teal lembut (`#3B6E6C`), rambut cokelat gelap sederhana, gaya ilustrasi 2D seragam dengan Saku (outline `#303238` konsisten, tanpa gradien berlebihan) agar tidak mengalahkan maskot utama.

## 4. Daftar Aset & Modul Kode
1. `src/timeline.ts` — Konstanta durasi, FPS, palet warna, kurva easing, batas 8 shot, dan data subtitle sinkron.
2. `src/camera/cameraRig.ts` — Sistem kamera 3D deterministik per frame (position, target, fov, roll, micro-recoil) untuk seluruh adegan 3D.
3. `src/three/AnatomicalMaterials.ts` — Material PBR terkontrol (roughness/metalness sesuai jaringan: otot, tendon, paru-paru, tulang, kartilago, saraf, udara).
4. `src/three/ThoraxModel.tsx` — Geometri 3D prosedural sangkar tulang rusuk (10 pasang rusuk melengkung + sternum + tulang belakang), otot interkostal, paru-paru kiri/kanan asimetris dengan lobus, dan diafragma kubah ganda (kubah kanan lebih tinggi) + tendon sentral yang berdeformasi deterministik saat napas normal vs spasme cegukan.
5. `src/three/NervousReflexModel.tsx` — Model 3D lambung bagian atas (dengan gelembung pemicu), jalur kurva 3D saraf vagus (aferen), jaringan simpul batang otak terdistribusi, saraf frenikus (eferen C3-C5), dan pulsa sinyal refleks terarah.
6. `src/three/LarynxGlottisModel.tsx` — Model 3D macro laring (cincin kartilago tiroid & krikoid, mukosa dalam, sepasang pita suara 3D yang membuka-menutup membentuk celah glotis, partikel arus udara cepat, dan gelombang akustik saat menutup).
7. `src/three/AnatomyStage3D.tsx` — Panggung `ThreeCanvas` terintegrasi dengan 3-point lighting, kamera deterministik, dan visibilitas/transisi antar struktur anatomi.
8. `src/components/SakuCharacter.tsx` — Karakter Saku 2D patuh `Saku.md` (tanpa komentar kode).
9. `src/components/SupportingCharacter.tsx` — Karakter pendukung Raka + gelas kaca transparan + simulasi riak air 2D yang sinkron dengan sentakan cegukan.
10. `src/components/SubtitleOverlay.tsx` — Komponen subtitle standar lower-middle `bottom: 400px`.
11. `src/components/AnnotationLayer.tsx` — Label anatomi 2D bersih, indikator fase (Napas Normal vs Cegukan), dan disclaimer kecil "Ilustrasi sinyal refleks".
12. `src/scenes/` — 8 modul scene terpisah (Shot1 sampai Shot8) + `SakuSainsVideo003.tsx` sebagai komposisi utama.
