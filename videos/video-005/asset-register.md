---
title: "Asset Register & Provenance Video 005"
date: 2026-12-03
tags:
  - sakusains
  - video-005
  - assets
  - licensing
aliases:
  - Asset Register Video 005
status: verified
---

# Asset Register: SakuSains Video 005 (Rantai Menguap)

> [!important] Verifikasi Lisensi & Etika Media Nyata
> Seluruh foto manusia asli di bawah ini bersumber dari **Wikimedia Commons** dengan lisensi terbuka yang terverifikasi (`CC BY 2.0` / `CC BY-SA 4.0`), telah diperiksa kualitas dan subjeknya secara visual, tidak menampilkan anak di bawah umur tanpa izin, tidak dimodifikasi identitas wajahnya (*no face replacement / no deepfake*), dan tidak menyiratkan bahwa subjek merupakan bagian dari penelitian ilmiah.

---

## 1. Aset Foto Manusia Asli Terunduh & Terpakai (`public/media/`)

| Nama File | Jenis | URL Halaman Asli | URL Download Asli | Kreator | Platform | Lisensi | Tanggal Akses | Resolusi Lokal | Atribusi | Scene |
|---|---|---|---|---|---|---|---|---|---|---|
| `yawn_sueno.jpg` | Foto asli (close-up wanita menguap menutup mulut) | https://commons.wikimedia.org/wiki/File:Sue%C3%B1o_(9215495371).jpg | https://upload.wikimedia.org/wikipedia/commons/d/d3/Sue%C3%B1o_%289215495371%29.jpg | Juanedc (Zaragoza, España) | Wikimedia Commons (via Flickr) | CC BY 2.0 | 2026-12-03 | 1600 x 1067 | Wajib (tercatat di register & deskripsi) | Scene 1 (Hook #1), Scene 3 (Kolase) |
| `yawn_sleepy_man.jpg` | Foto asli (pria menguap di luar ruangan dengan orang lain di belakang) | https://commons.wikimedia.org/wiki/File:Sleepy_(6061273174).jpg | https://upload.wikimedia.org/wikipedia/commons/b/b3/Sleepy_%286061273174%29.jpg | Chris Waits | Wikimedia Commons (via Flickr) | CC BY 2.0 | 2026-12-03 | 1600 x 1067 | Wajib (tercatat di register & deskripsi) | Scene 1 (Hook #2), Scene 3 (Kolase) |
| `yawn_social_caucus.jpg` | Foto asli (pria menguap lebar di tengah kerumunan sosial) | https://commons.wikimedia.org/wiki/File:Boring_political_caucus_(25450068264).jpg | https://upload.wikimedia.org/wikipedia/commons/7/7f/Boring_political_caucus_%2825450068264%29.jpg | James Brooks (Juneau, Alaska) | Wikimedia Commons (via Flickr) | CC BY 2.0 | 2026-12-03 | 1600 x 1021 | Wajib (tercatat di register & deskripsi) | Scene 1 (Rantai Sosial), Scene 3 (Kolase), Scene 6 |
| `yawn_tired_face.jpg` | Foto asli (profil samping pria muda menguap saat golden hour) | https://commons.wikimedia.org/wiki/File:Tired_face.jpg | https://upload.wikimedia.org/wikipedia/commons/d/db/Tired_face.jpg | Jineshpanchal | Wikimedia Commons | CC BY-SA 4.0 | 2026-12-03 | 1600 x 1064 | Wajib (ShareAlike) | Scene 3 (Kolase), Scene 4 (Transisi Pengamatan Visual) |
| `yawn_ajawajaa.jpg` | Foto asli (profil samping wanita menguap menutup mulut) | https://commons.wikimedia.org/wiki/File:Ajawajaa.jpg | https://upload.wikimedia.org/wikipedia/commons/4/4e/Ajawajaa.jpg | Yusmery94 | Wikimedia Commons | CC BY-SA 4.0 | 2026-12-03 | 1477 x 1600 | Wajib (ShareAlike) | Scene 3 (Kolase Keragaman Wajah) |
| `yawn_subway_woman.jpg` | Foto asli (candid hitam-putih wanita menguap di peron kereta) | https://commons.wikimedia.org/wiki/File:14_Street_subway_station_woman_yawning.jpg | https://upload.wikimedia.org/wikipedia/commons/f/f1/14_Street_subway_station_woman_yawning.jpg | Imad HADDAD | Wikimedia Commons | CC BY 2.0 | 2026-12-03 | 1059 x 1600 | Wajib (tercatat di register & deskripsi) | Scene 3 (Kolase Keragaman Situasi) |

---

## 2. Catatan Video Footage Pexels (Kandidat Opsional Manual)

Pencarian stok video gratis berlisensi **Pexels License** menemukan kandidat video manusia asli berkualitas tinggi berikut:

- **A Student Yawning at a Desk:** https://www.pexels.com/video/a-student-yawning-5976211/
- **A Young Girl Yawning While Sitting at a Desk:** https://www.pexels.com/video/a-young-girl-yawning-while-sitting-on-a-chair-7966953/
- **Woman Yawning and Looking at Camera:** https://www.pexels.com/video/woman-yawning-and-looking-at-camera-6593025/
- **A Man Covering His Mouth While Yawning:** https://www.pexels.com/video/a-man-covering-his-mouth-while-yawning-8539228/

> [!note] Keterbatasan Akses Otomatis
> Halaman unduhan langsung Pexels dilindungi proteksi anti-bot Cloudflare sehingga tidak diunduh secara otomatis (sesuai aturan etika untuk tidak melewati tantangan anti-bot). Untuk produksi saat ini, seluruh adegan media nyata menggunakan 6 foto manusia asli beresolusi tinggi dari Wikimedia Commons di atas dengan gerak sinematik Ken Burns, kedalaman paralaks berlapis, dan *color grading* alami. Jika pemilik proyek ingin menukar foto pembuka dengan klip MP4 Pexels, komponen `RealMediaStage.tsx` dapat langsung memakai `OffthreadVideo` dengan menaruh file MP4 di `public/media/`.

---

## 3. Aset Visual Ilmiah & 3D Orisinal (Dibangun Prosedural di Kode)

- **Karakter 2D Resmi Saku (`src/components/SakuCharacter.tsx`):** Mengikuti `Saku.md` 100% tanpa mengubah proporsi, gaya rambut, warna kulit `#D9A77F`, kacamata hitam matte `#252525`, maupun jas lab `#F4F4F2`, dengan tambahan animasi ekspresi menguap bertahap (rahang membuka gradual, pipi terangkat halus, mata menyipit wajar, dan gerak kepala).
- **Karakter Pendukung Pelajar (`src/components/FriendCharacter.tsx`):** Teman belajar Saku (Raka) dengan animasi menguap bertahap di ruang belajar.
- **Model Otak & Jaringan Kognisi Sosial 3D (`src/three/SocialBrain3D.tsx`):** Visualisasi konseptual 3D berindeks halus (`SphereGeometry(1.0, 112, 84)`) dengan lekukan *gyri/sulci* organik dan 3 simpul proses konseptual (**Pengamatan Tindakan**, **Perhatian Sosial**, **Respons Emosional**) yang terhubung lembut. Disajikan eksplisit sebagai visualisasi konseptual, bukan rekaman langsung.
- **Ruang Belajar 3D (`src/three/StudyRoom3D.tsx`):** Lingkungan ruang belajar hangat berdimensi nyata (meja kayu bertekstur, jendela cahaya sore, rak buku, lampu meja, dan kedalaman ruang) yang menyatu dengan Saku dan Raka.
