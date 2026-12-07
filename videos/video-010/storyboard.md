---
title: "Storyboard & Camera Choreography Video 010 (45 FPS)"
date: 2026-12-07
tags:
  - sakusains
  - video-010
  - storyboard
  - camera-plan
aliases:
  - Storyboard Video 010
status: locked-preview
---

# Storyboard & Koreografi Kamera — SakuSains Video 010 (45 FPS)

- **Judul:** Kenapa Mata Kita Berair Saat Memotong Bawang?
- **Resolusi & FPS:** `1080 x 1920` (9:16), **`45 FPS`**
- **Durasi Target (Preview / Estimasi Narasi):** **`55.000 detik`** (**`2.475 frame`** — aman di bawah batas maksimal `57.0 detik` / `2.565 frame`; akan dikalibrasi presisi mengikuti MP3 ElevenLabs V4 aktual)

## Ringkasan Timeline 6 Adegan (45 FPS)

| Scene | Judul Adegan | Waktu (detik) | Frame (45 FPS) | Pendekatan Visual | Tujuan Narasi |
|---|---|---:|---:|---|---|
| **S1** | Hook: Pisau, Bawang, & Mata Berair | `0.00 - 6.50s` | `0 - 292` | Real Footage (Pixabay) + 2D HUD ringan | Hook sehari-hari yang langsung bikin penasaran |
| **S2** | Masuk ke Dalam Sel Bawang (*Allium cepa*) | `6.50 - 15.50s` | `292 - 697` | 3D `OnionCell3D` + 2D Label Anatomi Tumbuhan | Dinding sel & vakuola pecah oleh mata pisau |
| **S3** | Reaksi Biokimia & *syn*-propanethial-*S*-oxide | `15.50 - 26.00s` | `697 - 1170` | 3D `BiochemReaction3D` + 2D Diagram Reaksi | Alliinase + LFS membentuk molekul volatil C3H6OS yang melayang ke udara |
| **S4** | Molekul Mencapai Kornea & Saraf Trigeminal | `26.00 - 38.00s` | `1170 - 1710` | 3D `EyeAnatomy3D` + 2D Label Kornea/TRPA1/CN V | Aktivasi ujung saraf sensorik kornea & sinyal ke batang otak |
| **S5** | Refleks Kelenjar Lakrimal & Air Mata Pembilas | `38.00 - 47.00s` | `1710 - 2115` | 3D `LacrimalReflex3D` + 2D Label CN VII/Lakrimal | Saraf fasialis mengaktifkan kelenjar lakrimal, air mata refleks membilas kornea |
| **S6** | Payoff: Mata Berair & Penutup Saku | `47.00 - 55.00s` | `2115 - 2475` | Real Footage Mata/Bawang -> Studio Saku 2D (`Saku.md`) | Kesimpulan hangat + tagline wajib terucap |

---

## Detail Shot, Kamera, Lighting, Animasi, & Audio Cue

### Scene 1 — Hook: Bawang dan Air Mata (`0.00–6.50s`, `f0–f292`)
- **Shot 1A (`f0–f165`, `0.00–3.67s`):** Real footage makro pisau memotong bawang segar di talenan kayu.
  - **Kamera:** Slow dolly push-in lembut (`scale 1.04 -> 1.14`, subtle vertical track mengikuti gerakan potongan) agar terasa sinematik, tidak statis.
  - **Audio Cue:** `A01` Ambience dapur tenang (`-18 dB`), `A02` Foley pisau memotong bawang renyah (`-9 dB`) tepat pada awal potongan.
- **Shot 1B (`f165–f292`, `3.67–6.50s`):** Crossfade cepat (`14f`) ke real footage close-up mata manusia yang berkedip/mulai berair.
  - **Kamera:** Micro push-in fokus ke kilau air mata di kelopak bawah (`scale 1.02 -> 1.10`).
  - **Transisi keluar:** Match-zoom push-in + `A03` Velvet whoosh halus (`-10 dB`) menyelam menuju struktur 3D bawang.

### Scene 2 — Kerusakan Sel Bawang (*Allium cepa*) (`6.50–15.50s`, `f292–f697`)
- **Visual 3D (`OnionCell3D.tsx`):** Penampang lapisan bawang melengkung bertekstur organik + matriks sel tumbuhan poligonal berdinding selulosa. Di dalam setiap sel utuh terlihat kompartemen terpisah: sitoplasma dengan granula prekursor sulfur (*1-propenyl-L-cysteine sulfoxide*) dan vakuola semi-transparan berisi enzim **Alliinase**. Sebuah bilah logam pisau 3D membelah baris sel atas secara halus, meretakkan dinding sel dan memecah membran vakuola sehingga kedua komponen mulai bercampur.
- **Kamera:** Dolly-in makro menembus permukaan potongan (`z: 8.6 -> 5.4`), sedikit orbit `12°` mengikuti arah bilah pisau, lalu settle dengan *camera creep* kontinu.
- **Lighting:** Key light hangat dari atas-kanan menyorot kelembapan potongan bawang, rim light tipis pada dinding sel tumbuhan.
- **2D HUD:** Sumber kecil sudut atas `Sumber: Imai et al., Nature (2002)` + 2 label anatomi singkat (`Dinding Sel Bawang`, `Vakuola: Alliinase`).
- **Audio Cue:** `A04` Soft organic crunch/slice transisi (`-10 dB`) + `A05` Ambience mikroskopis lembut non-literal (`-18 dB`).

### Scene 3 — Reaksi Biokimia & *syn*-propanethial-*S*-oxide (`15.50–26.00s`, `f697–f1170`)
- **Visual 3D (`BiochemReaction3D.tsx`):**
  - **Tahap A (`f697–f870`):** Enzim **Alliinase** (kompleks protein organik ungu-biru) berinteraksi dengan prekursor sulfur menghasilkan senyawa antara *1-propenesulfenic acid*.
  - **Tahap B (`f870–f1020`):** Enzim **LFS** (*Lachrymatory Factor Synthase*, kompleks hijau-toska) memproses senyawa antara menjadi model ball-and-stick akurat ***syn*-propanethial-*S*-oxide** ($\text{C}_3\text{H}_6\text{OS}$: 3 karbon abu gelap, 1 sulfur kuning, 1 oksigen merah posisi *syn*/*Z*, 6 hidrogen putih).
  - **Tahap C (`f1020–f1170`):** Sekumpulan molekul $\text{C}_3\text{H}_6\text{OS}$ terlepas dari permukaan bawang basah dan melayang naik menyebar ke udara (tanpa awan asap berwarna palsu).
- **Kamera:** Tracking orbit mengelilingi reaksi enzimatik (`fov 42 -> 38`), lalu tilt-up & tracking mengikuti sekelompok molekul yang melayang naik menuju adegan mata.
- **2D HUD:** Badge kecil `Visualisasi konseptual` + diagram reaksi ringkas 1 baris (`Alliinase -> LFS -> syn-propanethial-S-oxide`).
- **Audio Cue:** `A06` Aksen molekuler lembut non-literal (`-11 dB`) saat molekul terbentuk + `A03` Airy sweep halus (`-10 dB`) mengikuti molekul terbang.

### Scene 4 — Molekul Mencapai Mata & Saraf Trigeminal (`26.00–38.00s`, `f1170–f1710`)
- **Visual 3D (`EyeAnatomy3D.tsx`):** Bola mata manusia 3D anatomis (sklera alami, kornea transparan berkubah dengan refleksi cahaya realistis, iris cokelat hangat bertekstur radial, pupil, konjungtiva tepi, dan lapisan tipis film air mata). Molekul $\text{C}_3\text{H}_6\text{OS}$ datang dari sisi bawah-depan dan menyentuh film air mata kornea. Pada permukaan epitel kornea, jejaring halus ujung saraf sensorik bercabang (dengan reseptor **TRPA1**) menyala terukur dengan pulsa sinyal biru-cerah yang merambat sepanjang cabang **saraf trigeminal (CN V)** menuju sisi belakang (batang otak).
- **Kamera:** Tracking dari molekul datang -> dolly-in ke kubah kornea -> orbit `28°` menyamping memperlihatkan jalur saraf trigeminal bercabang di belakang bola mata.
- **2D HUD:** Sumber `Sumber: Belmonte et al. (2017); NCBI` + label ringkas (`Kornea & Reseptor TRPA1`, `Saraf Trigeminal (CN V)`).
- **Audio Cue:** `A07` Aksen aktivasi saraf halus non-literal (`-10 dB`) tersinkron dengan pulsa listrik menuju batang otak.

### Scene 5 — Refleks Kelenjar Lakrimal & Air Mata Membilas (`38.00–47.00s`, `f1710–f2115`)
- **Visual 3D (`LacrimalReflex3D.tsx`):** Sinyal refleks kembali melalui serabut parasimpatis **saraf fasialis (CN VII)** menuju **kelenjar lakrimal** (struktur kelenjar berlobus berwarna merah muda-hangat di sudut atas-luar bola mata). Kelenjar berkontraksi lembut dan mengeluarkan aliran tetesan air mata refleks transparan yang menyebar membentuk lapisan basah di permukaan kornea, melarutkan dan membilas molekul iritan ke tepi bawah mata.
- **Kamera:** Orbit dari sudut atas-luar (menyorot kelenjar lakrimal) -> truck & tilt-down halus mengikuti aliran air mata membilas permukaan kornea yang berkilau.
- **2D HUD:** Label ringkas (`Saraf Fasialis (CN VII)`, `Kelenjar Lakrimal`, `Air Mata Refleks`).
- **Audio Cue:** `A08` Foley tetesan/aliran air lembut dekat (`-9 dB`) saat air mata refleks mengalir membilas kornea.

### Scene 6 — Payoff & Penutup Saku (`47.00–55.00s`, `f2115–f2475`)
- **Shot 6A (`f2115–f2295`, `47.00–51.00s`):** Pull-back transisi kembali ke real footage close-up seseorang / mata berair di dapur dengan bawang di talenan.
- **Shot 6B (`f2295–f2475`, `51.00–55.00s`):** Crossfade bersih ke studio edukasi SakuSains. Maskot **Saku** (`100% Saku.md`, tanpa `flipX`, jas lab putih `#F4F4F2`, kaus navy `#263B59`, kacamata hitam matte `#252525`, kedipan 6f @ 45 FPS, senyum ramah & lambaian ringan) berdiri di tengah atas rel subtitle, bersama teks bersih **SakuSains** dan **Kenali Dunia, Pahami Sains!**.
- **Audio Cue:** `A03` Transisi halus (`-10 dB`) + musik dokumenter naik hangat (`-11 dB`) menutup bersama tagline terucap lalu fade-out lembut `1.6s`.
