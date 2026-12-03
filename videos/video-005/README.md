---
title: "SakuSains Video 005: Kenapa Kita Ikut Menguap Saat Melihat Orang Menguap?"
date: 2026-12-03
tags:
  - sakusains
  - video-005
  - readme
status: final-published
---

# SakuSains Video 005: Kenapa Kita Ikut Menguap Saat Melihat Orang Menguap?

Produksi dokumenter sains pendek vertikal (**9:16**, `1080 x 1920`, `30 FPS`, **`54.0 detik`**) dalam Bahasa Indonesia bertema **Rantai Menguap** dengan perpaduan **Foto Manusia Asli (Wikimedia Commons berlisensi CC BY / CC BY-SA)**, **Animasi 3D (`@remotion/three` + `Three.js`)**, serta **Animasi 2D (`Remotion` + karakter resmi `Saku.md`)**.

> [!success] Status Final & CDN
> **SELESAI & LOLOS QA PENUH.** Narasi ElevenLabs V4 (`public/audio/narration.mp3`) telah dioptimalkan dan di-mix dengan soundbed dokumenter + SFX transisi (`public/audio/final-mix.mp3`: `-16.4 LUFS`, `LRA 1.6 LU`, `Peak -1.7 dBFS`, `48 kHz stereo`), disinkronkan presisi ke 6 adegan & 15 cue subtitle (`1620 frames`), dirender final ke `output/kenapa-ikut-menguap-005.mp4` (`34.4 MB`, `H.264 High L4.0`, `CRF 16`, `yuv420p`, `BT.709`, `AAC LC 48 kHz`), lolos `short_qa.py` (`0` black, `0` white, `0` frozen >= 12f), dan diunggah ke Owens CDN: **https://cdn.owens.my.id/NYgQ1q3D.mp4**.

---

## Struktur Direktori

- `research.md`: Riset ilmiah mendalam atas 10 pertanyaan riset *contagious yawning* (Frontiers in Psychiatry 2026, PeerJ YawnStim 2026, Massen & Gallup 2017, De Weck et al. 2022, Poole & Henderson 2023).
- `script.md`: Naskah final 117 kata terpetakan ke 6 adegan (`54.0 detik`).
- `voice.txt`: Naskah tunggal bersih untuk **ElevenLabs V4 Web UI**.
- `voice-direction.md`: Arahan karakter suara, parameter ElevenLabs V4, dan desain mixing audio.
- `public/audio/narration.mp3` & `public/audio/final-mix.mp3`: Narasi asli ElevenLabs V4 (renamed ringkas) dan master mix `-16.4 LUFS`.
- `storyboard.md` & `shots.json`: Rencana 6 shot sinematik dan lintasan kamera.
- `asset-register.md`: Daftar lengkap asal, kreator, URL asli, dan lisensi seluruh foto manusia asli (`public/media/`) serta aset 2D/3D.
- `visual-direction.md`: Palet warna, *Liveliness Dials*, dan alasan satu baris tiap keputusan desain (`anti-slop`).
- `captionandtag.md`: Caption dan hashtag publikasi multi-platform (seluruh hashtag huruf kecil) beserta atribusi CC BY.
- `qa-report.md`: Laporan hasil verifikasi teknis, visual, audio, dan `short_qa.py`.
- `memory.md` & `memory/`: Dokumentasi *Obsidian Flavored Markdown*, *Obsidian Bases* (`deliverables.base`), *JSON Canvas* (`production-map.canvas`), dan audit skill (`skill-audit.md`).
- `output/kenapa-ikut-menguap-005.mp4` & `output/thumbnail.png`: Video final ter-mix dan sampul adegan.

---

## Perintah Penting

```bash
npm run typecheck
npm run render:final
npm run qa:final
```
