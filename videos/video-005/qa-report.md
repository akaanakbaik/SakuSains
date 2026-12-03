---
title: "QA Report Video 005 (Preview Visual)"
date: 2026-12-03
tags:
  - sakusains
  - video-005
  - qa
status: visual-qa-passed-awaiting-audio
---

# Laporan Quality Assurance: SakuSains Video 005 (Preview Visual)

> [!warning] Status Audio
> File `narration.mp3` hasil generate manual ElevenLabs V4 belum diunggah oleh pemilik proyek. QA di bawah ini memverifikasi **100% aspek visual, teknis video, akurasi ilmiah, lisensi aset, dan tata letak subtitle**. Tahap sinkronisasi audio, mixing (`-16 LUFS`, `<= -1.0 dBTP`), dan final render akan dijalankan segera setelah `narration.mp3` tersedia.

---

## 1. Hasil Verifikasi Teknis & `short_qa.py`

- **TypeScript (`npm run typecheck`):** PASS (`0 errors`).
- **Resolusi & Aspect Ratio:** `1080 x 1920` (9:16), `30 FPS`, `1560 frames` (`52.05s`, dalam target `50-55 detik`).
- **Codec & Color:** `H.264 / AVC High Profile Level 4.0`, `CRF 16`, `yuv420p`, `BT.709`, `AAC LC 48 kHz Stereo`.
- **Deteksi Cacat Frame (`short_qa.py`):**
  - `black frames`: **0** (`[]`)
  - `unplanned white flashes`: **0** (`[]`)
  - `frozen spans >= 12f`: **0** (`[]`)
  - `mean motion diff`: `1.14` (seluruh adegan hidup dan bergerak terarah).
- **Audio Track (Preview):** Silent placeholder (`-70.0 LUFS`) menunggu `narration.mp3`.

---

## 2. Riwayat Iterasi Perbaikan Visual QA

- **Iterasi 1 -> Iterasi 2 (Ditemukan lewat inspeksi 8 still frame awal & diperbaiki sebelum full render):**
  1. *Masalah:* Kaca jendela 3D di `StudyRoom3D.tsx` tertimbun di belakang bingkai kayu (`z=0.02` vs `0.04`), sehingga tampak seperti papan cokelat gelap. *Solusi:* Dipindahkan ke `z=0.045` dengan palang jendela di `z=0.055`, menghasilkan cahaya jendela sore yang hangat dan alami.
  2. *Masalah:* Meja belajar 3D terlalu maju ke depan sehingga kaki Saku dan Raka tampak berdiri di atas meja. *Solusi:* Meja diposisikan rapi di sepanjang dinding belakang (`z=-1.25`), sehingga karakter berpijak alami di lantai ruang belajar.
  3. *Masalah:* Rotasi lengan saat menguap terlalu melebar ke samping dan Raka belum memakai sepatu. *Solusi:* Sudut lengan diperhalus menjadi gestur natural dan Raka dilengkapi sepatu kasual putih-abu.
  4. *Masalah:* Cincin fokus optik Scene 4 (`f=780`) berada di rambut subjek, dan kamera orbit 3D otak Scene 5 (`f=1080`) terlalu dekat sehingga hemisfer terpotong di tepi layar. *Solusi:* Cincin fokus dikunci tepat ke mata profil samping (`cx=370, cy=960`), dan radius orbit `SocialBrain3D` diperlebar ke `~7.2-7.8` sehingga seluruh model otak + 3 simpul konseptual terbingkai utuh di antara kartu legenda atas dan subtitle bawah.

---

## 3. Checklist Quality Gate

- [x] Konsistensi Saku 100% sesuai `Saku.md` (wajah, rambut, warna kulit `#D9A77F`, kacamata matte `#252525`, jas lab `#F4F4F2`, `flipX={false}`).
- [x] Animasi menguap bertahap (rahang, pipi, mata menyipit, gerak kepala) natural dan tidak aneh.
- [x] 6 foto manusia asli berlisensi valid (`CC BY 2.0` / `CC BY-SA 4.0`, Wikimedia Commons) dengan atribusi tercatat di `asset-register.md` dan `captionandtag.md`.
- [x] Akurasi ilmiah terjaga: tidak mengklaim *mirror neurons* atau empati sebagai penyebab tunggal; tidak menyamakan tidak ikut menguap dengan kurang empati; visualisasi otak ditandai jelas sebagai `Visualisasi konseptual`.
- [x] Subtitle aman di *lower-middle* (`bottom: 420px`, margin `84px`, maks 2 baris, kontras tinggi, tidak menutupi wajah).
- [ ] Integrasi `narration.mp3` + mixing `-16 LUFS` + render final (menunggu upload audio manual ElevenLabs V4).
