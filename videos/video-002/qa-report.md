# QA Report: Video 002 (Kenapa Jantung Kita Berdetak Tanpa Disuruh?)

## Ringkasan Status

- **Source Code & TypeScript (`tsc --noEmit`):** PASS (0 error)
- **Visual Preview Render (`output/preview-video-002.mp4` & `output/thumbnail.png`):** PASS
- **Frame-by-Frame QA (`short_qa.py`):** PASS (1320 frames, 0 black frames, 0 unplanned white frames, 0 frozen spans >= 12f)
- **Pemeriksaan Standar Subtitle Baru (`bottom: 400px`):** PASS (terverifikasi visual di seluruh 7 shot, aman dari UI TikTok/Reels/Shorts, tidak menutupi Saku maupun jantung/SA node)
- **Audio Narasi & Render Final (`output/jantung-berdetak-002.mp4`):** **MENUNGGU AUDIO ASLI ELEVENLABS V4** dari pemilik proyek (`voiceover.txt` sudah final dan siap disalin).

## Spesifikasi Teknis Preview (`ffprobe`)

- **Codec Video:** H.264 / AVC (`h264`, Profile `High`, Level `4.0`, `progressive`)
- **Resolusi & Rasio:** `1080 x 1920` (9:16)
- **Frame Rate:** `30 FPS` (`30/1`)
- **Total Frame & Durasi:** `1320` frames (`44.000` detik)
- **Pixel Format & Warna:** `yuv420p`, `bt709` / `iec61966-2-1` (sRGB), CRF `16`
- **Ukuran File:** `5,311,258` bytes (~`5.3 MB`)
- **Audio Stream:** Belum ada (preview visual, menunggu file audio ElevenLabs V4 dari pemilik proyek)

## Perbaikan QA yang Sudah Dilakukan (Iterasi 1 -> 2)

1. **Sambungan 3 Cabang Aorta (`HeartAnatomy.tsx`):** Menurunkan posisi 3 cabang atas lengkung aorta sebesar `22px` agar menyatu mulus ke lengkung aorta tanpa celah.
2. **Padding Kotak Label SA Node (`Shot3SANodeReveal.tsx`):** Memperlebar kotak label dari `370px` ke `416px` dan merapikan ukuran subteks agar `(SA Node) - Serambi Kanan` memiliki ruang napas lega di layar smartphone.

## Langkah Menuju Video Final

1. Pemilik proyek menyalin [voiceover.txt](voiceover.txt) ke ElevenLabs V4 Free Tier.
2. Unduh audio dan unggah ke `videos/video-002/public/audio/voiceover.mp3` (atau folder `output/`).
3. Proses audio (EQ lembut, compression wajar, normalisasi ~`-16 LUFS`, true peak ~`-1 dBTP`), sinkronkan `SHOTS` dan `SubtitleOverlay` ke durasi audio aktual, render `output/jantung-berdetak-002.mp4`, lalu jalankan QA final audio+visual.
