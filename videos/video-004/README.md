---
title: "SakuSains Video 004: Kenapa Kita Bisa Bermimpi Saat Tidur?"
date: 2026-12-02
tags:
  - sakusains
  - video-004
  - readme
status: preview-ready
---

# SakuSains Video 004: Kenapa Kita Bisa Bermimpi Saat Tidur?

Produksi dokumenter sains pendek vertikal (**9:16**, `1080 x 1920`, `30 FPS`) dalam Bahasa Indonesia yang menjelaskan mekanisme neurobiologi tidur dan mimpi melalui perpaduan sinematik **3D (`@remotion/three` + `Three.js`)** dan **2D (`Remotion` + karakter resmi `Saku.md`)**.

> [!warning] Status Audio Narasi Saat Ini
> File `narration.mp3` (rekaman manual dari Web UI ElevenLabs V4) **belum diunggah**. Output saat ini adalah **Preview Visual Sinematik (`output/preview-video-004.mp4`)** berdurasi `51.0 detik` (`1530 frames`) lengkap dengan *preview soundbed* deterministik `48 kHz stereo`. Setelah `narration.mp3` diunggah ke folder ini, tahap sinkronisasi kata-per-kata, mixing `-16 LUFS`, dan render final `output/kenapa-bermimpi-004.mp4` siap dijalankan langsung.

---

## Struktur Direktori

- `research.md`: Riset ilmiah mendalam atas 10 pertanyaan kunci neuroscience tidur & mimpi beserta sumber jurnal peer-reviewed.
- `script.md`: Naskah lengkap, kalibrasi kecepatan bicara, dan pemetaan sains per adegan.
- `voiceover.txt`: Naskah tunggal siap tempel ke **ElevenLabs V4 Web UI** (dilengkapi 5 audio tags kontekstual, tanpa SSML `<break>`).
- `storyboard.md`: Pembagian 7 adegan (`shots.json`), gerak kamera 3D, objek visual, dan timing subtitle.
- `visual-direction.md`: Panduan palet warna *Nocturne Neuroscience*, *Liveliness Dials*, dan alasan satu baris tiap keputusan desain (`anti-slop` R-31/R-37).
- `audio-guide.md`: Panduan parameter ElevenLabs V4, daftar cue SFX, dan perintah mastering FFmpeg (`-16 LUFS`, `<= -1.0 dBTP`).
- `captionandtag.md`: Caption dan hashtag publikasi untuk TikTok, Instagram Reels, YouTube Shorts, Facebook Reels, X, dan Threads.
- `memory.md` & `memory/`: Dokumentasi *Obsidian Flavored Markdown*, *JSON Canvas* (`production-map.canvas`), *Obsidian Base* (`deliverables.base`), dan audit 17 repositori skill (`skill-audit.md`).
- `src/`: Kode sumber TypeScript modular Remotion + Three.js deterministik.
- `output/preview-video-004.mp4` & `output/thumbnail.png`: Hasil render preview visual dan sampul adegan.

---

## Perintah Penting

```bash
npm run typecheck
npm run render:preview
npm run qa:preview
```
