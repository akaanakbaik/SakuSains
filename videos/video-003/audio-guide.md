# Audio & Voice-Over Preparation Guide: Video 003

## 1. Status Audio Saat Ini
- **Voice-over ElevenLabs V4 Asli:** BELUM TERSEDIA (menunggu unggahan manual dari pemilik proyek).
- **Status Video Saat Ini:** PREVIEW VISUAL (belum final; render final baru dijalankan setelah file MP3 asli tersedia dan disinkronkan).

## 2. Langkah Manual ElevenLabs V4 Free Tier
1. Buka file `videos/video-003/voiceover.txt` (sudah dilengkapi inline audio tags ElevenLabs V4 seperti `[cheerfully]`, `[surprised]`, `[chuckles]`, `[curious]`, `[excited]`, `[warmly]`, dan `[short pause]` sesuai standar Video 001 & Video 002).
2. Salin seluruh isi teks beserta audio tags-nya langsung ke antarmuka web **ElevenLabs V4 Free Tier**.
3. Gunakan profil suara konsisten dengan Video 001 dan Video 002 (kreator edukasi muda Indonesia, natural, ekspresif).
4. Unduh file hasil audio dalam format **MP3**.
5. Simpan file MP3 tersebut ke salah satu lokasi berikut:
   - `videos/video-003/public/audio/voiceover.mp3` (direkomendasikan), atau
   - langsung di folder `videos/video-003/` (akan dideteksi dan diproses ke `public/audio/`).

## 3. Titik Sinkronisasi SFX Wajib (30 FPS)
Setelah audio asli masuk dan panjang frame disesuaikan ke durasi bicara aktual:
- **Shot 1 (Cold Open):**
  - Denting gelas halus & gerakan air: sekitar f12 - f24
  - SFX "HIK!" #1: f30 (sinkron sentakan bahu & percikan air)
  - SFX "HIK!" #2: f78 (sinkron sentakan kedua)
- **Shot 3 (Memasuki Tubuh):**
  - Warm low atmospheric swell: f195 - f245 (halus, bukan whoosh kasar)
- **Shot 4 (Diafragma & Otot Interkostal):**
  - Tarikan napas normal halus: f370 - f475
  - Tarikan udara mendadak #1 & #2: f515 & f575
- **Shot 5 (Sistem Saraf & Refleks):**
  - Pulsa biologis lembut naik (aferen vagus): f645 - f760
  - Pulsa lembut turun (eferen frenikus): f755 - f835
- **Shot 6 (Glotis Menutup & Bunyi "HIK!"):**
  - Tarikan udara cepat + penutupan glotis & SFX "HIK!" presisi: f970 dan f1045
- **Shot 7 (Integrasi Sistem):**
  - Siklus koordinasi halus: f1185 - f1200

## 4. Pipeline Mixing & Mastering (FFmpeg)
Target awal evaluasi: **-16 LUFS stereo**, **True Peak <= -1.0 dBTP**, **48 kHz AAC LC stereo**, tanpa clipping atau noise metalik.

```bash
ffmpeg -i input_vo.mp3 \
  -af "highpass=f=80,equalizer=f=280:t=q:w=1.2:g=-1.8,equalizer=f=3200:t=q:w=1.0:g=2.2,acompressor=threshold=-18dB:ratio=2.5:attack=10:release=120,loudnorm=I=-16:TP=-1.5:LRA=7" \
  -ar 48000 -ac 2 -c:a aac -b:a 192k public/audio/vo-processed.m4a
```
