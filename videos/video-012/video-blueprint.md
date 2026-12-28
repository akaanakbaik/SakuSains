---
title: "Master Video Blueprint: Popcorn, The Physics Inside a Kernel (Video 012)"
date: 2026-12-28
tags:
  - sakusains
  - video-012
  - blueprint
  - 45fps
status: gate-1-approved-awaiting-tts
---

# Blueprint Produksi Final: Video 012

**Judul Utama:** Kenapa Jagung Bisa Meledak Menjadi Popcorn?
**Brand:** SakuSains (`SakuSains. Kenali Dunia, Pahami Sains!`)
**Override Durasi Khusus Episode 012:** **Tepat `60,000 detik`** (`1080 × 1920`, `9:16`, **`45 FPS` native**, **`durationInFrames = 2700`**). *(`ALUR.md` & `SKILL.md` v3.1.0 menetapkan default 50–55s; Master Production Directive Video 012 secara eksplisit mengunci 60,000s sesuai klausa fleksibilitas `Brand.md`.)*

---

## 1. Eksplorasi Konsep & Pemilihan Storytelling

| Kriteria | Opsi A: *Panci Presto Terkecil di Dunia* (Dipilih) | Opsi B: *Kenapa Jagung Manis Tidak Bisa Jadi Popcorn?* | Opsi C: *Misteri Suara "Pop" di Bioskop* |
|---|---|---|---|
| **Hook (1–3s)** | Sangat kuat: kontras biji diam keras di panci panas yang segera membesar puluhan kali | Cukup kuat, tetapi kurang dramatis di detik 0 | Kuat untuk audio, visual awal lebih lambat |
| **Retensi & Eskalasi** | Naik stabil: panas -> masuk ke dalam -> tekanan -> retak -> pop/lompat -> twist suara & biji gagal | Relatif datar (format perbandingan A vs B) | Eskalasi cepat di tengah, risiko antiklimaks di akhir |
| **Kejelasan Ilmiah** | Menjawab inti proses fisik lengkap (*Zea mays everta*, perikarp, air/uap, pati, suara, dud) | Fokus utama menyempit ke perbedaan kultivar | Terlalu sempit di akustik; ekspansi pati kurang dalam |
| **Potensi Visual 2D+3D** | Maksimal: macro panci -> cutaway 3D -> stress heatmap -> retak -> foam + starch leg jump -> komparasi | Dominan split-screen | Dominan gelombang suara 2D |
| **Potensi Sound Design** | Berlapis: desis panci -> uap -> retakan tipis -> pop resonansi ~6ms -> lompatan & mangkuk | Standar | Baik tetapi repetitif |
| **Orisinalitas & Durasi 60s** | **Pas 60,000s**, terasa seperti dokumenter mini fisik | Terasa panjang jika dipaksa 60s | Cocok 35–40s, bukan 60s |

**Keputusan Final:** **Opsi A (*Panci Presto Terkecil di Dunia*)** diperkaya oleh dua *payoff* cerdas dari riset: (1) asal bunyi "pop" dari resonansi pelepasan uap (~6 ms pasca-retakan kedua, bukan sekadar kulit pecah), dan (2) alasan singkat mengapa biji gagal meletup (*old maids*: kering atau kulit sudah retak).

---

## 2. Arsitektur Timeline & Spesifikasi Teknis (Terkunci Awal Pra-TTS)

| Spesifikasi | Nilai Terkunci |
|---|---|
| **Resolusi & Rasio** | `1080 × 1920` (`9:16` vertikal full-bleed) |
| **Frame Rate** | **`45 FPS` native** |
| **Durasi Final Eksak** | **`60,000 detik`** |
| **Total Frame Remotion** | **`durationInFrames = 2700`** |
| **Codec Video Target** | `H.264 / AVC`, Profile `High`, Level `4.0`, `CRF 16`, `yuv420p`, **`BT.709`**, `+faststart` |
| **Codec Audio Target** | `AAC LC`, `48 kHz`, Stereo (`2ch`), **`-16.0 ± 0.5 LUFS`**, True Peak `<= -1.0 dBTP` |

### Pembagian Segmen Awal (Akan Diselaraskan Presisi ke MP3 TTS Aktual di Gerbang 2)
| Segmen | Rentang Waktu (s) | Frame (`45 FPS`) | Durasi | Fungsi Naratif |
|---|---:|---:|---:|---|
| **S1: Hook** | `00.00–05.50` | `0–248` | `5.5s` | Kernel kecil tampak diam di panci panas; memancing rasa penasaran |
| **S2: Pemanasan** | `05.50–12.00` | `248–540` | `6.5s` | Macro push-in; panas meningkat, perubahan tersembunyi dimulai |
| **S3: Struktur Internal** | `12.00–22.00` | `540–990` | `10.0s` | Cutaway 3D menembus perikarp: pati padat, air (~13–14.5%), germ |
| **S4: Tekanan & Uap** | `22.00–33.00` | `990–1485` | `11.0s` | Suhu mendekati ~180°C, uap superpanas, pati melunak jadi gel panas |
| **S5: Popping (Klimaks)** | `33.00–43.00` | `1485–1935` | `10.0s` | Deformasi -> retak -> pelepasan tekanan -> ekspansi busa & lompatan |
| **S6: Suara & Biji Gagal** | `43.00–52.00` | `1935–2340` | `9.0s` | Twist resonansi uap (~6 ms pasca-retakan) + komparasi biji kering/retak |
| **S7: Penutup & Tagline** | `52.00–60.00` | `2340–2700` | `8.0s` | Ringkasan sebab-akibat -> Saku studio + tagline terucap + hold bersih 1.2s |

*(Catatan Cinetic: akhir video menyisakan `1.0–1.5s` still bersih & musik resolve untuk penutupan rapi tepat di frame `2700`.)*

---

## 3. Visual Direction & Art Direction (`antislop` + `Brand.md` + `Saku.md`)

> **Design Read (`antislop` Part 3):**
> *Reading this as: vertical short-form physics documentary explainer for pelajar dan masyarakat umum Indonesia, in a tactile macro-cinema hybrid 2D + 3D + real footage style, dial `ENERGY 2 / RHYTHM 3 / MOTION 3`.*

### Palet Warna Resmi Video 012 (R-29: 3 Core + 1 Accent + Neutrals)
| Peran | Warna / HEX | Alasan 1 Baris (`antislop` R-31) |
|---|---|---|
| **Core 1: Cast-Iron Charcoal** | `#121014` | Latar dapur/panci gelap memberi kontras tinggi bagi kilau keemasan perikarp, krem pati, dan partikel uap tipis tanpa silau. |
| **Core 2: Pericarp Amber Gold** | `#D98A2B` | Merepresentasikan warna organik kulit jagung popcorn matang sehingga objek utama langsung dikenali secara visual. |
| **Core 3: Natural Starch Cream** | `#F7F1E1` | Menggambarkan warna pati kering hingga busa popcorn renyah secara realistis (bukan putih steril plastik). |
| **Accent: Thermal Ember** | `#E85D2A` | Dipakai hemat hanya untuk visualisasi titik panas/tekanan kritis, indikator ~180°C, dan sorotan kata kunci subtitle. |
| **Neutrals** | `#CBD5E1` (label sekunder), `#1D1920` (surface panel gelap), `#FFFFFF` (subtitle AAA) | Menjaga keterbacaan WCAG AA/AAA di layar ponsel. |
| **Studio Outro (`Saku.md`)** | `#EEF4FA` (latar terang bersih), `#1A2230` (teks utama) | Konsistensi permanen penutup SakuSains dengan maskot Saku 100% solid tanpa gradient/glow. |

### Progresi Warna & Pencahayaan Mengikuti Cerita
- **S1–S2 (Hook & Pemanasan):** Warm golden kitchen practical light, soft vignette alami, permukaan besi cor panci matte kasar (`roughness 0.78`).
- **S3 (Internal Cutaway):** Transisi ke pencahayaan studio mikroskopis lebih netral agar krem pati, biru-pucat kantong air, dan kuning-amber perikarp terpisah jelas.
- **S4 (Tekanan Kritis):** Pergeseran halus ke deep amber pada tepi bawah kernel (stress heatmap konseptual terkontrol, **tanpa** neon/glow berlebihan).
- **S5 (Popping Klimaks):** Highlight hangat terkendali di tepi busa pati + uap tipis transparan (`opacity 0.25–0.45`, bukan asap tebal gelap).
- **S6 (Suara & Komparasi):** Pencahayaan netral bersih untuk keterbacaan gelombang akustik dan kartu biji normal vs gagal.
- **S7 (Outro):** Studio terang bersih `#EEF4FA` dengan Saku sesuai `Saku.md`.

### Realisme Material & Pencahayaan 3D (Prinsip `blender-skills` + `open-3d-skills`)
- **Perikarp organik:** `CanvasTexture` ber-seed (serat halus membujur, pori tipis, variasi amber), `roughness 0.48–0.62`, `clearcoat 0.18` (kilau tipis lilin alami jagung, bukan plastik).
- **Endosperma pati:** Matte berbutir rapat (`roughness 0.85–0.92`, `bumpMap` granular) -> melunak halus saat fase gel (`roughness` turun ke `0.55`).
- **Busa popcorn hasil ekspansi:** Multi-lobus organik berpori kasar (`roughness 0.90–0.96`), krem `#F7F1E1` dengan bayangan ambient di sela lipatan.
- **Pencahayaan 4 titik + IBL:** `RoomEnvironment` PMREM (di-memoize sekali) + key warm (`#FFF0D6`), fill cool-neutral (`#B8D4EE`), rim crisp (`#FFE3BA`), hemisphere lembut, `ACESFilmicToneMapping`, depth fog senada background.
- **Aturan `anti-slop`:** Nol bloom/glow berlebihan, nol material plastik mengilap tak masuk akal, nol asap pekat ala ledakan bom.

---

## 4. Perencanaan Animasi 2D (Upgrade Standar SakuSains)

1. **`LeaderCallout` SVG Draw-On (`stroke-dashoffset`):** Label anatomi (`Perikarp`, `Endosperma Pati`, `Air ~13–14.5%`, `Lembaga`) menunjuk tepat ke koordinat layer 3D dengan *dark backing pill* kontras tinggi agar garis tidak menembus teks.
2. **Diagram Potongan Melintang 2D & Fase Air:** Indikator kecil peralihan *Air Cair -> Uap Superpanas* tersinkronisasi saat suhu meningkat.
3. **Gauge Temperatur & Tekanan Konseptual:** Termometer/skala `°C` mulus mendekati `~177–180°C` dan bar tekanan bertanda **`Tekanan konseptual (~9–10 atm uji lab)`**, **tidak** mengklaim angka universal.
4. **Gelombang Akustik Asal Suara "Pop" (S6):** Cincin gelombang konsentris tipis memancar dari **rongga uap terbuka** (dengan tag `~6 ms pasca-retakan`), membedakannya secara visual dari retakan kulit.
5. **`BeforeAfterComparison` (S6):** Kartu berdampingan *Biji Ideal (utuh, ~13–14.5% air)* vs *Biji Gagal (retak / kering -> uap bocor)*. Dilarang membiarkan kartu kosong terlalu lama tanpa gerak mikro.
6. **Maskot Saku (`SakuCharacter.tsx`):** Hadir selektif di **S3 (menjelaskan perikarp)** dan **S7 (outro tagline)**; 100% `Saku.md`, bahu kapsul membulat, lengan artikulasi 2 segmen + *secondary coat sway*, kedipan **6 frame @ 45 FPS (~133 ms)**, 5 jari jelas, **DILARANG `flipX`**.
7. **GSAP & Lottie-web Deterministik:**
   - `gsap.parseEase` (`power3.out`, `power2.inOut`, `back.out(1.3)`) hanya sebagai fungsi easing murni berbasis `useCurrentFrame()`.
   - `lottie-web` SVG (`goToAndStop`, `useLayoutEffect` + `delayRender`, struktur JSON v5 `ty:"gr"` + `ty:"tr"` + `e/i/o`) untuk aksen uap tipis & *pop ring* di S5/S7.
8. **Typography Choreography:** Hierarki `Plus Jakarta Sans`, masuk dengan `mask reveal` + *stagger* (< 500 ms) sesuai prinsip `motion-design-skill`, **bukan** fade datar serentak semua elemen.

---

## 5. Perencanaan Animasi 3D & Simulasi Konseptual (`Three.js` + `Remotion`)

> **Pengungkapan Ilmiah Jujur:** Sistem tekanan, distribusi panas, dan retakan di bawah ini adalah **visualisasi konseptual berbasis literatur fisika**, bukan solver FEM/CFD eksperimental. Layar mikroskopis wajib memuat badge kecil `Visualisasi konseptual`.

1. **Model Kernel (`KernelGeometry.ts`):** Geometri organik asimetris agak pipih berujung runcing tumpul (dibangun dari `SphereGeometry` terindeks mulus dengan deformasi matematis ber-seed, **bukan** bola sempurna).
2. **Sistem Internal Cutaway (`CutawayLayers.tsx`):** Layer terpisah dengan `visible` toggling (cegah shader recompile `swangle`) dan jarak aman `>= 0.06` (anti z-fighting):
   - Perikarp luar (dinding tebal dengan penampang terbelah saat S3).
   - Endosperma pati padat (volume inti krem).
   - Lembaga kecil (*germ*) di pangkal.
   - Kantong kelembapan mikro & partikel uap (`InstancedMesh` ber-seed).
3. **Sistem Tekanan & Retakan (`PressureCrackSystem.tsx`):** 6 tahap terpisah terkontrol timeline: (1) pemanasan konduksi, (2) kenaikan tekanan, (3) deformasi cembung elastis halus, (4) retakan awal menjalar tipis, (5) pelepasan tekanan cepat, (6) ekspansi.
4. **Sistem Ekspansi & Lompatan (`ExpansionJumpSystem.tsx`):** Transformasi bertahap dari gel pati elastis -> ekstrusi **"kaki" pati** (*starch leg*, Virot & Ponomarenko 2015) menekan dasar panci -> pertumbuhan lobus berpori -> pengerasan tekstur matte -> lintasan parabola putar ke atas. **Bukan** morph abstrak acak atau ledakan bom.
5. **Sistem Partikel Uap (`VaporParticleSystem.tsx`):** `InstancedMesh` dengan seeded PRNG, turbulensi ringan, fade tipis transparan (`depthWrite={false}`), tanpa asap hitam/tebal.
6. **Determinisme Mutlak:** Nol `Math.random()` bebas, nol `requestAnimationFrame` liar, nol ketergantungan waktu browser. Render ulang frame `100` selalu identik bit-demi-bit secara logika animasi.

---

## 6. Sinematografi, Kamera, & Integrasi Footage Nyata

- **Satu aturan visual (`cinetic`):** *"Di balik kulit keras, selalu ada energi tersembunyi."* Kamera bergerak mengikuti skala makro -> masuk menembus kulit -> melambat di ketegangan -> mengikuti ledakan & lompatan -> mundur memperlihatkan mangkuk.
- **Zero Static Hold:** Setiap shot memiliki *creeping push-in*, orbit lembut, atau tracking termotivasi (tidak ada span diam `>= 12 frame` yang tidak disengaja).
- **Integrasi Footage Nyata (Diakuisisi di Gerbang 2):**
  - **S1 (Macro Kernel di Panci):** Klip nyata berlisensi (Pixabay/Wikimedia) tanpa watermark, di-crop `9:16`, dipasang dalam `<Sequence>` per klip agar mulai halus di frame lokal `0`.
  - **S5B/S6 (Slow-motion Popping / Popcorn di Mangkuk):** Klip nyata sebagai *real-world anchor* pasca-3D.
  - **Pencocokan Footage vs 3D (Prinsip `blender-anything`):** Cocokkan arah cahaya utama, suhu warna (*warm golden*), eksposur, kontras bayangan kontak, grain tipis, dan skala relatif kernel (~5–8 mm) sehingga tidak terasa ditempel.

---

## 7. Subtitle & Aksesibilitas

- **Acuan Resmi:** `https://cdn.owens.my.id/xmhE0imh.jpg` (diverifikasi live `HTTP/2 200`).
- **Posisi & Tata Letak:** `bottom: 420px` (lower-middle, aman dari UI TikTok/Reels/Shorts), margin kiri-kanan `84px` (`maxWidth: 912px`), **maksimal 2 baris** per tampilan.
- **Keterbacaan:** Teks putih `#FFFFFF` di atas backing gelap solid `rgba(18, 16, 20, 0.90)` (rasio kontras > 14:1, WCAG AAA), sorotan kata kunci `#E85D2A` / `#F7F1E1` hemat & konsisten.
- **Animasi & Sinkronisasi:** Transisi bersih berbasis `gsap.parseEase`, tanpa karaoke generik berkedip, **nol em-dash**, disinkronkan presisi ke `narration-segments.json` pasca-TTS.

---

## 8. Arsitektur Source Code Terencana (Gerbang 2, Belum Dibuat!)

Standar wajib Gerbang 2: kode lengkap tanpa placeholder, tanpa pseudocode, tanpa fungsi kosong, tanpa TODO, dan **nol komentar AI-slop** (`antislop-code`).

```text
videos/video-012/
├── package.json / tsconfig.json / remotion.config.ts
├── shots.json                       # 7+ segmen + rentang xfade eksplisit
├── narration-segments.json          # Dibangun dari audio TTS aktual (10ms RMS VAD + silencedetect)
├── assets/
│   ├── audio/{source,processed}/    # narration-original.mp3 utuh + stem + master WAV
│   └── media/{source,processed}/    # Footage asli berlisensi (Pixabay/Wikimedia)
├── public/
│   ├── audio/final-mix.mp3
│   ├── lottie/{steam-pop,pressure-ring}.json
│   └── media/*.mp4                  # Klip 9:16 45 FPS muted
├── scripts/
│   └── master_audio.py              # Pipeline RMS VAD, sidechain ducking, 2-pass loudnorm, spectrogram
└── src/
    ├── index.ts / Root.tsx / SakuSainsVideo012.tsx / timeline.ts
    ├── camera/cameraRig.ts          # Kurva kamera deterministik + waypoint orbit + creep kontinu
    ├── components/
    │   ├── LottieAccent.tsx
    │   ├── RealMediaStage.tsx
    │   ├── SakuCharacter.tsx        # 100% Saku.md, lengan 2 segmen, blink 6f, tanpa flipX
    │   ├── SubtitleBar.tsx          # bottom: 420px, margin 84px, <=2 baris
    │   └── ThermalHudOverlay.tsx    # Termometer/bar tekanan konseptual + badge sumber
    ├── diagrams/
    │   ├── AnatomyCallouts.tsx      # LeaderCallout SVG draw-on ber-backing gelap
    │   ├── AcousticWaveOverlay.tsx  # Gelombang resonansi uap ~6 ms
    │   └── KernelComparison.tsx     # Normal vs Dud (kering / retak)
    └── three/
        ├── WorldCanvas3D.tsx        # 540×960 integer 2× (benchmark first), RoomEnvironment IBL, ACES
        ├── proceduralTextures.ts    # Seeded Canvas2D textures (pericarp, starch, foam, cast iron)
        ├── KernelGeometry.ts        # Mesh organik asimetris + layer cutaway terpisah
        ├── HeatingPressureScene3D.tsx
        ├── CutawayAnatomyScene3D.tsx
        ├── CrackPopJumpScene3D.tsx  # 6 tahap retak + starch leg jump + InstancedMesh uap
        └── BowlRevealScene3D.tsx
```

---

## 9. Rencana Resource VPS, QA Berlapis, & Pengiriman Akhir (Gerbang 2)

1. **VPS CPU/RAM Safety:** `systemd-run --scope -p CPUQuota=180% -p MemoryHigh=1800M -p MemoryMax=2600M -p Nice=19 -p IOSchedulingClass=idle`, `--concurrency=1`, `ffmpeg -threads 2`, bersihkan `/tmp/remotion-*` antar chunk, dan jalankan `short_qa.py` di luar batas `MemoryHigh=1800M`.
2. **Audio QA:** `ffmpeg ebur128=peak=true` (`-16.0 ± 0.5 LUFS`, Peak `<= -1.0 dBTP`), `silencedetect`, `astats`, inspeksi visual spectrogram & waveform, **kejujuran headless listening QA** (tidak mengklaim mendengar speaker fisik di VPS).
3. **Visual & Layout QA (`cinetic` + `explainer-video` + `animated-shorts`):**
   - Uji still tiap shot + frame berurutan di sekitar *join* transisi & retakan/lompatan.
   - Cek overlap teks & batas aman `9:16` (`readcheck`-style) agar subtitle & callout tidak saling bertabrakan.
   - `short_qa.py` (`0` black, `0` unplanned white, cek frozen spans & pops) + inspeksi visual contact sheets.
4. **Timeline & Export QA (`ffprobe`):** Verifikasi **`1080 × 1920`**, **`45/1 FPS`**, **`2700 frame`**, **`60.000000s`**, `H.264 High L4.0`, `yuv420p`, `BT.709`, `+faststart`, `AAC LC 48 kHz Stereo`.
5. **Scientific QA:** Verifikasi ulang klaim *Hoseney 1983*, *Virot & Ponomarenko 2015*, *Exploratorium*, dan *Purdue Extension*.
6. **OwsCDN & GitHub Delivery:** Upload MP4 final via `https://cdn.owens.my.id/api.php` (`expire=never`, simpan respons berisi `deleteToken` lokal di `output/owscdn-upload.json` `chmod 600` ter-gitignore), verifikasi `curl -fsSI` (`HTTP 200` + `Content-Length`), perbarui root `README.md`, `qa-report.md`, `render-report.md`, `production-report.md`, `audio-mix-report.md`, `captionandtag.md`, dan sinkronkan GitHub dengan aman.
