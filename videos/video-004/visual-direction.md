---
title: "Visual & Art Direction Video 004"
date: 2026-12-02
tags:
  - sakusains
  - video-004
  - art-direction
  - design-system
aliases:
  - Design Direction Video 004
status: locked
---

# Art Direction & Design System: Video 004 (Nocturne Neuroscience)

> [!important] Design Direction Declaration (`anti-slop` R-31 & R-37)
> Dokumen ini menetapkan arah gaya resmi (*Design Read & Liveliness Dials*) untuk Video 004 sebelum penulisan kode animasi, selaras dengan `Brand.md`, `Saku.md`, dan `production-guide.md`.

---

## 1. Liveliness Dials (`anti-slop` Part 3)

- **ENERGY: 2 (Balanced Documentary):** Sinematik, hangat, dan berwibawa seperti dokumenter sains modern; memikat sejak frame pertama tanpa efek kilat atau *glitch* murahan.
- **RHYTHM: 3 (Varied Scene Compositions):** Komposisi berubah secara fungsional mengikuti skala perjalanan cerita: *wide/medium bedroom* -> *close-up kepala & transisi kranial* -> *3D brain lateral/cutaway* -> *split-depth REM mata + batang otak + siluet tubuh* -> *macro jaringan neuron piramidal* -> *3D surreal dreamscape* -> *studio penutup bersama Saku*.
- **MOTION: 3 (Choreographed 3D Camera & Physical Secondary Motion):** Kamera 3D bergerak dengan motivasi naratif (*Vector Law*: Z-push saat menyelam lebih dalam ke otak dan mimpi, orbit halus saat membedah jaringan otak, Z-pull saat merangkum kesimpulan), dipadukan dengan gerak sekunder fisik (napas dada di balik selimut, rambatan potensial aksi di akson, ayunan gravitasi rendah di dunia mimpi).

---

## 2. Palet Warna Fungsional (3 Kelompok Warna Inti + 1 Aksen)

| Peran Warna | HEX | Alasan Fungsional Satu Baris (R-31) |
|---|---|---|
| **1. Nocturne Indigo (Ruang Malam & Kranial)** | `#0B132B` / `#13223F` / `#1E3359` | Menciptakan suasana tidur malam yang tenang sekaligus memberi kontras tinggi (WCAG AAA) bagi struktur anatomi otak dan teks. |
| **2. Cortical Rose-Terracotta (Jaringan Biologis)** | `#D88C84` (gyri) / `#9E5252` (sulci) / `#E6C3B8` (batang otak & traktus) | Merepresentasikan warna jaringan otak biologis yang mudah dikenali tanpa terlihat seperti bola plastik atau lampu neon fiksi ilmiah. |
| **3. Moonlit Slate & Warm Cedar (Kamar & Studio)** | `#293B5F` (selimut), `#7C563C` (kayu ranjang), `#D6E4F7` (cahaya bulan) | Memberi tekstur ruang fisik nyata yang hangat dan membumi saat adegan tidur dan penutup. |
| **4. Synaptic Amber & Calm Teal (Aksen Status Saraf)** | `#F6C453` (aktif/sinapsis) & `#4ECDC4` (istirahat/inhibisi atonia) | Membedakan secara instan antara area otak yang menyala aktif (emas hangat) dan area logika yang melambat atau otot yang dikunci batang otak (teal tenang). |

> **Pengecualian wajib identitas karakter:** Seluruh warna pada karakter resmi **Saku** mengikuti 100% palet warna solid `Saku.md` (`#D9A77F`, `#25272B`, `#252525`, `#F4F4F2`, `#263B59`, `#41434A`, `#F5F5F5`, outline `#303238`) tanpa perubahan apa pun.

---

## 3. Alasan Satu Baris untuk Setiap Keputusan Desain Utama (R-31)

- **Mengapa 100% layar penuh 1080x1920 tanpa sabuk kosong di bawah subtitle?** Agar dunia 3D terasa utuh dan sinematik seperti film dokumenter (mengikuti `captions-overlay` dan referensi `xmhE0imh.jpg`), sementara subjek fokus tetap ditata di area tengah-atas.
- **Mengapa otak 3D dibangun dengan deformasi *gyri/sulci* dan dua hemisfer?** Agar penonton langsung mengenali struktur korteks manusia yang nyata, bukan bola halus generik.
- **Mengapa neuron digambar dengan soma piramidal, dendrit bercabang, akson, dan celah sinapsis?** Agar komunikasi antarsel saraf terlihat akurat secara biologis, bukan sekadar garis bercahaya abstrak.
- **Mengapa karakter tidur menggunakan tokoh pendukung (Arka) berpakaian tidur, bukan Saku berjas lab di kasur?** Karena `Saku.md` melarang penggantian pakaian atau pelepasan kacamata pada Saku, sedangkan seseorang yang tidur nyenyak di kasur paling meyakinkan bila mengenakan pakaian tidur tanpa kacamata; Saku tetap hadir resmi dengan jas lab dan kacamata sebagai pemandu sains.
- **Mengapa tipografi menggunakan satu keluarga sans-serif geometris humanis (`Plus Jakarta Sans` / fallback sistem bersih)?** Agar keterbacaan di layar ponsel maksimal, tegas pada ukuran subtitle 38px, dan konsisten dengan Video 001-003.
- **Mengapa posisi subtitle ditetapkan di `bottom: 420px`?** Agar berada tepat di zona *lower-middle* (~22% dari bawah), aman dari seluruh antarmuka TikTok/Reels/Shorts, dan lebih tinggi dari posisi evaluasi Video 001.

---

## 4. Pembagian Peran 2D dan 3D

### Elemen 3D (`@remotion/three` + `Three.js` Deterministik)
1. **Kamar Tidur Malam (`BedroomStage3D.tsx`):** Ranjang kayu, kasur dengan lekuk tumpuan, selimut berlapis yang mengikuti kontur dada bernapas, bantal, meja nakas dengan jam `02:14`, jendela berbilah dengan berkas cahaya bulan lembut, rak buku latar kabur (*depth layering*), dan partikel debu mikro yang bergerak lambat.
2. **Otak Anatomis & Jalur Batang Otak (`BrainAnatomy3D.tsx`):** Hemisfer serebral kiri-kanan berlekuk *gyri/sulci*, fisura longitudinal, serebelum berlipat, batang otak (pons & medula), korda spinalis atas, serta iluminasi selektif per wilayah (*posterior sensory hot zone*, *amigdala*, *hipokampus*, *korteks prefrontal dorsolateral* yang meredup).
3. **Jaringan Neuron Piramidal (`NeuronNetwork3D.tsx`):** Kelompok neuron 3D berstruktur lengkap dengan rambatan sinyal potensial aksi di sepanjang akson menuju tombol sinapsis.
4. **Dunia Mimpi Surealis (`DreamscapeStage3D.tsx`):** Pulau awan malam berlapis, lengkung tangga melayang dengan perspektif arsitektural, buku catatan harian yang halamannya terbuka lembut, jam saku melayang, dan pesawat kertas bercahaya hangat yang meluncur mengikuti kurva halus sebagai simbol potongan pengalaman harian yang dirangkai ulang.

### Elemen 2D (`SVG` & `HTML/CSS` Terintegrasi)
1. **Karakter Resmi Saku (`SakuCharacter.tsx`):** Vektor 2D bersih sesuai `Saku.md` untuk adegan jembatan rasa ingin tahu / penutup ilmiah.
2. **Inset & Callout Ilmiah (`ScientificHUD.tsx`):** Indikator siklus `Non-REM <-> REM`, inset anatomi gerakan mata cepat (*Rapid Eye Movement*) & siluet penguncian otot rangka (*REM Atonia*), serta label wilayah otak dengan garis penunjuk presisi dan kontras tinggi.
3. **Subtitle Lower-Middle (`SubtitleOverlay.tsx`):** Posisi tetap `bottom: 420px`, margin kiri-kanan `84px`, maksimal 2 baris, animasi masuk/keluar halus 5 frame.
