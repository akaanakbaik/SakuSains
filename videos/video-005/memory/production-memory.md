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
status: preview-ready-awaiting-audio
---

# Production Memory: Video 005 (Rantai Menguap)

## 1. Keputusan Kreatif & Ilmiah
- Menerapkan konsep **Rantai Menguap** dalam 6 adegan sinambung: foto manusia nyata -> Saku & Raka di ruang belajar 3D -> kolase editorial **MENGUAP MENULAR** -> pengamatan profil wajah ke otak -> 3 simpul kognisi sosial konseptual 3D -> pelurusan mitos empati & penutup interaktif bersama Saku.
- Menghindari seluruh klaim menyesatkan: *mirror neurons* tidak disebut penyebab tunggal, empati tidak dijadikan penyebab pasti, dan visualisasi otak diberi keterangan eksplisit `Visualisasi konseptual`.

## 2. Pengadaan Media Nyata & Etika
- 6 foto manusia dewasa beresolusi tinggi diambil dari Wikimedia Commons (`Category:Yawning people`) dengan lisensi `CC BY 2.0` dan `CC BY-SA 4.0`, diinspeksi visual satu per satu (2 kandidat kurang layak/vintage dibuang), dan dicatat lengkap di [[asset-register]].
- Unduhan otomatis Pexels tidak dipaksakan karena proteksi anti-bot Cloudflare; URL Pexels resmi tetap dicatat di [[asset-register]] sebagai opsi manual.

## 3. Pelajaran Penting untuk Video 006
1. **Inspeksi Still Sebelum Full Render Sangat Krusial:** 8 still frame awal langsung menangkap 4 cacat visual nyata (z-offset kaca jendela 3D, penempatan meja vs kaki karakter, posisi cincin fokus di foto, dan jarak radius orbit kamera otak 3D) yang dapat diperbaiki dalam 5 menit sebelum merender 1560 frame.
2. **Normalisasi `yuv420p` + `BT.709`:** Output default Remotion JPEG-to-H.264 menghasilkan `yuvj420p / bt470bg`; selalu tambahkan pass FFmpeg ringan (`format=yuv420p -colorspace bt709`) agar kontrak teknis Video 006 100% sesuai spesifikasi platform.
3. **Format `shots.json` untuk `short_qa.py`:** Selalu bungkus daftar shot di dalam objek `{"shots": [...]}` agar `short_qa.py` langsung berjalan mulus.
