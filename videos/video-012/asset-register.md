---
title: "Asset Register & Licensing Plan (Gerbang 1): Video 012"
date: 2026-12-28
tags:
  - sakusains
  - video-012
  - assets
  - licensing
status: gerbang-1-planned
---

# Register Aset & Rencana Lisensi: Video 012

> **Status Gerbang 1:** **0 aset eksternal diunduh** pada tahap ini (sesuai aturan dua gerbang). File ini mencatat target aset nyata/audio untuk Gerbang 2, aset orisinal internal yang akan dibuat di Gerbang 2, serta aturan lisensi ketat.

---

## 1. Aturan Lisensi Ketat
- Hanya izinkan: **Pixabay Content License**, **CC0 1.0**, **CC BY 3.0**, atau **CC BY 4.0** (dengan atribusi penuh di `asset-register.md` dan `captionandtag.md`).
- **Dilarang keras:** `CC BY-NC`, `All Rights Reserved`, footage/gambar ber-watermark, branding wajib pihak ketiga (mis. `kisalora-animation`), atau pengambilan aset tanpa izin.
- Setiap aset diverifikasi satu per satu; lisensi repo tidak disamakan dengan lisensi aset di dalamnya.

---

## 2. Target Footage Nyata (Untuk Diakuisisi & Diverifikasi di Gerbang 2)

| Kebutuhan Shot | Deskripsi Aset Nyata | Sumber Prioritas | Target Lisensi | URL Sumber | Pembuat | Path Lokal Rencana | Status |
|---|---|---|---|---|---|---|---|
| **S1 (Hook)** | Close-up macro biji jagung popcorn kering di dalam panci panas | Pixabay Videos / Wikimedia Commons | Pixabay / CC0 / CC BY | TBD (Gerbang 2) | TBD | `assets/media/source/s1_kernels_pan.mp4` | Planned |
| **S5B / S6 (Payoff)** | Slow-motion popcorn meletup atau jatuh ke dalam mangkuk | Pixabay Videos / Wikimedia Commons | Pixabay / CC0 / CC BY | TBD (Gerbang 2) | TBD | `assets/media/source/s5_popcorn_slowmo.mp4` | Planned |
| **S7 (Transisi)** | Close-up tekstur popcorn putih hangat di mangkuk | Pixabay Videos / Photos | Pixabay / CC0 / CC BY | TBD (Gerbang 2) | TBD | `assets/media/source/s7_popcorn_bowl.mp4` | Planned |

---

## 3. Target Audio (Untuk Diakuisisi & Diverifikasi di Gerbang 2)

| Cue ID | Deskripsi Audio | Sumber Prioritas | Target Lisensi | Path Lokal Rencana | Status |
|---|---|---|---|---|---|
| **V01** | Narasi Bahasa Indonesia ElevenLabs V4 (`voice.txt`) | Manual Web UI pemilik proyek | Hak pakai komersial akun pemilik | `assets/audio/source/narration-original.mp3` | **Awaiting User TTS** |
| **A01–A12** | Foley biji jatuh, sizzle panci, whoosh, ambien mikro, steam hiss, shell crack, single popcorn pop, foam puff, popcorn bowl | Freesound API (HQ Preview MP3) | CC0 1.0 / CC BY 3.0 / CC BY 4.0 | `assets/audio/source/*.mp3` | Planned |
| **A13** | Musik dokumenter sains hangat tanpa vokal | Freesound API | CC0 1.0 / CC BY 4.0 | `assets/audio/source/music_*.mp3` | Planned |

---

## 4. Aset Orisinal Internal SakuSains (Dibuat di Gerbang 2)
- `src/components/SakuCharacter.tsx`: Maskot resmi Saku (100% `Saku.md`, lengan 2 segmen, tanpa `flipX`).
- `src/three/KernelGeometry.ts` & `proceduralTextures.ts`: Geometri kernel organik asimetris, lapisan cutaway, serta tekstur kulit/pati/busa/besi cor deterministik.
- `public/lottie/steam-pop.json` & `pressure-ring.json`: Aksen vektor Lottie v5 orisinal (tanpa aset pihak ketiga).

## 5. Referensi Eksternal Terverifikasi (Gerbang 1)
- Referensi posisi subtitle: `https://cdn.owens.my.id/xmhE0imh.jpg` (diverifikasi live `HTTP/2 200`, `486,327 bytes`, tidak dibundel ke dalam video).
