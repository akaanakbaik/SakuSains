---
title: "Indeks Memory Utama Video 004"
date: 2026-12-02
tags:
  - sakusains
  - video-004
  - memory
aliases:
  - Memory Video 004
status: final-published
---

# Memory Produksi Video 004: Kenapa Kita Bisa Bermimpi Saat Tidur?

> [!note] Sistem Memory Berbasis Obsidian
> Seluruh catatan memori Video 004 disusun menggunakan format *Obsidian Flavored Markdown* (`obsidian-markdown`), *Obsidian Bases* (`obsidian-bases`), dan *JSON Canvas* (`json-canvas`) agar setiap keputusan sains, desain, kode, audio, dan QA tersambung rapi bagi sesi produksi berikutnya.

---

## Peta Dokumen Memory & Produksi

- **Riset & Verifikasi Fakta:** [[research]] dan [[memory/research-memory\|Research Memory]]
- **Audit & Penerapan 17 Repositori Skill:** [[memory/skill-audit\|Skill Audit Lengkap]]
- **Arah Visual & Alasan Desain (`anti-slop` R-31/R-37):** [[visual-direction\|Visual Direction]]
- **Naskah & Voiceover ElevenLabs V4:** [[script]], `voiceover.txt`, dan [[audio-guide\|Audio Guide]]
- **Storyboard & Kamera 3D:** [[storyboard]]
- **Keputusan Teknis, Iterasi QA & Catatan Video 005:** [[memory/production-memory\|Production Memory]]
- **Peta Visual Alur Produksi:** [[memory/production-map.canvas\|Production Map Canvas]]
- **Tabel Indeks Dokumen:** [[memory/deliverables.base\|Deliverables Base]]

---

## Ringkasan Keputusan Kunci Video 004

1. **Akurasi Ilmiah Tanpa Mitos:** Menjelaskan siklus tidur ~90 menit (`non-REM` dan `REM`), menegaskan bahwa mimpi dapat terjadi di **kedua fase** saat jaringan sensorik belakang otak (*posterior hot zone*, Siclari et al. 2017) menyala, menjelaskan gerak mata cepat & penguncian otot rangka oleh batang otak (*REM atonia*) di fase REM, mengontraskan pusat visual/amigdala/hipokampus yang aktif terhadap korteks prefrontal logika yang melambat, serta membedakan hipotesis pengolahan memori/emosi dari fungsi pasti yang masih diteliti.
2. **Kalibrasi Durasi Ketat (Target 50s, Maks 55s):** Naskah final dikunci pada **123 kata bersih** (~`51.0 detik` / `1530 frames @ 30 FPS`), menghindari pembengkakan durasi >60 detik yang terjadi pada naskah 143 kata di Video 003.
3. **Kualitas 3D Sinematik Penuh 1080x1920:** Empat lingkungan/model 3D prosedural deterministik (`BedroomStage3D`, `BrainAnatomy3D` berindeks `112x84` segmen per hemisfer dengan pewarnaan verteks dinamis, `NeuronNetwork3D` piramidal bermielin, dan `DreamscapeStage3D` surealis) dipadukan dengan karakter 2D resmi **Saku** (`100% Saku.md`) dan subtitle *lower-middle* (`bottom: 420px`) di atas film layar penuh tanpa sabuk kosong bawah.
4. **Status Audio Final, Render & CDN:** **SELESAI & LOLOS QA PENUH.** File ElevenLabs V4 asli (`58.04s`) dioptimalkan (`atempo=1.08`, `highpass=80`, vocal EQ, kompresi ringan, *sidechain ducking* ambien & SFX -> `-15.9 LUFS`, `Peak -1.6 dBFS`, `48 kHz stereo`), disinkronkan presisi ke `1620 frames` (`54.000s`), dirender final ke `output/kenapa-bermimpi-004.mp4` (`28.79 MB`, `H.264 High L4.0`, `CRF 16`, `BT.709`), lolos `short_qa.py` (`0` black, `0` white, `0` frozen >=12f), dan diunggah ke OwsCDN (**https://cdn.owens.my.id/xaq9QFet.mp4**).
