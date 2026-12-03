---
title: "Production Memory Video 005"
date: 2026-12-03
tags:
  - sakusains
  - video-005
  - memory
  - production
aliases:
  - Production Memory 005
status: final-published
---

# Production Memory: Video 005 (Rantai Menguap)

## 1. Keputusan Kreatif & Ilmiah
- Menerapkan konsep **Rantai Menguap** dalam 6 adegan sinambung: foto manusia nyata -> Saku & Raka di ruang belajar 3D -> kolase editorial **MENGUAP MENULAR** -> pengamatan profil wajah ke otak -> 3 simpul kognisi sosial konseptual 3D -> pelurusan mitos empati & penutup interaktif bersama Saku.
- Menghindari seluruh klaim menyesatkan: *mirror neurons* tidak disebut penyebab tunggal, empati tidak dijadikan penyebab pasti, dan visualisasi otak diberi keterangan eksplisit `Visualisasi konseptual`.

## 2. Integrasi Audio Final, Sinkronisasi & CDN (SELESAI)
- **Rename & Audit Audio:** `ElevenLabs_2026-12-03T09_35_10_Afri - Young Social Media Creator_pvc_s51_sim86_v4 (1).mp3` (`58.12s`) dipindahkan & disingkat menjadi `public/audio/narration.mp3`. Verifikasi dengar langsung memastikan tidak ada tag `[...]` yang terbaca dan intonasi sangat natural.
- **Mastering:** `public/audio/final-mix.mp3` menggunakan `atempo=1.08` (`54.0s`), `highpass=80`, EQ vokal, kompresi ringan, soundbed dokumenter hangat + transisi SFX *sidechain-ducked*, dan `loudnorm` -> `-16.4 LUFS`, `LRA 1.6 LU`, `Peak -1.7 dBFS`, `48 kHz stereo`.
- **Sinkronisasi & Render Final:** 6 shot (`shots.json`), 15 cue subtitle, gestur menguap Raka & Saku, serta animasi 3 simpul otak 3D disinkronkan ke `1620 frames` (`54.058s`), dirender ke `output/kenapa-ikut-menguap-005.mp4` (`34.4 MB`, `H.264 High L4.0`, `CRF 16`, `yuv420p`, `BT.709`, `AAC LC 48 kHz`), lolos `short_qa.py` (`0` black, `0` white, `0` frozen >= 12f), dan diunggah ke Owens CDN: **https://cdn.owens.my.id/NYgQ1q3D.mp4**.

## 3. Pelajaran Penting untuk Video 006
1. **Inspeksi Still Sebelum Full Render:** 8 still awal langsung menangkap 4 cacat visual (z-offset kaca jendela 3D, penempatan meja vs kaki karakter, posisi cincin fokus, dan radius orbit otak 3D) sebelum render 1620 frame.
2. **Normalisasi `yuv420p` + `BT.709`:** Selalu jalankan pass FFmpeg ringan (`format=yuv420p -colorspace bt709`) agar metadata warna dan pixel format 100% sesuai kontrak platform.
3. **Standar Hashtag & Nama File Audio:** Gunakan huruf kecil semua pada seluruh hashtag di `captionandtag.md`, dan selalu singkatkan nama file narasi ElevenLabs ke `public/audio/narration.mp3`.
4. **Upload Owens CDN:** Endpoint `https://cdn.owens.my.id/api.php?action=upload` memakai field multipart `files[]=@<path>` dengan cookie sesi `/root/.owscdn-cookies`.
