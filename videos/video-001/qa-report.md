# QA Report: Video 001 (Perkenalan SakuSains 001)

## Ringkasan Status

- **Source Code & TypeScript:** PASS (`npx tsc --noEmit` keluar 0 tanpa error)
- **Audio Narasi (ElevenLabs v4):** PASS (Dinormalisasi ke -16.5 LUFS, 48 kHz stereo, Peak -4.6 dBFS, tanpa clipping)
- **Subtitle:** PASS (Subtitle semi-bening di bagian bawah layar, sinkron dengan narasi, tidak menutupi Saku atau elemen visual)
- **Render Final (`render/perkenalan-sakusains-001.mp4`):** PASS
- **Frame-by-Frame QA (`short_qa.py`):** PASS (1410 frames, 0 black frames, 0 frozen spans >= 12f, 0 unplanned pops)
- **Upload CDN:** PASS (`https://cdn.owens.my.id/pFFb029x.mp4`)

## Spesifikasi Teknis Final (`ffprobe`)

- **File:** `render/perkenalan-sakusains-001.mp4`
- **Codec Video:** H.264 (`h264`)
- **Resolusi:** 1080 x 1920 (Vertikal 9:16)
- **Frame Rate:** 30 FPS (`30/1`)
- **Total Frame:** 1410 frames
- **Durasi:** 47.000 detik
- **Audio Codec:** AAC, 48000 Hz, 2 channels (stereo)
- **Ukuran File:** 7,716,430 bytes (~7.4 MiB / 7.7 MB)

## Hasil Pemeriksaan Audio & Frame-by-Frame (`short_qa.py`)

- **Loudness:** `I: -16.5 LUFS | LRA: 2.2 LU | Peak: -4.6 dBFS`
- **Silences:** `7.11s - 7.54s` (jeda natural setelah hook), `46.64s - 46.98s` (tail akhir)
- **Black frames:** `[]` (0)
- **Frozen spans >= 12 frames:** `[]` (0)
- **Unplanned pops:** `[]` (0)
- **Mean motion diff:** `0.99`
- **Contact sheets:** 24 contact sheets (`sheet_0000.jpg` sampai `sheet_1380.jpg`) dihasilkan dan diaudit secara visual.
