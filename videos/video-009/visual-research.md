---
title: "Visual Research Video 009"
date: 2026-12-07
tags:
  - sakusains
  - video-009
  - visual-research
aliases:
  - Visual Research Video 009
status: verified
---

# Riset Visual & Arah Seni SakuSains Video 009

## 1. Dials Anti-Slop & Identitas Visual Episode
- **Dials (`antislop` Part 3):** `ENERGY 2 (Balanced)` / `RHYTHM 3 (Varied)` / `MOTION 3 (Cinematic Choreography)`.
- **Alasan 1 Baris (R-31):**
  - **Palet Warna (3+1):** Latar jaringan dermis hangat `#2A151B` / `#4A1D28` (kontras tinggi untuk sel 3D dan teks putih WCAG >= 7:1), epidermis krem-kulit `#D9A77F` (selaras natural dengan kulit manusia & Saku), darah/kapiler merah organik `#B91C1C` & `#DC2626`, serta aksen fungsional emas-krem fibrin/kolagen `#F5D08A` dan biru-putih sel imun `#E0F2FE`.
  - **Integrasi 3 Pendekatan Visual:** Real footage berlisensi Pixabay untuk pembukaan sehari-hari dan penutup kulit sehat; 3D deterministik (`Three.js` + `@remotion/three`) untuk penampang kulit berlapis & mekanisme seluler tak kasatmata; 2D vektor bersih untuk label anatomi, penunjuk lapisan, Saku (`100% Saku.md`), dan subtitle lower-middle.
  - **Tipografi:** Sans-serif modern bersih (`Inter` / `Segoe UI` / system sans bold) dengan hierarki jelas, tanpa monospace dekoratif atau uppercase berlebihan.
  - **Pencahayaan 3D:** 4-point organic lighting (hemisphere hangat, key light lembut, fill cool-rose untuk kedalaman jaringan, dan rim light halus agar tepi trombosit, fibrin, neutrofil, makrofag, dan serat kolagen terpisah jelas tanpa material plastik/neon).

## 2. Referensi Anatomi & Detail Objek 3D
1. **Penampang Kulit Berlapis (`SkinCutaway`):**
   - **Epidermis:** Lapisan atas krem-hangat (`#D8A47F`) dengan celah goresan V-shaped yang realistis, bukan potongan kubus kaku.
   - **Dermis:** Lapisan tengah merah muda-terakota (`#9E4A52`) dengan tekstur organik halus tempat kapiler, fibroblas, dan kolagen bekerja.
   - **Hipodermis:** Lapisan dasar lemak kekuningan lembut (`#CFA86E`) di bawah dermis sebagai fondasi orientasi ruang.
2. **Fase Hemostasis (`Hemostasis3D.tsx`):**
   - Pembuluh kapiler semi-transparan di dermis dengan celah pecah dan animasi **vasokonstriksi** (diameter menyempit saat cedera).
   - **Eritrosit (Sel Darah Merah):** Bentuk bikonkaf realistis (torus+disc halus, bukan bola polos) mengalir dalam aliran darah.
   - **Trombosit:** Keping kecil tidak beraturan berwarna krem-pucat yang berkumpul dan menempel di tepi robekan membentuk sumbat awal.
   - **Jaring Fibrin:** Anyaman serat tipis keemasan (`CatmullRomCurve3` / `TubeGeometry`) yang muncul bertahap menyilang di atas trombosit untuk mengunci bekuan.
3. **Fase Inflamasi & Keropeng (`Inflammation3D.tsx`):**
   - **Neutrofil:** Sel imun bulat berlobus inti (multi-lobed nucleus terlihat samar) berwarna putih-biru lembut yang bermigrasi dari kapiler menuju bakteri/serpihan rusak.
   - **Makrofag:** Sel imun lebih besar bertekstur membran organik yang membersihkan sisa serpihan dan memancarkan partikel sinyal kimia (sitokin/growth factors) lembut menuju dermis.
   - **Keropeng (*Scab*):** Lapisan permukaan cokelat-merah tua bertekstur kering di puncak celah luka, jelas terpisah secara struktural dari lapisan epidermis di bawahnya.
4. **Fase Proliferasi & Remodeling (`Proliferation3D.tsx`):**
   - **Fibroblas:** Sel memanjang berbentuk gelendong (*spindle-shaped*) yang aktif di dermis.
   - **Serat Kolagen:** Bundel serat krem-emas yang mula-mula tersusun longgar (Tipe III) lalu menebal dan tersusun sejajar kuat (Tipe I saat remodeling).
   - **Angiogenesis:** Cabang kapiler merah baru yang tumbuh memanjang menuju jaringan granulasi.
   - **Keratinosit:** Barisan sel epidermis dari tepi kiri dan kanan yang merayap menutup permukaan di bawah keropeng, sementara keropeng perlahan terangkat/menipis saat penutupan selesai.

## 3. Penempatan Safe Zone & Anti-Slop Gate
- Seluruh titik fokus 3D dan kartu label diletakkan pada zona visual utama (`y: 160px` s.d. `1380px`).
- Rel subtitle dikunci pada `bottom: 420px`, margin horizontal `84px`, maksimal 2 baris, di atas zona tombol UI TikTok/Reels/Shorts.
- Kredit sumber ilmiah ringkas (`Sumber: StatPearls / NCBI Bookshelf`) diletakkan rapi di sudut kanan atas tanpa mengganggu fokus utama.
