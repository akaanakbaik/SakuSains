---
title: "Production Memory Video 004"
date: 2026-12-02
tags:
  - sakusains
  - video-004
  - memory
  - production
aliases:
  - Production Memory 004
status: final-published
---

# Production Memory: Video 004 (Kenapa Kita Bisa Bermimpi Saat Tidur?)

> [!important] Hubungan dengan Dokumentasi Induk
> Dokumen ini menyimpan keputusan teknis dan kreatif khusus Video 004 tanpa menduplikasi aturan induk di `Brand.md`, `Saku.md`, dan `production-guide.md`. Lihat juga [[skill-audit]], [[research-memory]], [[script]], [[storyboard]], dan [[visual-direction]].

---

## 1. Keputusan Konsep & Karakter

- **Perjalanan Kamera Satu Benang Merah (*One-Thread Documentary Journey*):** Kamar tidur malam (`02:14`) -> kepala tokoh tidur -> korteks otak 3D berlekuk -> batang otak & korda spinalis (REM atonia) -> jaringan neuron piramidal mikroskopik & penampang limbik -> dunia mimpi surealis 3D -> ruang observasi malam bersama Saku.
- **Kepatuhan Penuh `Saku.md`:** Karena `Saku.md` melarang penggantian pakaian resmi (jas lab putih `#F4F4F2`) dan pelepasan kacamata hitam `#252525`, adegan tidur di atas kasur diperankan oleh tokoh pelajar pendukung (**Arka**) dalam piyama teal dengan mata terpejam alami (`◡`). Karakter resmi **Saku** tampil 100% sesuai spesifikasi `Saku.md` (tanpa pencerminan horizontal `flipX` agar arah belahan rambut dan saku dada tidak pernah terbalik) pada adegan kesimpulan dan penutup.

---

## 2. Arsitektur Visual 3D + 2D Hybrid (Peningkatan Besar dari Video 001-003)

1. **Film Layar Penuh 1080x1920 (`captions-overlay` + referensi `xmhE0imh.jpg`):** Menghilangkan ruang gelap kosong di bawah subtitle yang sempat muncul pada Video 003. Seluruh dunia 3D dan lantai studio mengisi penuh bingkai `1080 x 1920`, sementara fokus anatomi/wajah tetap berada aman di atas rel subtitle (`bottom: 420px`).
2. **Geometri Otak 3D Berindeks Halus (`BrainAnatomy3D.tsx`):** Menggunakan `SphereGeometry(1.0, 112, 84)` berindeks dengan deformasi matematis *gyralFoldField*, celah fisura longitudinal rapat alami, sulkus Sylvian, *corpus callosum*, serebelum berlipat (*folia*), batang otak (*pons/medulla*), dan pewarnaan verteks dinamis per frame untuk membedakan gelombang `Non-REM`, `REM`, *Posterior Sensory Hot Zone* (emas hangat), dan pelambatan *Prefrontal Cortex* (biru-teal tenang) beserta pendaran dalam **Hipokampus** & **Amigdala**.
3. **Jaringan Neuron Piramidal 3D (`NeuronNetwork3D.tsx`):** Lima neuron bervolume organik dengan cabang dendrit bertingkat (`TubeGeometry` pada `CatmullRomCurve3`), selubung mielin bersegmen, tombol sinapsis, dan paket sinyal potensial aksi deterministik (`InstancedMesh`).
4. **Dunia Mimpi 3D (`DreamscapeStage3D.tsx`):** Pulau awan malam berlapis, tangga kayu melayang, buku catatan terbuka dengan halaman bergerak halus, jam saku emas berdetak, bola memori bercahaya, dan pesawat kertas origami yang meluncur mengikuti kurva 3D.

---

## 3. Riwayat Masalah & Solusi Selama Iterasi Visual QA

- **Iterasi 1 -> Iterasi 2:**
  1. *Masalah:* `IcosahedronGeometry` pada otak dan soma neuron tampak *faceted* (kotak-kotak segitiga) karena sifat geometri non-indexed menghasilkan normal permukaan datar. *Solusi:* Diganti ke `SphereGeometry` berindeks resolusi tinggi (`112x84` pada hemisfer otak, `40x32` pada soma neuron) sehingga `computeVertexNormals()` menghasilkan lekuk *gyri/sulci* organik halus.
  2. *Masalah:* Lengkung kelopak mata tokoh tidur menghadap ke atas (`◠`). *Solusi:* Dirotasi `Math.PI` menjadi lengkung tidur tenang ke bawah (`◡`) ditambah alis rileks.
  3. *Masalah:* Bilah tepi selimut kaku seperti papan. *Solusi:* Diganti dengan geometri lipatan kain melengkung (`foldCollarGeometry`) yang mengikuti kontur dada bernapas.
- **Iterasi 2 -> Iterasi 3:**
  1. *Masalah:* Punggung selimut sedikit menutupi hidung Arka saat kamera mendekat di `f=150`, serta interpolasi kamera linear dari depan ke belakang otak membuat `f=410` terlalu dekat. *Solusi:* Bantal/kepala dinaikkan sedikit dengan sudut kamera lebih tinggi, dan ditambahkan titik kontrol orbit melingkar di `f=395` (`radius ~5.6`).
  2. *Masalah:* Celah tengah antar-hemisfer otak terlalu lebar (`0.49` unit) dan `flipX` pada pose tunjuk Saku membalik arah belahan rambut. *Solusi:* Dinding medial dirapatkan ke `0.035` unit dari garis tengah, pesawat kertas dipisahkan dari buku melayang di `f=1130`, dan Saku dijaga `flipX={false}` dengan pose `explain`.

---

## 4. Status Audio Final, Render, CDN & Catatan Video 005

1. **Integrasi Audio ElevenLabs V4 & Render Final (SELESAI):** File asli `public/audio/ElevenLabs_2026-12-02T15_20_38_Afri - Young Social Media Creator_pvc_s50_sim75_v4(1).mp3` (`58.04s`) dioptimalkan ke `public/audio/final-mix.mp3` (`atempo=1.08`, `highpass=80`, EQ vokal, kompresi ringan, *sidechain ducking* soundbed & SFX, `loudnorm` -> `-15.9 LUFS`, `LRA 2.1 LU`, `Peak -1.6 dBFS`, `48 kHz stereo`). Seluruh 7 shot dan 16 cue subtitle disinkronkan ke `1620 frames` (`54.000s <= 55.0s`), dirender ke `output/kenapa-bermimpi-004.mp4` (`28.79 MB`, `H.264 High L4.0`, `CRF 16`, `yuv420p`, `BT.709`, `AAC LC 48 kHz`), lolos `short_qa.py` (`0` black, `0` white, `0` frozen >= 12f), dan diunggah ke OwsCDN (**https://cdn.owens.my.id/xaq9QFet.mp4**) serta didaftarkan pada `README.md` root.
2. **Pelajaran untuk Video 005:**
   - Selalu gunakan geometri berindeks (`SphereGeometry`, `PlaneGeometry`, `TubeGeometry`) atau `mergeVertices` saat mendeformasi permukaan organik di Three.js agar normal pencahayaan mulus.
   - Saat membuat gerak kamera *orbit* mengelilingi objek pusat di `cameraRig.ts`, selalu tambahkan waypoint kuadran tengah agar lintasan interpolasi membentuk busur melingkar, bukan memotong dekat titik pusat `(0,0,0)`.
   - Pertahankan kalibrasi ~`2.30 - 2.42 kata/detik` untuk naskah Bahasa Indonesia di ElevenLabs V4 (~115-125 kata untuk target 50-53 detik).
