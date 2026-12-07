---
title: "Audio Mix Report Video 009"
date: 2026-12-07
tags:
  - sakusains
  - video-009
  - audio-mix
aliases:
  - Audio Mix Report Video 009
status: preview-bed-built-awaiting-narration
---

# Audio Mix Report: SakuSains Video 009

> [!warning] Status Tahap Audio: Menunggu Narasi ElevenLabs V4
> File MP3 narasi ElevenLabs V4 belum tersedia di repository. Sesuai ketentuan produksi (`EFFECTSOUND.md` & Bagian 19), timing audio final tidak dikarang. Laporan ini mencatat hasil perakitan **7 lapisan preview audio bed** (`public/audio/preview-mix.mp3`) yang seluruh asetnya sudah diverifikasi lisensi dan kualitasnya.

## 1. Inventarisasi File Audio Saat Ini
- **Narasi Asli:** *Pending* (`assets/audio/source/narration-original.mp3`)
- **Salinan Kerja & Segmentasi:** *Pending* (`narration-clean.wav`, `narration-segments.json`, `narration-edited.wav`)
- **Preview Bed Terukur:** `public/audio/preview-mix.mp3` (`52.000s`, `48 kHz`, Stereo, `192 kbps`)

## 2. Rantai Mixing Preview Bed (7 Lapisan Freesound)
- **M01 (`379805`, CC0 1.0):** Soundbed dokumenter hangat, dipotong rapi `52.0s`, fade-in `0.8s`, fade-out `2.0s`.
- **A01 (`676621`, CC0 1.0):** Foley goresan kertas di `1.3s`.
- **A02 (`877678`, CC BY 4.0):** 4x transisi *velvet whoosh* (`7.2s`, `18.2s`, `29.2s`, `42.7s`), LPF `5.5 kHz`.
- **A03 (`771972`, CC0 1.0):** Denyut/aliran darah lembut (`8.2s - 14.5s`), LPF `220 Hz`.
- **A04 (`872227`, CC0 1.0):** Soft impact sumbat trombosit (`14.8s`).
- **A05 (`787867`, CC0 1.0):** Ambience cairan mikroskopis lembut non-literal (`20.0s - 34.0s`), LPF `1.8 kHz`.
- **A06 (`878249`, CC0 1.0):** 4x aksen penanda mekanisme biologis (`16.8s`, `24.8s`, `36.5s`, `48.8s`).

## 3. Rencana Mixing Final Saat `narration.mp3` Tersedia
1. Pertahankan `narration-original.mp3` utuh tanpa modifikasi.
2. Analisis durasi, jeda bicara (`silencedetect`), dan lakukan audit dengar langsung.
3. Buat `narration-clean.wav`, `narration-segments.json`, dan `narration-edited.wav` tanpa memotong fonem.
4. Sinkronkan `SCENES`, `SUBTITLES`, `shots.json`, serta timestamp semua cue SFX ke jeda bicara aktual.
5. Terapkan *sidechain ducking* musik `6-8 dB` saat narasi aktif, jaga SFX aksi di `-8` s.d. `-12 dB`, dan normalisasi master final `public/audio/final-mix.mp3` ke **`-16.0 LUFS`** integrated stereo, **True Peak `<= -1.0 dBTP`**.
