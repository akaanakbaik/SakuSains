---
title: "QA Report Video 004: Kenapa Kita Bisa Bermimpi Saat Tidur?"
date: 2026-12-02
tags:
  - sakusains
  - video-004
  - qa
status: preview-passed
---

# QA Report: Video 004 (Kenapa Kita Bisa Bermimpi Saat Tidur?)

## 1. Ringkasan Status Quality Gate

- **Status Saat Ini:** **VISUAL PREVIEW LOLOS QA PENUH** (Menunggu unggahan manual `narration.mp3` dari ElevenLabs V4 Web UI untuk tahap integrasi audio final).
- **Pemeriksaan Akurasi Ilmiah (`research.md` vs `script.md` vs Visual):** **PASS**
  - Meluruskan mitos populer bahwa mimpi hanya terjadi saat REM (menjelaskan siklus `non-REM` & `REM` serta *posterior sensory hot zone* berdasarkan Siclari et al., 2017).
  - Menjelaskan gerak mata cepat konjugat dan mekanisme protektif *REM muscle atonia* oleh batang otak (Peever & Fuller, 2017).
  - Memvisualisasikan kontras jaringan otak terdistribusi: korteks visual + amigdala + hipokampus menyala kuat vs korteks prefrontal dorsolateral pengatur logika melambat (Maquet et al., 1996; Nir & Tononi, 2010).
  - Membedakan hipotesis pengolahan memori/emosi dari fungsi pasti yang masih diteliti ilmuwan.
- **TypeScript & Syntax Check (`npx tsc --noEmit`):** **PASS** (`0` error).
- **Audit Bebas Komentar Kode (`antislop-code` pada `src/` & `remotion.config.ts`):** **PASS** (`0` komentar).
- **Audit Anti-Slop Copywriting (`R-02` bebas em-dash `—`):** **PASS** (`0` pelanggaran).
- **Konsistensi Identitas Karakter (`Saku.md`):** **PASS** (palet solid resmi, kacamata hitam matte `#252525`, jas lab `#F4F4F2`, kaus navy `#263B59`, celana `#41434A`, sneakers `#F5F5F5`, 5 jari per tangan, tanpa pencerminan rambut/saku).
- **Standar Subtitle Lower-Middle (`bottom: 420px`):** **PASS** (16 cue subtitle, maks 2 baris, margin horizontal `84px`, kontras tinggi di atas film penuh 1080x1920, aman dari seluruh elemen UI TikTok/Reels/Shorts).
- **Pemeriksaan Frame Otomatis (`short_qa.py`):** **PASS**
  - Total Frame: `1530` frames (`51.000` detik, tepat di dalam target 50s dan batas maksimal <= 55s).
  - Black frames: `0` (`[]`)
  - Unplanned white flashes: `0` (`[]`)
  - Frozen spans (`>= 12 frames`): `0` (`[]`)
  - Mean frame motion diff: `2.01`

---

## 2. Spesifikasi Teknis Hasil Render Preview (`ffprobe`)

- **File Output Preview:** `videos/video-004/output/preview-video-004.mp4`
- **Ukuran File & Bitrate:** `27,748,214` bytes (`27.75 MB`), `4,352,661 bps` (`~4.35 Mbps`)
- **Codec Video:** `H.264 / AVC` (`avc1`, Profile `High`, Level `4.0`, `progressive`)
- **Resolusi & Aspect Ratio:** `1080 x 1920` (`9:16`, SAR `1:1`)
- **Frame Rate & Durasi:** `30 FPS` (`30/1`), `1530` frames, `51.000000` detik
- **Pixel Format & Ruang Warna:** `yuv420p` (`8-bit`), `bt709` (`color_space=bt709`, `color_primaries=bt709`, `color_transfer=iec61966-2-1` / sRGB), `CRF 16`
- **Codec Audio Preview:** `AAC LC`, `48000 Hz`, `2ch` (`stereo`), `196.5 kbps`
- **Sampul Thumbnail:** `videos/video-004/output/thumbnail.png` (`1080 x 1920`)
- **Contact Sheet Inspeksi Visual:** `videos/video-004/qa/contact-sheet.jpg` + `qa/sheet_0000.jpg` s.d. `qa/sheet_1500.jpg`

---

## 3. Ringkasan 3 Ronde Inspeksi & Perbaikan Visual

1. **Ronde 1 -> Ronde 2:** Mengganti geometri non-indexed `IcosahedronGeometry` menjadi `SphereGeometry` berindeks halus pada hemisfer otak dan soma neuron agar lekuk *gyri/sulci* organik bebas tampilan kotak-kotak (*faceted*); memperbaiki lengkung kelopak mata tertutup tokoh tidur ke arah bawah (`◡`); serta mengganti bilah tepi selimut kaku menjadi lipatan kain melengkung.
2. **Ronde 2 -> Ronde 3:** Menaikkan posisi bantal/kepala dan sudut kamera kamar malam agar wajah tidur tidak tertutup punggung selimut; merapatkan celah tengah (*longitudinal fissure*) antar-hemisfer otak; menambahkan titik orbit melingkar pada `f=395` agar kamera menjaga jarak konstan saat mengelilingi otak belakang; memisahkan posisi buku melayang dari jalur pesawat kertas di Dunia Mimpi; serta menjaga `flipX={false}` pada Saku dan memusatkan otak 3D tepat di tengah lingkaran hologram studio.
3. **Optimasi Rasterisasi Headless (`swangle`):** Mengganti bidang dinding masif penuh layar dan shader `clearcoat` berat ke latar native + material Phong/Lambert analitik tajam sehingga seluruh 1.530 frame dirender stabil tanpa artefak dan tanpa membebani memori sistem.

---

## 4. Tahap yang Masih Menunggu Input Pengguna

- Pembuatan manual `narration.mp3` menggunakan `videos/video-004/voiceover.txt` pada Web UI **ElevenLabs V4** sesuai panduan di [[audio-guide]].
- Setelah `narration.mp3` diunggah ke `videos/video-004/`, tahap sinkronisasi kata aktual, mixing & mastering (`-16 LUFS` stereo, `True Peak <= -1.0 dBTP`), dan render final `output/kenapa-bermimpi-004.mp4` siap langsung diselesaikan.
