---
title: "Visual Research & Art Direction Video 010"
date: 2026-12-07
tags:
  - sakusains
  - video-010
  - visual-research
  - art-direction
aliases:
  - Visual Research Video 010
status: verified
---

# Riset Visual, Art Direction, & Anti-Slop Gate — Video 010

## 1. Arah Visual Utama (Hybrid Dokumenter Sains 45 FPS)
Video 010 memadukan **3 pendekatan visual** secara terintegrasi dalam satu perjalanan spasial kontinu pada **1080 x 1920 (9:16), 45 FPS**:
1. **Real Footage Berlisensi (Pixabay):** Membuka dan menutup cerita dengan tekstur dapur nyata (pisau memotong bawang di talenan kayu, close-up lapisan bawang segar, serta close-up mata manusia yang berkedip/berair).
2. **3D Scientific Animation (Three.js + `@remotion/three` deterministik 45 FPS):** Membawa penonton masuk ke dunia yang tak kasatmata dengan 4 modul 3D terintegrasi:
   - Penampang lapisan & sel tumbuhan bawang (*Allium cepa*) yang terbelah pisau.
   - Reaksi biokimia dua enzim (`Alliinase` & `LFS`) menghasilkan molekul akurat ***syn*-propanethial-*S*-oxide** ($\text{C}_3\text{H}_6\text{OS}$).
   - Anatomi mata manusia 3D detail (sklera, kornea transparan berkubah, iris bertekstur radial, pupil, konjungtiva, lapisan air mata, ujung saraf sensorik **TRPA1**, jalur **saraf trigeminal CN V**).
   - Refleks **saraf fasialis (CN VII)** menuju **kelenjar lakrimal** dan gelombang air mata refleks yang membilas kornea.
3. **2D Motion Graphics & Maskot Saku (`Saku.md`):** Label anatomi/kimia ringkas (`<= 6 kata`), diagram penunjuk reaksi minimal, kredit sumber ilmiah kecil di sudut atas, subtitle lower-middle aman UI (`bottom: 420px`), dan kehadiran maskot **Saku** di penutup tanpa `flipX`.

## 2. Palet Warna Terkendali (`antislop` R-29 & R-31)
| Peran | Warna HEX | Alasan 1 Baris (R-31) |
|---|---|---|
| Latar Makro/Mikro Dokumenter | `#0E131B` / `#161E2A` | Menjaga kontras tinggi terhadap struktur organik bawang dan kornea transparan tanpa kesan neon generik. |
| Jaringan & Dinding Sel Bawang | `#E8D8C3`, `#C89EC4`, `#7C4D7A` | Merepresentasikan warna alami lapisan umbi *Allium cepa* (putih gading daging bawang + ungu kulit/epidermis). |
| Molekul & Atom (CPK Ilmiah) | Karbon `#374151`, Sulfur `#EAB308`, Oksigen `#EF4444`, Hidrogen `#F3F4F6` | Mengikuti standar warna kimia CPK agar struktur $\text{C}_3\text{H}_6\text{OS}$ langsung dikenali secara ilmiah. |
| Anatomi Mata & Kornea | Sklera `#F3EDE6`, Iris `#5B3A29` / `#7C5338`, Kornea `#DCEEFF` (transparan), Air Mata `#93C5FD` | Warna anatomis realistis dengan kornea bening reflektif, bukan bola putih polos. |
| Saraf & Impuls Refleks | Serabut saraf `#F5D08A`, Pulsa aksi `#38BDF8` | Membedakan struktur jaringan saraf organik dari aliran sinyal elektrik refleks secara jelas. |
| Aksen Subtitle & Sorotan | Teks `#FFFFFF`, Pill `rgba(14, 19, 27, 0.88)`, Highlight `#FDE047` | Memenuhi rasio kontras WCAG AAA di atas footage terang maupun adegan 3D gelap. |

## 3. Material, Pencahayaan, & Anti-Slop Design Gate
- **Bawang 3D:** Material organik lembap (`roughness: 0.38–0.52`, `clearcoat: 0.25` pada permukaan potongan basah), dinding sel poligonal heksagonal bertingkat (`>= 0.08` jarak antar lapisan untuk mencegah z-fighting), kompartemen vakuola semi-transparan (`depthWrite={false}`), tanpa bentuk yang menyerupai organ hewan.
- **Molekul *syn*-propanethial-*S*-oxide:** Model ball-and-stick akurat $\text{C}_3\text{H}_6\text{OS}$ (3 atom C propil, 1 atom S kuning terikat rangkap ke C1, 1 atom O merah posisi *syn*/*Z*, dan 6 atom H). Di udara ditampilkan sebagai partikel molekul mikroskopis konseptual (bukan asap hijau/kuning palsu) disertai label kecil `Visualisasi konseptual`.
- **Mata 3D:** Bola mata anatomis dengan kornea cembung transparan terpisah di depan iris bertekstur serat radial, konjungtiva kemerahan halus di tepi sklera, film air mata mengilap tipis, jejaring ujung saraf kornea bercabang (bukan kabel listrik kaku), serta kelenjar lakrimal berlobus di posisi superior-temporal.
- **Lighting 4-Point:** Hemisphere ambient lembut (`#D8E6F5` / `#2A2230`) + Key Light hangat (`#FFF4E6`, posisi atas-depan-kanan) + Fill Light sejuk (`#B8D4F2`) + Rim Light tipis (`#E2EEFF`) untuk memisahkan siluet kornea, molekul, dan dinding sel tanpa bloom/glow berlebihan.
- **Anti-Slop Dials:** `ENERGY 2 (Balanced Documentary)` / `RHYTHM 3 (Varied Macro-to-Micro)` / `MOTION 3 (Cinematic 45 FPS Choreography)`. Nol em-dash (`—`), nol glow dekoratif tanpa fungsi, nol komentar slop di `src/`.
