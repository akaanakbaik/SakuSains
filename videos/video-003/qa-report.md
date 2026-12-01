# QA Report: Video 003 (Kenapa Kita Bisa Cegukan?)

## Ringkasan Status

- **Status Produksi:** **FINAL & LOLOS QA PENUH**
- **Source Code & TypeScript (`npx tsc --noEmit`):** PASS (0 error)
- **Audit Bebas Komentar Kode (`src/` & `remotion.config.ts`):** PASS (0 komentar)
- **Audio Narasi ElevenLabs V4 (`public/audio/voiceover.mp3`):** PASS (`highpass=80`, vocal presence EQ, compression, `loudnorm` -> `-16.8 LUFS`, `LRA: 3.3 LU`, Peak `-4.5 dBFS`, `48 kHz` stereo, tanpa clipping/silence panjang)
- **Standar Subtitle Lower-Middle (`bottom: 400px`):** PASS (terverifikasi aman dari UI TikTok/Reels/Shorts, maks 2 baris, sinkron dengan 15 segmen ucapan aktual)
- **Render Final (`output/kenapa-cegukan-003.mp4`):** PASS
- **Frame-by-Frame QA (`short_qa.py`):** PASS (`1860` frames, `0` black frames, `0` unplanned white frames, `0` frozen spans >= 12f, motion spikes tepat pada beat cegukan & penutupan glotis)
- **Upload OwsCDN:** PASS (`https://cdn.owens.my.id/3ozpGyma.mp4`)

## Spesifikasi Teknis Final (`ffprobe`)

- **File:** `output/kenapa-cegukan-003.mp4`
- **Codec Video:** H.264 / AVC (`h264`, Profile `High`, Level `4.0`, `progressive`)
- **Resolusi & Rasio:** `1080 x 1920` (9:16)
- **Frame Rate:** `30 FPS` (`30/1`)
- **Total Frame & Durasi:** `1860` frames (`62.016` detik)
- **Pixel Format & Warna:** `yuv420p`, `bt709` / `iec61966-2-1` (sRGB), CRF `16`
- **Audio Stream:** `AAC LC`, `48000 Hz`, `2ch` stereo
- **Loudness (`ebur128`):** `I: -16.8 LUFS | LRA: 3.3 LU | Peak: -4.5 dBFS`
- **Ukuran File & Bitrate:** `37,433,757` bytes (~`35.7 MiB` / `37.4 MB`), `~4.83 Mbps`

## Perbaikan QA yang Diterapkan Sebelum Render Final

1. **ElevenLabs V4 Audio Tags & Sinkronisasi Penuh:** Memperbarui `voiceover.txt` dengan inline audio tags ekspresif (`[cheerfully]`, `[surprised]`, `[chuckles]`, `[curious]`, `[excited]`, `[warmly]`, `[short pause]`) lalu menyinkronkan seluruh 8 shot, 15 cue subtitle, 3 beat "HIK!" (`f70`, `f185`, `f1395`), kontraksi diafragma, dan penutupan glotis ke durasi MP3 aktual (`61.88s` -> `1860` frames).
2. **Karakter Raka (`SupportingCharacter.tsx`):** Lengan tertekuk memegang gelas transparan dengan riak air + celana lengkap di balik meja.
3. **Anatomi 3D (`ThoraxModel.tsx`, `NervousReflexModel.tsx`, `LarynxGlottisModel.tsx`):** Paru-paru solid tanpa bilah fisura menonjol, batang otak semi-transparan menampilkan 6 simpul jaringan saraf terdistribusi, pita suara 3D macro menutup rapat di garis tengah, dan optimasi buffer geometri statis.
4. **Warna & Kompatibilitas Platform:** Encoding final FFmpeg dengan `yuv420p`, `bt709` / `iec61966-2-1` (sRGB), `Profile High Level 4.0`, dan `+faststart`.
