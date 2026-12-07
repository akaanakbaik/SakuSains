---
title: "Audio Mix Report — SakuSains Video 008"
date: 2026-12-07
tags:
  - sakusains
  - video-008
  - audio-mix
aliases:
  - Audio Mix Report Video 008
status: preview-bed-verified
---

# Audio Mix Report — SakuSains Video 008

- **Status Saat Ini:** Preview soundbed 7 lapisan (`public/audio/preview-mix.mp3`, `52.5s`, `48 kHz Stereo`, dinormalisasi `-16 LUFS` / `TP <= -1.2 dBTP`) telah selesai dan siap digabungkan dengan `narration.mp3` (ElevenLabs V4 manual) begitu file narasi diunggah pemilik proyek.
- **Kejujuran Status:** Timestamp ucapan aktual (`narration-segments.json`) dan `final-mix.mp3` **belum** dibuat karena `narration.mp3` belum tersedia; tidak ada timestamp narasi yang dikarang.
- **Rencana Mastering Final Saat `narration.mp3` Tersedia:**
  1. Simpan asli ke `assets/audio/source/narration-original.mp3` dan salinan kerja ke `public/audio/narration.mp3`.
  2. Jalankan `ffprobe`, `silencedetect`, dan audit dengar langsung.
  3. Kalibrasi `shots.json`, `timeline.ts`, dan seluruh cue SFX ke jeda bicara aktual.
  4. Master `public/audio/final-mix.mp3` (`-16.0 LUFS` ±0.5 LU, True Peak `<= -1.0 dBTP`, *sidechain ducking* musik, SFX `-8` s.d. `-11 dB` sesuai `ALUR.md`).
