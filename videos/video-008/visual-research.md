---
title: "Visual Research & Art Direction Video 008: Kenapa Kita Bersin?"
date: 2026-12-07
tags:
  - sakusains
  - video-008
  - visual-research
  - anti-slop
aliases:
  - Visual Research Video 008
status: final
---

# Deep Visual Research & Art Direction — SakuSains Video 008

## 1. Liveliness Dials (`anti-slop` Part 3)
- **ENERGY: 3 (Dynamic High-Contrast Documentary)** — Pembukaan dramatis membangun antisipasi sebelum bersin, masuk ke makro biologis yang intim dan jernih, memuncak pada klimaks tekanan & semburan fluida berkecepatan tinggi, lalu mendarat hangat bersama Saku.
- **RHYTHM: 3 (Varied Hybrid Composition)** — Berganti secara terencana: Real Footage antisipasi bersin (S1) -> Saku pemandu (S2) -> Makro 3D Rongga Hidung, Mukosa, Silia & Partikel Debu/Serbuk Sari (S3) -> 3D Jalur Saraf Trigeminal ke Batang Otak (S4) -> 3D Biomekanika Diafragma/Paru + Semburan Fluida + Real Footage Bersin (S5) -> Outro Saku & pertanyaan reflektif (S6).
- **MOTION: 3 (Choreographed Camera + Physics-Informed Motion)** — Dolly-in antisipasi, fly-through makro melintasi silia, tracking shot mengikuti impuls saraf, ekspansi-kompresi elastis diafragma diikuti semburan turbulen 96 partikel instanced.

---

## 2. Spesifikasi Anatomi, Material, & Tekstur per Struktur 3D

### A. Rongga Hidung, Konka, Mukosa, Silia, & Lendir (`NasalMucosa3D.tsx`)
- **Anatomi:** Permukaan mukosa berlekuk organik menyerupai lipatan konka hidung (*turbinates*), dibangun dari `PlaneGeometry` / `SphereGeometry` terindeks beresolusi tinggi (`64×48`) dengan deformasi sinusoidal halus (`computeVertexNormals()`).
- **Material & Tekstur:**
  - **Mukosa lembap:** Warna `#D47472` hingga `#B85658`, `roughness: 0.34`, `metalness: 0.04` (kilau lembap lembut seperti jaringan basah, bukan plastik licin).
  - **Lapisan mukus tipis:** Lapisan terpisah `>= 0.08` unit di atas mukosa (mencegah z-fighting di `swangle`), warna `#A8CBBF`, `transparent: true`, `opacity: 0.24`, `roughness: 0.18`, `depthWrite={false}`.
  - **Silia (*InstancedMesh* 80 helai):** Silinder halus berujung membulat `#E8A6A4` bergoyang ritmis terkoordinasi (*metachronal wave* lembut berbasis fase spasial).
  - **Partikel Debu & Serbuk Sari:** Geometri bervariasi — serbuk sari berduri/bertekstur emas `#F59E0B` dan butiran debu abu hangat `#CBD5E1` melayang mengikuti kurva aliran udara lalu menempel (*contact*) pada mukosa, memicu riak aktivasi sensorik merah-kuning di titik kontak.

### B. Saraf Trigeminal (CN V) & Batang Otak (`TrigeminalReflex3D.tsx`)
- **Anatomi:** Siluet tengkorak/otak transparan lembut (`SphereGeometry` terindeks, `opacity: 0.28`, `depthWrite={false}`) + struktur batang otak (*pons* & *medula oblongata*) yang proporsional di pangkal bawah, serta serabut **saraf trigeminal** (`TubeGeometry` halus) berjalan dari area rongga hidung anterior menuju nukleus trigeminal di medula.
- **Material & Impuls:** Serabut saraf berwarna krem-emas hangat `#E2E8F0` dengan 28 paket impuls aksi (*InstancedMesh* `#FDE047`) mengalir terarah dari hidung ke batang otak (bukan petir acak dekoratif). Area pusat refleks di medula berdenyut hangat saat sinyal tiba.

### C. Biomekanika Paru, Diafragma, & Semburan Bersin (`SneezeMechanics3D.tsx`)
- **Anatomi:** Sepasang paru-paru 3D terindeks (`SphereGeometry` terdeformasi anatomis), kubah **diafragma** otot melengkung di bawah paru, trakea + katup **glotis** di atas, serta semburan 96 partikel awan turbulen (*InstancedMesh*) saat glotis terbuka mendadak.
- **Koreografi Fisika 3 Fase (Deterministik):**
  1. **Inspirasi (0%–36%):** Diafragma turun, paru mengembang penuh, glotis terbuka.
  2. **Kompresi (36%–60%):** Glotis menutup rapat (berubah aksen amber-coral), diafragma & dinding dada menekan ke dalam, paru menyusut dengan tegangan tinggi.
  3. **Ekspulsi (60%–100%):** Glotis terbuka mendadak, udara & 96 partikel turbulen melesat keluar ke atas-depan membentuk awan multifase yang mengembang (*Bourouiba turbulent puff*).

---

## 3. Pencahayaan (4-Point Biological Lighting)
- **Hemisphere Light:** `#FFF7ED` (atas) / `#1E293B` (bawah), intensitas `0.90`.
- **Key Light:** Hangat `#FFF2DF`, intensitas `1.35`, posisi `[4.5, 6.0, 5.5]` untuk membentuk kontur mukosa & paru.
- **Fill Light:** Sejuk `#BAE6FD`, intensitas `0.55`, posisi `[-4.2, -1.5, 3.8]` untuk kedalaman bayangan tanpa hitam pekat.
- **Rim Light:** Hangat `#FDE68A`, intensitas `0.70`, posisi `[0.4, 2.5, -5.0]` untuk memisahkan siluet anatomi dari latar `#111827`.

---

## 4. Palet Terkendali (`anti-slop` R-29: 3 Core + 1 Accent) & Alasan Desain (`R-31`)
- **Core 1 — Deep Slate (`#111827`):** Kontras tinggi (`>= 10:1`) bagi anatomi 3D dan pill subtitle.
- **Core 2 — Organic Mucosa Rose (`#D47472` / `#B85658`):** Representasi biologis jaringan hidung & paru yang ramah edukasi.
- **Core 3 — Warm Lab Cream (`#F6EFE6` / `#E7DACB`):** Konsistensi studio resmi Saku (`Saku.md`).
- **Accent — Reflex Gold (`#F59E0B` / `#FDE047`):** Membedakan partikel iritan/serbuk sari, impuls saraf trigeminal, dan sorotan kata kunci subtitle.
- **Subtitle Safe Area:** `bottom: 420px`, margin kiri-kanan `84px`, maks 2 baris, nol em-dash (`—`).
