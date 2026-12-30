# Audio Mix Report: SakuSains Video 014

**Tanggal Mastering:** 2026-12-29  
**Sumber Narasi Asli:** `https://cdn.owens.my.id/Z89PRqdv.mp3` -> disimpan utuh di `assets/audio/source/narration-original.mp3` (`mp3`, `44.1 kHz`, mono, `128 kbps`, **`56.764 detik`**, `925.162 bytes`).  
**Time-Stretch:** `1.0×` (tempo alami suara ElevenLabs V4 tidak diubah).

## 1. Metode Segmentasi & Penyelarasan
Karena Whisper/MFA tidak terpasang di VPS headless, segmentasi menggunakan **`ffmpeg silencedetect=n=-34dB:d=0.22`** yang dicocokkan silang dengan batas paragraf naskah `voice.txt` (`narration-segments.json`). Seluruh potongan diberi micro-fade `15 ms` dan jeda napas alami (`0.12–0.35s`) sehingga total audio mendarat di `60.000 detik` (`2.700 frame @ 45 FPS`) dengan tail resolve `~1.0–1.26 detik` setelah kalimat penutup *"SakuSains. Kenali Dunia, Pahami Sains!"*.

## 2. Pengukuran Teknis Final (`public/audio/final-mix.mp3`)
- **Durasi:** `60.024s` (di-trim presisi ke `60.000s` saat mux MP4 final)
- **Sample Rate & Channels:** `48.000 Hz`, Stereo (`2ch`), `192 kbps` MP3 -> `AAC-LC 48 kHz Stereo`
- **Integrated Loudness:** **`-16.2 LUFS`** (target SakuSains `-16.0 ± 0.5 LUFS`)
- **Loudness Range (LRA):** **`3.2 LU`** (target `2–6 LU`)
- **True Peak:** **`-1.7 dBFS`** (aman di bawah batas `-1.0 dBTP`)
- **Dead Silences (`-45 dB`, `>= 0.35s`):** **`NONE`** (`[]`)
- **Spectrogram:** Diinspeksi visual di `qa/audio-spectrogram.png` — vokal jernih 150 Hz–15 kHz, nol clipping datar, `sfx_rustle_spatulae` terkendali (`lowpass 4200 Hz`, vol `0.22`), `foley_velcro_peel` terasa tajam organik di `45.25s` & `46.15s`, chime penutup digeser ke `58.85s` agar tidak menumpuk di atas fonem *"Pahami Sains!"*.

## 3. Kejujuran Listening QA (Headless VPS)
Produksi berjalan di server Linux headless tanpa speaker fisik / perangkat pemutaran audio. Verifikasi teknis dilakukan melalui `ebur128`, `silencedetect`, `ffprobe`, dan inspeksi visual `qa/audio-spectrogram.png`. Direkomendasikan pemilik proyek melakukan listening check singkat pada headphone & speaker ponsel setelah video final tersedia.
