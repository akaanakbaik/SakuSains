---
title: "Production Memory Video 006"
date: 2026-12-04
tags:
  - sakusains
  - video-006
  - memory
  - production
aliases:
  - Production Memory 006
status: final-published
---

# Production Memory: Video 006 (Respons Kecil yang Tersembunyi di Kulit)

## 0. Status Final, Audio Mastering & CDN (SELESAI)
- **Narasi ElevenLabs V4:** `ElevenLabs_2026-12-04T13_19_20_Afri - Young Social Media Creator_pvc_s50_sim75_v4.mp3` (`53.394s`) disingkat ke `public/audio/narration.mp3` dan diverifikasi dengar langsung (nol tag `[...]` terbaca, pelafalan *arrector pili* jernih).
- **Final Mix:** `public/audio/final-mix.mp3` (`-16.4 LUFS`, `LRA 3.2 LU`, `Peak -1.7 dBFS`, `48 kHz Stereo`) dengan *sidechain ducking* di atas 4 aset Freesound (`CC0` & `CC BY 4.0`).
- **Final Render & QA:** `output/kenapa-bisa-merinding-006.mp4` (`32.5 MB`, `1080×1920`, `30 FPS`, `1620 frames`, `54.058s`, `H.264 High L4.0`, `CRF 16`, `yuv420p`, `BT.709`, `AAC LC 48 kHz`, `-16.5 LUFS`, `Peak -1.6 dBFS`), lolos `short_qa.py` (`0` black, `0` white, `0` frozen `>= 12f`), dan terunggah ke Owens CDN: **https://cdn.owens.my.id/2GZ7THuY.mp4**.

## 1. Keputusan Kreatif & Teknis
- **Perjalanan Kamera Satu Benang Merah:** Dimulai dari makro kulit merinding nyata -> footage vertikal wanita mendengarkan musik -> match-cut kembali ke rambut lengan berdiri -> Saku di studio 3D -> *dolly-in* masuk ke potongan anatomi kulit 3D berlapis -> *hero shot* kontraksi *arrector pili* (*Before -> After*) -> footage rubah arktik + perbandingan 3D bulu mamalia vs manusia -> penutup hangat bersama Saku.
- **Kepatuhan `EFFECTSOUND.md`:** Menggunakan Freesound API v2 (3 aset `CC0`, 1 aset `CC BY 4.0`) untuk angin dingin, *musical swell* hangat, transisi *whoosh* lembut, dan *fur rustle* foley, menghemat penuh kredit ElevenLabs khusus untuk narasi V4.

## 2. Temuan Inspeksi Visual Still (Iterasi 1 -> Iterasi 2)
1. **Z-Fighting Epidermis vs Dermis (`f_780`):** Posisi puncak `dermisFrontGeo` sebelumnya sama dengan `epidermisGeo` (`y = 0.72`). Diperbaiki dengan menurunkan puncak dermis ke `y = 0.64` sehingga batas epidermis-dermis bersih tanpa artefak z-fighting.
2. **Framing 3D & Perbandingan Bulu (`f_780`, `f_1110`, `f_1395`):** Kamera ditarik sedikit menjauh (`z = 5.05–5.85` untuk penampang kulit dan `z = 7.25` untuk pembanding bulu) dan kedua blok bulu didekatkan (`x = ±1.08`) agar seluruh struktur tampil utuh dengan margin aman kiri-kanan.
3. **Keterbacaan Subtitle & Posisi Saku (`f_240`, `f_470`, `f_1515`):** Ukuran font subtitle disetel ke `36px` (`maxWidth: 912`) dan pemenggalan frasa diringkas agar seluruh 13 cue tetap ketat `<= 2 baris`; Saku dinaikkan ke `y = 965` agar kakinya tidak tertutup rel subtitle.

## 3. Pelajaran untuk Video 007
- Selalu beri jarak `>= 0.06` unit antara lapisan jaringan anatomi 3D yang bertumpuk (`epidermis` vs `dermis`) untuk mencegah z-fighting di renderer headless `swangle`.
- Untuk perbandingan 3D berdampingan pada rasio vertikal `9:16`, jaga jarak kamera `z >= 7.0` atau lebar total subjek `<= 3.8` unit agar kedua sisi selalu masuk bingkai penuh.
- Lanjutkan standar `voice.txt` push-first ke GitHub sebelum preview render agar pemilik proyek dapat menghasilkan narasi ElevenLabs V4 secara paralel.
