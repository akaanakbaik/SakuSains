---
title: "QA Report Video 004: Kenapa Kita Bisa Bermimpi Saat Tidur?"
date: 2026-12-02
tags:
  - sakusains
  - video-004
  - qa
status: final-passed
---

# QA Report: Video 004 (Kenapa Kita Bisa Bermimpi Saat Tidur?)

## 1. Ringkasan Status Quality Gate

- **Status Produksi:** **FINAL & LOLOS QA PENUH**
- **Upload OwsCDN:** **PASS** (`https://cdn.owens.my.id/xaq9QFet.mp4`)
- **Pemeriksaan Akurasi Ilmiah (`research.md` vs `script.md` vs Visual):** **PASS**
  - Meluruskan mitos populer bahwa mimpi hanya terjadi saat REM (menjelaskan siklus `non-REM` & `REM` serta *posterior sensory hot zone* berdasarkan Siclari et al., 2017).
  - Menjelaskan gerak mata cepat konjugat dan mekanisme protektif *REM muscle atonia* oleh batang otak (Peever & Fuller, 2017).
  - Memvisualisasikan kontras jaringan otak terdistribusi: korteks visual + amigdala + hipokampus menyala kuat vs korteks prefrontal dorsolateral pengatur logika melambat (Maquet et al., 1996; Nir & Tononi, 2010).
  - Membedakan hipotesis pengolahan memori/emosi dari fungsi pasti yang masih diteliti ilmuwan.
- **TypeScript & Syntax Check (`npx tsc --noEmit`):** **PASS** (`0` error).
- **Audit Bebas Komentar Kode (`antislop-code` pada `src/` & `remotion.config.ts`):** **PASS** (`0` komentar).
- **Audit Anti-Slop Copywriting (`R-02` bebas em-dash):** **PASS** (`0` pelanggaran).
- **Audio Narasi ElevenLabs V4 & Final Mix (`public/audio/final-mix.mp3`):** **PASS**
  - Sumber asli: `ElevenLabs_2026-12-02T15_20_38_Afri - Young Social Media Creator_pvc_s50_sim75_v4(1).mp3` (`946,059 bytes`, `58.04s`, pelafalan Bahasa Indonesia jernih, 0 tag terucap).
  - Optimasi & Mixing: `atempo=1.08` (pitch alami, durasi tepat `54.000s <= 55.0s`), `highpass=80`, EQ kehadiran vokal, kompresi ringan, *sidechain ducking* untuk ambien & SFX sinaptik, mastering `loudnorm` -> **`I: -15.9 LUFS` | `LRA: 2.1 LU` | `Peak: -1.6 dBFS`**, `48 kHz` stereo, bebas noise/clipping.
- **Konsistensi Identitas Karakter (`Saku.md`):** **PASS** (palet solid resmi, kacamata hitam matte `#252525`, jas lab `#F4F4F2`, kaus navy `#263B59`, celana `#41434A`, sneakers `#F5F5F5`, 5 jari per tangan, tanpa pencerminan rambut/saku).
- **Standar Subtitle Lower-Middle (`bottom: 420px`):** **PASS** (16 cue subtitle tersinkronisasi presisi ke stempel waktu ucapan aktual, maks 2 baris, margin horizontal `84px`, aman dari seluruh elemen UI TikTok/Reels/Shorts).
- **Pemeriksaan Frame Otomatis (`short_qa.py`):** **PASS**
  - Total Frame: `1620` frames (`54.000` detik, berada aman di bawah plafon absolut <= 55 detik).
  - Black frames: `0` (`[]`)
  - Unplanned white flashes: `0` (`[]`)
  - Frozen spans (`>= 12 frames`): `0` (`[]`)
  - Mean frame motion diff: `1.91`

---

## 2. Spesifikasi Teknis Final (`ffprobe`)

- **File Output Final:** `videos/video-004/output/kenapa-bermimpi-004.mp4`
- **URL CDN Final:** `https://cdn.owens.my.id/xaq9QFet.mp4`
- **Ukuran File & Bitrate:** `28,790,066` bytes (`28.79 MB`), `4,265,194 bps` (`~4.27 Mbps`)
- **Codec Video:** `H.264 / AVC` (`avc1`, Profile `High`, Level `4.0`, `progressive`)
- **Resolusi & Aspect Ratio:** `1080 x 1920` (`9:16`, SAR `1:1`)
- **Frame Rate & Durasi:** `30 FPS` (`30/1`), `1620` frames, `54.000000` detik
- **Pixel Format & Ruang Warna:** `yuv420p` (`8-bit`), `bt709` (`color_space=bt709`, `color_primaries=bt709`, `color_transfer=iec61966-2-1` / sRGB), `CRF 16`
- **Codec Audio:** `AAC LC`, `48000 Hz`, `2ch` (`stereo`), `192.9 kbps`
- **Loudness (`ebur128`):** `I: -15.9 LUFS | LRA: 2.1 LU | Peak: -1.6 dBFS`
- **Sampul Thumbnail:** `videos/video-004/output/thumbnail.png` (`1080 x 1920`)
- **Contact Sheet Final:** `videos/video-004/qa/contact-sheet-final.jpg`
