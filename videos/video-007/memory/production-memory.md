---
title: "Production Memory Video 007"
date: 2026-12-06
tags:
  - sakusains
  - video-007
  - memory
  - production
aliases:
  - Production Memory 007
status: final-published
---

# Production Memory: Video 007 (Kenapa Makanan Terasa Hambar Saat Hidung Tersumbat?)

## 0. Status Final, Audio Mastering & CDN (SELESAI)
- **Narasi ElevenLabs V4:** `ElevenLabs_2026-12-06T13_27_57_Afri - Young Social Media Creator_pvc_s50_sim75_v4.mp3` (`51.148s`) diringkas ke `public/audio/narration.mp3` dan diverifikasi dengar langsung (nol tag `[...]` terbaca, tagline penutup wajib terucap jernih).
- **Final Mix:** `public/audio/final-mix.mp3` (`-16.1 LUFS`, `LRA 3.4 LU`, `Peak -1.4 dBFS`, `48 kHz Stereo`) dengan 7 lapisan Freesound (`CC0` & `CC BY`) pada level terdengar jelas sesuai `ALUR.md`.
- **Final Render & QA:** `output/kenapa-makanan-hambar-007.mp4` (`20.8 MB`, `1080×1920`, `30 FPS`, `1560 frames`, `52.000s`, `H.264 High L4.0`, `CRF 16`, `yuv420p`, `BT.709`, `AAC LC 48 kHz Stereo`), lolos `short_qa.py` (`0` black, `0` white, `0` frozen `>= 12f`), dan terunggah ke Owens CDN: **https://cdn.owens.my.id/b194a56q.mp4**.

## 1. Keputusan Kreatif & Teknis Kunci
- **Kepatuhan Penuh `ALUR.md`:** Memperbaiki dua temuan audit Video 005–006 dengan (a) memasukkan kalimat penutup wajib terucap `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!` di akhir `voice.txt`, dan (b) menaikkan level SFX aksi/foley Freesound ke `-6` s.d. `-10 dB` sebelum `loudnorm` agar benar-benar terdengar jelas di speaker ponsel.
- **Hybrid Real Media × 2D × 3D:** Menggunakan 2 real video + 2 real foto vertikal berlisensi Pixabay (nol footage AI), 7 aset audio berlisensi Freesound API v2 (`CC0` & `CC BY`), 4 modul anatomi 3D deterministik (`Tongue3D`, `Retronasal3D`, `FlavorBrain3D`, `CongestionCompare3D`), kamera dinamis (`cameraRig.ts`), dan Saku 2D (`100% Saku.md`, tanpa `flipX`).
- **Optimasi `swangle` Headless Linux:** Memakai `visible` toggling untuk mencegah rekompilasi shader Three.js, membungkus modulo positif `(((x % 1) + 1) % 1)` untuk mencegah `CatmullRomCurve3.getPointAt()` negatif saat adegan belum aktif, dan merender `<ThreeCanvas>` pada `540×960` MSAA ter-upscale 2× sementara real footage, Saku 2D, HUD, dan subtitle tetap native `1080×1920`.

## 2. Temuan Inspeksi Visual Still (Iterasi 1 -> Iterasi 2)
1. **Hook S1a (`still_45`):** Memprioritaskan foto vertikal ramen nyata full-bleed dengan overlay uap nyata (`mixBlendMode: "screen"`) + PiP video memasak sehingga pembukaan langsung menggugah selera.
2. **Posisi Saku & Latar Studio (`still_280`, `still_1510`):** Menaikkan Saku ke `y = 865 / 875` agar sepatu berdiri lega di atas kotak subtitle, serta menghapus 2 bola dekoratif 3D (kepatuhan `anti-slop` R-01).
3. **Orientasi Epitel Olfaktori (`still_720`):** Memutar kapsul epitel olfaktori horizontal (`Math.PI / 2 - 0.18`) menempel di atap rongga hidung sesuai anatomi sagital.
4. **Framing Lidah & Komparasi 9:16 (`still_450`, `still_1290`):** Menarik kamera S3 ke `z = 6.25 -> 5.15` dan kamera S6 ke `z = 8.65 -> 8.05` (`scale = 0.86`, `x = ±0.92`) agar kedua panel Normal vs Tersumbat masuk 100% penuh di layar vertikal `9:16`.

## 3. Langkah Final Setelah `narration.mp3` Diunggah Pemilik Proyek
1. Ambil `narration.mp3` hasil generasi manual ElevenLabs V4 dari `videos/video-007/voice.txt`.
2. Audit dengar langsung & `silencedetect`, kalibrasi `shots.json` & `SUBTITLES` ke jeda bicara aktual.
3. Master `public/audio/final-mix.mp3` (`-16.0 LUFS` ±0.5 LU, Peak `<= -1.0 dBTP`, SFX `-8` s.d. `-12 dB` relatif terhadap narasi).
4. Render final `output/kenapa-makanan-hambar-007.mp4`, jalankan `short_qa.py` + `ffprobe`, dan unggah ke Owens CDN.
