---
title: "SakuSains Video 005: Kenapa Kita Ikut Menguap Saat Melihat Orang Menguap?"
date: 2026-12-03
tags:
  - sakusains
  - video-005
  - readme
status: preview-ready-awaiting-audio
---

# SakuSains Video 005: Kenapa Kita Ikut Menguap Saat Melihat Orang Menguap?

Produksi dokumenter sains pendek vertikal (**9:16**, `1080 x 1920`, `30 FPS`, **`52.0 detik`**) dalam Bahasa Indonesia bertema **Rantai Menguap** dengan perpaduan **Foto Manusia Asli (Wikimedia Commons berlisensi CC BY / CC BY-SA)**, **Animasi 3D (`@remotion/three` + `Three.js`)**, serta **Animasi 2D (`Remotion` + karakter resmi `Saku.md`)**.

> [!warning] Status Audio Narasi
> Naskah final siap tempel untuk **ElevenLabs V4** telah diunggah ke `videos/video-005/voice.txt`. Video saat ini berada pada tahap **Preview Visual (tanpa `narration.mp3`)**. Setelah `narration.mp3` diunggah oleh pemilik proyek ke `public/audio/narration.mp3`, tahap sinkronisasi audio, mixing (`-16 LUFS`, `<= -1 dBTP`), dan render final akan diselesaikan.

---

## Struktur Direktori

- `research.md`: Riset ilmiah mendalam atas 10 pertanyaan riset *contagious yawning* (Frontiers in Psychiatry 2026, PeerJ YawnStim 2026, Massen & Gallup 2017, De Weck et al. 2022, Poole & Henderson 2023).
- `script.md`: Naskah final 117 kata terpetakan ke 6 adegan (`52.0 detik`).
- `voice.txt`: Naskah tunggal bersih siap tempel manual ke **ElevenLabs V4 Web UI**.
- `voice-direction.md`: Arahan karakter suara, parameter ElevenLabs V4, dan desain mixing audio.
- `storyboard.md` & `shots.json`: Rencana 6 shot sinematik dan lintasan kamera.
- `asset-register.md`: Daftar lengkap asal, kreator, URL asli, dan lisensi seluruh foto manusia asli (`public/media/`) serta aset 2D/3D.
- `visual-direction.md`: Palet warna, *Liveliness Dials*, dan alasan satu baris tiap keputusan desain (`anti-slop`).
- `captionandtag.md`: Caption dan hashtag publikasi multi-platform beserta atribusi CC BY.
- `memory.md` & `memory/`: Dokumentasi *Obsidian Flavored Markdown*, *Obsidian Bases* (`deliverables.base`), *JSON Canvas* (`production-map.canvas`), dan audit skill (`skill-audit.md`).
- `src/`: Kode modular Remotion + Three.js deterministik.

---

## Perintah Penting

```bash
npm run typecheck
npm run render:preview
npm run qa:preview
```
