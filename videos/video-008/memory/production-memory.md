---
title: "Production Memory Video 008"
date: 2026-12-07
tags:
  - sakusains
  - video-008
  - memory
  - production
aliases:
  - Production Memory 008
status: final-published
---

# Production Memory: Video 008 (Kenapa Kita Bersin?)

## 0. Status Final, Audio Mastering & CDN (SELESAI)
- **Narasi ElevenLabs V4:** `49.476s` disimpan asli di `assets/audio/source/narration-original.mp3` & diringkas ke `public/audio/narration.mp3` + `narration-segments.json`, diverifikasi dengar langsung.
- **Final Mix:** `public/audio/final-mix.mp3` (`-16.0 LUFS`, `LRA 4.1 LU`, `Peak -1.3 dBFS`, `48 kHz Stereo`) dengan 7 lapisan Freesound (`CC0` & `CC BY`) pada level terdengar jelas (`ALUR.md`).
- **Final Render & QA:** `output/kenapa-kita-bersin-008.mp4` (`19.2 MB`, `1080×1920`, `30 FPS`, `1530 frames`, `51.000s`, `H.264 High L4.0`, `CRF 16`, `yuv420p`, `BT.709`, `AAC LC 48 kHz Stereo`), lolos `short_qa.py` (`0` black, `0` white, `0` frozen `>= 12f`), dan terunggah ke Owens CDN: **https://cdn.owens.my.id/KknGh7UV.mp4**.

## 1. Keputusan Ilmiah & Kreatif Kunci
- **Akurasi Ilmiah Primer:** Merujuk *Cell* (Li et al., 2021) untuk jalur sensorik saraf trigeminal (CN V) -> medula batang otak, serta MIT Bourouiba Lab untuk biomekanika 3 fase bersin (inspirasi -> penutupan glotis & kompresi diafragma -> ekspulsi awan gas turbulen). Menolak mitos "bola mata copot" dan menegaskan tidak semua bersin adalah alergi.
- **Kepatuhan Penuh `ALUR.md`:** `voice.txt` (`121 kata`, 3 tag V4 selektif, nol em-dash) ditutup pertanyaan alami (*photic sneeze reflex*) + kalimat penutup wajib terucap `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`, dan langsung di-push ke GitHub (`main@3ec6be3`, `RAW_HTTP=200`).
- **Hybrid Real Media × 2D × 3D:** 2 real video + 2 real foto Pixabay (nol footage AI), 7 lapisan audio berlisensi Freesound (`CC0` & `CC BY`, termasuk suara bersin manusia nyata `167641` & tarikan napas dalam `252225`), 3 modul anatomi 3D deterministik (`NasalMucosa3D`, `TrigeminalReflex3D`, `SneezeMechanics3D`), dan Saku 2D (`100% Saku.md`, tanpa `flipX`).
- **Optimasi VPS & Render:** `<ThreeCanvas>` `540×960` MSAA ter-upscale 2× dengan `visible` toggling + modulo positif `(((x % 1) + 1) % 1)` + verifikasi `0` proses `chrome-headless-shell` tertinggal di akhir.

## 2. Langkah Final Setelah `narration.mp3` Diunggah Pemilik Proyek
1. Simpan file ElevenLabs V4 ke `videos/video-008/public/audio/narration.mp3`.
2. Jalankan `ffprobe`, `silencedetect`, dan audit dengar langsung.
3. Kalibrasi `shots.json` & `SUBTITLES` ke jeda bicara aktual, master `final-mix.mp3` (`-16.0 LUFS`, `Peak <= -1.0 dBTP`, SFX `-8` s.d. `-11 dB`).
4. Render final `output/kenapa-kita-bersin-008.mp4`, jalankan `short_qa.py` + `ffprobe`, unggah Owens CDN, dan optimalkan CPU VPS.
