---
title: "SakuSains Video 006: Kenapa Kita Bisa Merinding?"
date: 2026-12-04
tags:
  - sakusains
  - video-006
  - readme
status: final-published
---

# SakuSains Video 006: Kenapa Kita Bisa Merinding?

Produksi dokumenter sains pendek vertikal (**9:16**, `1080 x 1920`, `30 FPS`, **`54.0 detik`**) dalam Bahasa Indonesia bertema **Respons Kecil yang Tersembunyi di Kulit** (*Goosebumps / Piloerection*) dengan perpaduan **Foto & Video Manusia/Hewan Asli (Wikimedia Commons & Pixabay)**, **Audio Berlisensi (Freesound API v2)**, **Animasi 3D (`@remotion/three` + `Three.js`)**, serta **Animasi 2D (`Remotion` + karakter resmi `Saku.md`)**.

> [!success] Status Final & CDN
> **SELESAI & LOLOS QA PENUH.** Narasi ElevenLabs V4 (`public/audio/narration.mp3`, `53.39s`) telah di-master bersama 4 aset berlisensi Freesound (`public/audio/final-mix.mp3`: `-16.4 LUFS`, `LRA 3.2 LU`, `Peak -1.7 dBFS`, `48 kHz stereo`), disinkronkan presisi ke 7 adegan & 13 cue subtitle (`1620 frames`), dirender final ke `output/kenapa-bisa-merinding-006.mp4` (`32.5 MB`, `H.264 High L4.0`, `CRF 16`, `yuv420p`, `BT.709`, `AAC LC 48 kHz`, `-16.5 LUFS`, `Peak -1.6 dBFS`), lolos `short_qa.py` (`0` black, `0` white, `0` frozen `>= 12f`), dan diunggah ke Owens CDN: **https://cdn.owens.my.id/2GZ7THuY.mp4**.

---

## Struktur Direktori

- `documentation-audit.md`: Audit sinkronisasi GitHub (`main@2a4f444`) dan pembacaan seluruh 63 Markdown repository.
- `skill-audit.md`: Matriks kepatuhan seluruh 15 repository skill unik + `elevenlabs/skills` + global `SKILL.md` & `EFFECTSOUND.md`.
- `research.md`: Riset ilmiah mendalam atas 14 pertanyaan (*NCBI Bookshelf NBK470464*, *Int. J. Psychophysiol. 2022*, *PLoS ONE 2024*, *NIH Research Matters*, *Cell 2020*).
- `script.md`, `voice.txt`, `voice-direction.md`: Naskah 7 adegan, teks bersih ElevenLabs V4, dan panduan pelafalan.
- `public/audio/narration.mp3` & `public/audio/final-mix.mp3`: Narasi asli ElevenLabs V4 dan master mix `-16.4 LUFS`.
- `storyboard.md` & `shots.json`: Peta 7 shot sinematik dan lintasan kamera deterministik tersinkronisasi (`1620 frames`).
- `asset-register.md` & `audio-cues.md`: Provenance & lisensi lengkap seluruh aset media nyata (Wikimedia Commons, Pixabay) dan audio (Freesound API v2).
- `visual-direction.md`: Palet 3+1 terkendali, *Liveliness Dials*, dan alasan satu baris (`anti-slop`).
- `captionandtag.md`: Caption dan hashtag huruf kecil multi-platform.
- `qa-report.md`: Laporan verifikasi visual, teknis, audio, dan `short_qa.py`.
- `memory.md` & `memory/`: Catatan *Obsidian Flavored Markdown*, *Obsidian Bases*, dan *JSON Canvas*.
- `output/kenapa-bisa-merinding-006.mp4` & `output/thumbnail.png`: Video final ter-mix dan sampul adegan.

---

## Perintah Penting

```bash
npm run typecheck
npm run render:final
npm run qa:final
```
