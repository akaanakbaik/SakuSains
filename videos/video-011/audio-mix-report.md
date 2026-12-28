---
title: "Audio Mix Report (Stage 1 Preview Bed) — Video 011"
date: 2026-12-28
tags:
  - sakusains
  - video-011
  - audio-mix
status: stage-1-preview-verified
---

# Laporan Audio Mixing & Mastering (Stage 1 Preview Bed) — Video 011

> **Status Kejujuran Audio:** Ini adalah **Stage 1 Preview Bed** (9 aset audio berlisensi Freesound, **tanpa narasi ElevenLabs V4** karena file MP3 manual belum diunggah pemilik proyek). JANGAN menganggap video preview sebagai render final.

---

## 1. Pengukuran Teknis Master Preview (`public/audio/final-mix.mp3`)
- **File Master PCM:** `assets/audio/processed/audio-mix.wav` (`53.000s`, `48000 Hz`, `Stereo`, `pcm_s16le`)
- **File Bundel Remotion:** `public/audio/final-mix.mp3` (`53.040s`, `48000 Hz`, `Stereo`, `192 kbps`, `1.27 MB`)
- **Metode Normalisasi:** **2-pass `ffmpeg loudnorm`** (`I=-16.0`, `TP=-1.5`, `LRA=6.0`, `linear=true`)
- **Hasil Pengukuran `ffmpeg ebur128=peak=true`:**
  - **Integrated Loudness:** **`-16.4 LUFS`** (lolos target `-16.0 ± 0.5 LU`)
  - **Loudness Range (LRA):** **`4.5 LU`** (stabil dan nyaman di speaker ponsel)
  - **True Peak:** **`-1.4 dBFS`** (lolos target `<= -1.0 dBTP`, bebas clipping)
- **Hasil `ffmpeg silencedetect=n=-45dB:d=0.35`:** **`none`**

---

## 2. Temuan & Perbaikan Inspeksi Visual Spectrogram (`qa/audio-spectrogram.png`)
- **Temuan Putaran 1:** Pada render pertama, aset `amb_micro_pad_855819.mp3` (*Chords-Based Triangle Wave*) memunculkan harmonik bertangga di rentang `2–18 kHz` (`6.6–33s`) yang berpotensi mengganggu kejelasan konsonan narasi.
- **Perbaikan Putaran 2:** Diterapkan `highpass=f=110, lowpass=f=680` dan penurunan gain `0.22 -> 0.14` sehingga energi harmonik tinggi terpotong bersih dan menyisakan bed atmosfer hangat di rentang rendah-menengah.
- **Pola Transisi Terverifikasi:** Seluruh 5 puncak *whoosh* (`5.25s`, `12.8s`, `21.8s`, `41.8s`, `48.8s`) dan blok *foley* air mengalir (`0.0–3.6s`, `37.2–42.6s`) sejajar tepat dengan batas shot di `storyboard.md`.

---

## 3. Pengungkapan Jujur Listening QA (Headless VPS)
Produksi berjalan pada server Linux VPS headless tanpa speaker fisik atau perangkat audio output. Oleh karena itu, agent **tidak mengklaim** telah mendengarkan audio secara fisik di headphone/speaker. Evaluasi Stage 1 dilakukan melalui `ebur128`, `silencedetect`, `ffprobe`, dan inspeksi visual `qa/audio-spectrogram.png`. Pemilik proyek disarankan melakukan *listening check* di headphone dan speaker ponsel setelah integrasi MP3 ElevenLabs V4.

---

## 4. Instruksi Stage 2 (Otomatis Setelah MP3 ElevenLabs V4 Diunggah)
1. Letakkan MP3 asli hasil ElevenLabs V4 (tanpa diedit) di:
   `videos/video-011/assets/audio/source/narration-original.mp3`
2. Jalankan `npm run audio:master` (`python3 scripts/master_audio.py`). Script otomatis menghasilkan:
   - `assets/audio/processed/narration-clean.wav`
   - `narration-segments.json` (fallback `ffmpeg silencedetect -34dB d=0.22s`, karena Whisper/VAD lokal tidak terpasang)
   - `assets/audio/processed/narration-edited.wav`
   - `assets/audio/processed/audio-mix.wav` (sidechain-ducked 2-pass `loudnorm`)
   - `public/audio/final-mix.mp3` + `qa/audio-spectrogram.png`
