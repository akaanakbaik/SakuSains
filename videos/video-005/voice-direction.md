---
title: "Voice Direction & Audio Guide Video 005 (ElevenLabs V4)"
date: 2026-12-03
tags:
  - sakusains
  - video-005
  - audio
  - elevenlabs-v4
aliases:
  - Voice Direction Video 005
status: ready-for-manual-generation
---

# Voice Direction & Panduan Audio: Video 005

> [!important] Workflow Manual ElevenLabs V4
> Jangan gunakan API ElevenLabs. Salin isi bersih file `videos/video-005/voice.txt` langsung ke **ElevenLabs Web UI (Model: Eleven v4)**, unduh hasil MP3, lalu unggah ke `videos/video-005/public/audio/narration.mp3`.

---

## 1. Profil Suara Narator

- **Karakter:** Narator laki-laki Indonesia muda (konsisten dengan Video 001-004, misal suara *Afri - Young Social Media Creator* atau suara narator laki-laki Indonesia natural yang hangat).
- **Nuansa:** Hangat, penasaran, cerdas tapi ramah, energik tanpa berteriak, tidak terdengar seperti iklan, cocok untuk dokumenter sains pendek.
- **Model ElevenLabs:** `Eleven v4` (mendukung *inline audio tags* `[...]` secara native; jangan gunakan `Multilingual v2` atau `Flash v2.5` karena model lama akan membacakan teks di dalam kurung siku).
- **Pengaturan Disarankan:**
  - **Stability:** `45% - 52%` (cukup ekspresif agar audio tags bekerja alami, namun tetap stabil).
  - **Similarity:** `75% - 85%`.
  - **Style Exaggeration:** `0% - 10%` (hindari berlebihan agar suara tetap natural).
  - **Speaker Boost:** Aktif.

---

## 2. Arahan Pembawaan per Bagian

1. **Hook (`[curious]`):** Nadanya penasaran dan mengajak penonton mengamati kebiasaan sehari-hari. Beri jeda halus di elipsis `...` setelah kata *"menguap..."*.
2. **Adegan Saku (`[lighthearted]`):** Lebih ringan, akrab, dan sedikit humor melihat Saku yang berusaha menahan tapi akhirnya tetap ikut menguap.
3. **Penjelasan Sains (tanpa tag, netral-hangat):** Jelas, tenang, meyakinkan. Tekankan frasa *"menguap menular"* dan *"melihat gerakan wajah"*.
4. **Bagian Misteri Otak (`[thoughtful]`):** Sedikit lebih pelan, serius tapi tetap mudah dicerna, menekankan kerendahan hati sains (*"ilmuwan masih meneliti"*).
5. **Pelurusan Mitos Empati (hangat, meyakinkan):** Tegas tapi ramah saat menyampaikan *"tidak ikut menguap bukan berarti kamu kurang empati"*.
6. **Penutup (`[playful]`):** Ringan, jenaka, menggoda penonton dengan jeda natural di *"sekarang..."* untuk memicu komentar.

---

## 3. Pemeriksaan Pelafalan & Kebersihan Naskah

- **Jumlah kata terucap:** `117 kata` (estimasi durasi bicara `50 - 53 detik` pada kecepatan alami Bahasa Indonesia `~2.25 - 2.35 kata/detik`).
- **Audio Tags V4 yang dipakai:** `[curious]`, `[lighthearted]`, `[thoughtful]`, `[playful]` (4 tag selektif, terverifikasi untuk Eleven v4).
- **SSML `<break>`:** Tidak digunakan sama sekali (jeda diatur melalui koma, titik, dan elipsis `...`).
- **Em dash (`—`):** Nol (kepatuhan `anti-slop` R-02).
- **Pelafalan:** Seluruh kata menggunakan Bahasa Indonesia alami tanpa istilah Inggris rumit yang berisiko salah ucap.

---

## 4. Arahan Sound Design & Mixing Final (Setelah `narration.mp3` Diunggah)

- **Target Loudness:** `-16.0 LUFS` integrated stereo, True Peak maksimum `-1.0 dBTP`, `AAC LC 48 kHz Stereo`.
- **Rantai Pemrosesan Vokal:** `highpass=80`, EQ lembut (angkat kehadiran `3-4 kHz` +1.5 dB, redam lumpur `250 Hz` -1.5 dB), de-esser halus, kompresi ringan (rasio `2.5:1`), lalu `loudnorm`.
- **Dinamika Musik & Ambien:**
  - `0-8s` (Hook Nyata): Ambien ruangan ringan + ketukan marimba/pluck penasaran pelan di `-24 dB`.
  - `8-16s` (Saku di Ruang Belajar): Tambahan SFX tarikan napas/menguap komedik halus (disinkronkan 2 frame sebelum rahang terbuka).
  - `16-24s` (Nama Fenomena): Transisi whoosh bersih + sentuhan perkusi ritmis ringan.
  - `24-43s` (Visualisasi Otak 3D): Pad atmosferik sains hangat yang lembut + pulsa sinyal halus saat 3 simpul kognisi sosial menyala.
  - `43-52s` (Penutup): Kembali hangat, bersih, diakhiri aksen chime ringan di pertanyaan penutup.
