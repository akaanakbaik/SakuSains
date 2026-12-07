---
title: "Audio Mix Report Video 010"
date: 2026-12-07
tags:
  - sakusains
  - video-010
  - audio-mix
aliases:
  - Audio Mix Report Video 010
status: preview-bed-verified
---

# Laporan Audio Mixing & Mastering — SakuSains Video 010

## 1. Status Audio Saat Ini (Preview Bed 8 Lapisan Berlisensi)
- **Narasi ElevenLabs V4:** Menunggu upload manual dari pemilik proyek (`assets/audio/source/narration-original.mp3` -> `public/audio/narration.mp3`) menggunakan naskah final `voice.txt` (112 kata, termasuk tagline penutup wajib `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`).
- **File Preview Bed Terukur:** `public/audio/preview-bed.mp3` (`55.00s`, `48000 Hz`, `Stereo`, `192 kbps`).
- **Hasil Pengukuran `ffmpeg ebur128` (`preview-bed.mp3`):**
  - Integrated Loudness: **`-19.2 LUFS`** (headroom aman untuk integrasi narasi final menuju `-16.0 LUFS`)
  - Loudness Range (LRA): **`5.7 LU`**
  - True Peak: **`-1.4 dBFS`** (lolos target `<= -1.0 dBTP`, nol clipping)

## 2. Daftar 8 Lapisan Sumber Berlisensi (Freesound API v2)
| Lapisan | Sumber & Lisensi | Posisi Waktu (detik) | Perlakuan Mixing |
|---|---|---|---|
| Musik Latar Dokumenter (`A08`) | `379805` (`Andrewkn`, CC0 1.0) | `0.00-55.00s` | Fade-in `0.8s`, fade-out `1.8s`, level dasar terkendali (akan di-sidechain-duck `-7 dB` di bawah narasi final) |
| Ambience Dapur (`A01`) | `761024` (`IENBA`, CC0 1.0) | `0.00-6.80s`, `47.00-51.50s` | Room tone lembut, fade in/out halus |
| Foley Pisau Memotong Bawang (`A02`) | `716548` (`AudioPapkin`, CC0 1.0) | `0.25-3.45s`, `7.20-8.70s` | Jelas dan renyah, sinkron potongan nyata & belahan dinding sel 3D |
| Whoosh Transisi (`A03`) | `877678` (`zenosounds`, CC BY 4.0) | `6.10s`, `25.40s`, `46.50s` | Lowpass `6 kHz`, fade `0.18s`, halus tanpa harshness |
| Ambience Mikroskopis Non-Literal (`A04`) | `475718` (`Saltbearer`, CC BY 4.0) | `6.50-47.00s` | Bandpass `120-2400 Hz`, atmosfer subtil non-literal |
| Aksen Molekuler Non-Literal (`A05`) | `878601` (`Qvantor`, CC0 1.0) | `18.20s`, `21.80s` | Penanda artistik pembentukan *syn*-propanethial-*S*-oxide |
| Aksen Saraf Non-Literal (`A06`) | `879791` (`Qvantor`, CC0 1.0) | `30.50s`, `34.20s` | Penanda artistik aktivasi TRPA1 & impuls saraf trigeminal |
| Foley Air Mata Refleks (`A07`) | `853890` (`AleXZavesa`, CC BY 4.0) | `40.40s`, `42.20s`, `44.00s` | Tetesan air jernih sinkron kelenjar lakrimal membilas kornea |

## 3. Rencana Tahap Final Pasca-Upload MP3 ElevenLabs V4
Begitu `assets/audio/source/narration-original.mp3` tersedia:
1. Pertahankan file original utuh, hasilkan `assets/audio/processed/narration-clean.wav` (`highpass=80`, presence EQ `+1.6 dB @ 3.2 kHz`, kompresi ringan `2.4:1`).
2. Jalankan analisis `ffmpeg silencedetect` + `ffprobe` untuk menghasilkan `narration-segments.json` dan `assets/audio/processed/narration-edited.wav` tanpa memotong fonem atau napas alami.
3. Sinkronkan ulang timing `SUBTITLES`, `SCENES`, dan seluruh cue SFX pada timeline **45 FPS** (memastikan durasi total tetap `<= 57.0s` / `2.565 frame`).
4. Master `public/audio/final-mix.mp3` dengan *sidechain ducking* musik di bawah narasi, target **`-16.0 LUFS` (`±0.5 LU`)** dan **True Peak `<= -1.0 dBTP`**, `AAC LC 48 kHz Stereo`.
