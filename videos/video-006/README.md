---
title: "SakuSains Video 006: Kenapa Kita Bisa Merinding?"
date: 2026-12-04
tags:
  - sakusains
  - video-006
  - readme
status: preview-verified-awaiting-narration
---

# SakuSains Video 006: Kenapa Kita Bisa Merinding?

Produksi dokumenter sains pendek vertikal (**9:16**, `1080 x 1920`, `30 FPS`, **`52.0 detik` preview terkalibrasi**) dalam Bahasa Indonesia bertema **Respons Kecil yang Tersembunyi di Kulit** (*Goosebumps / Piloerection*) dengan perpaduan **Foto & Video Manusia/Hewan Asli (Wikimedia Commons & Pixabay)**, **Audio Berlisensi (Freesound API v2)**, **Animasi 3D (`@remotion/three` + `Three.js`)**, serta **Animasi 2D (`Remotion` + karakter resmi `Saku.md`)**.

> [!important] Status Produksi Saat Ini
> **PREVIEW VISUAL & AUDIO BED LOLOS QA — MENUNGGU `narration.mp3` ELEVENLABS V4.**
> Naskah bersih `voice.txt` (122 kata, 3 tag V4 selektif) sudah diunggah ke GitHub. Setelah pemilik proyek membuat `narration.mp3` secara manual via ElevenLabs V4 Web UI dan menempatkannya di `public/audio/narration.mp3`, tahap akhir (integrasi narasi, mastering `-16 LUFS`, sinkronisasi frame, dan render final `output/kenapa-bisa-merinding-006.mp4`) dapat langsung dijalankan.

---

## Struktur Direktori

- `documentation-audit.md`: Audit sinkronisasi GitHub (`main@2a4f444`) dan pembacaan seluruh 63 Markdown repository.
- `skill-audit.md`: Matriks kepatuhan seluruh 15 repository skill unik + `elevenlabs/skills` + global `SKILL.md` & `EFFECTSOUND.md`.
- `research.md`: Riset ilmiah mendalam atas 14 pertanyaan (*NCBI Bookshelf NBK470464*, *Int. J. Psychophysiol. 2022*, *PLoS ONE 2024*, *NIH Research Matters*, *Cell 2020*).
- `script.md`, `voice.txt`, `voice-direction.md`: Naskah 7 adegan, teks siap salin ke ElevenLabs V4, dan panduan pelafalan.
- `storyboard.md` & `shots.json`: Peta 7 shot sinematik dan lintasan kamera deterministik.
- `asset-register.md` & `audio-cues.md`: Provenance & lisensi lengkap seluruh aset media nyata (Wikimedia Commons, Pixabay) dan audio (Freesound API v2).
- `visual-direction.md`: Palet 3+1 terkendali, *Liveliness Dials*, dan alasan satu baris (`anti-slop`).
- `captionandtag.md`: Caption dan hashtag huruf kecil multi-platform.
- `qa-report.md`: Laporan verifikasi visual, teknis, dan `short_qa.py`.
- `memory.md` & `memory/`: Catatan *Obsidian Flavored Markdown*, *Obsidian Bases*, dan *JSON Canvas*.

---

## Perintah Penting

```bash
npm run typecheck
npm run render:preview
npm run qa:preview
npm run render:final
npm run qa:final
```
