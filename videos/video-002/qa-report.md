# QA Report: Video 002 (Kenapa Jantung Kita Berdetak Tanpa Disuruh?)

## Ringkasan Status

- **Source Code & TypeScript (`tsc --noEmit`):** PASS (0 error)
- **Audio Narasi (ElevenLabs V4, file terbesar `843,242` bytes):** PASS (`highpass=80`, EQ lembut, compression wajar, normalisasi `-16.3 LUFS`, `48 kHz` stereo, Peak `-4.4 dBFS`, tanpa clipping)
- **Standar Subtitle Baru (`bottom: 400px`):** PASS (posisi lower-middle terverifikasi aman dari UI TikTok/Reels/Shorts, tidak menutupi Saku maupun jantung/SA node)
- **Render Final (`output/jantung-berdetak-002.mp4`):** PASS
- **Frame-by-Frame QA (`short_qa.py`):** PASS (1560 frames, 0 black frames, 0 unplanned white frames, 0 frozen spans >= 12f)
- **Upload CDN:** PASS (`https://cdn.owens.my.id/fBUtenaz.mp4`)

## Spesifikasi Teknis Final (`ffprobe`)

- **File:** `output/jantung-berdetak-002.mp4`
- **Codec Video:** H.264 / AVC (`h264`, Profile `High`, Level `4.0`, `progressive`)
- **Resolusi & Rasio:** `1080 x 1920` (9:16)
- **Frame Rate:** `30 FPS` (`30/1`)
- **Total Frame & Durasi:** `1560` frames (`52.000` detik)
- **Pixel Format & Warna:** `yuv420p`, `bt709` / `iec61966-2-1` (sRGB), CRF `16`
- **Audio Stream:** `AAC LC`, `48000 Hz`, `2ch` stereo, `~317 kbps`
- **Loudness (`ebur128`):** `I: -16.3 LUFS | LRA: 2.7 LU | Peak: -4.4 dBFS`
- **Ukuran File:** `7,921,266` bytes (~`7.55 MiB` / `7.9 MB`)

## Perbaikan QA yang Dilakukan

1. **Sambungan Bahu Saku (`SakuCharacter.tsx`):** Upgrade ke lengan kapsul membulat agar tidak ada sudut bahu tajam seperti di Video 001.
2. **Sambungan 3 Cabang Aorta (`HeartAnatomy.tsx`):** Menurunkan cabang atas lengkung aorta agar menyatu mulus tanpa celah.
3. **Padding Kotak Label SA Node (`Shot3SANodeReveal.tsx`):** Memperlebar kotak label menjadi `416px` agar teks terbaca lega di smartphone.
4. **Sinkronisasi Audio & Subtitle:** Menyelaraskan seluruh 7 shot dan 17 cue subtitle ke jeda bicara aktual file ElevenLabs V4 (`51.67s` -> `52.000s` / `1560` frames).
