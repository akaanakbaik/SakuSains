# Audio Design & Mixing Architecture: Video 014

Mengikuti standar global [`../../EFFECTSOUND.md`](../../EFFECTSOUND.md) (`v2.0.0`).

## 1. Filosofi Suara
Dokumenter sains pendek yang hangat, organik, jernih, dan nyaman di speaker ponsel. Semua aksen mikroskopis diberi label **non-literal / stylized design** karena setae, spatulae, dan interaksi van der Waals tidak menghasilkan suara terdengar oleh telinga manusia.

## 2. Arsitektur Bus & Level Target

| Bus / Layer | Level Saat Jeda | Level Saat Narasi Bicara | Pemrosesan |
|---|---|---|---|
| **Narasi (`narration-edited.wav`)** | — | **0 dB (anchor pusat)** | `highpass=80`, `-1.5 dB @ 260 Hz`, `+1.6 dB @ 3.2 kHz`, comp `2.4:1` |
| **Foley & SFX Utama** (step, transition, peel) | `-6` s.d. `-10 dB` | `-10` s.d. `-14 dB` | Fade in/out bersih, HPF `110–180 Hz` agar tidak menumpuk low-end |
| **Aksen Ilmiah Non-Literal** (setae, spatulae, vdW pulse) | `-9` s.d. `-12 dB` | `-13` s.d. `-16 dB` | Soft bandpass/lowpass, hindari sci-fi harsh/laser |
| **Ambience Ruangan & Mikro** | `-16` s.d. `-20 dB` | `-20` s.d. `-24 dB` | Crossfade `0.4–1.0s` antar skala dunia nyata <-> mikro |
| **Musik Latar Dokumenter** | `-10` s.d. `-13 dB` | Sidechain-ducked `-6` s.d. `-9 dB` | `sidechaincompress` dipicu bus narasi (`attack=20, release=260`) |

## 3. Spesifikasi Master Final
- **Durasi eksak:** `60.000 detik` (`2.700 frame @ 45 FPS`)
- **Sample Rate & Channel:** `48.000 Hz`, Stereo (`2ch`)
- **Loudness Target:** `-16.0 ± 0.5 LUFS` integrated stereo (two-pass `loudnorm`)
- **True Peak:** `<= -1.0 dBTP` (limiter pengaman `0.84` / `-1.5 dBFS`)
- **Format Bundling Remotion:** `public/audio/final-mix.mp3` (`192 kbps`), di-encode ulang menjadi `AAC-LC 48 kHz Stereo` saat mux MP4 final.

## 4. Dua Tahap Audio
- **Tahap 1 (Preview Bed):** Ketika `narration-original.mp3` belum diunggah pemilik proyek, `scripts/master_audio.py --mode preview` membuat bed SFX + ambience + musik ter-master untuk audit timing visual. Tidak ada narasi palsu.
- **Tahap 2 (Final Mix):** Setelah `narration-original.mp3` tersedia, `scripts/master_audio.py --mode final` menjalankan segmentasi RMS VAD + `silencedetect`, menata jeda alami, menerapkan sidechain ducking, menghasilkan `qa/audio-spectrogram.png`, dan memvalidasi `ebur128`.
