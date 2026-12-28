# SakuSains — Global Sound Design & Audio Production Standard (`v2.0.0`)

> **Status:** Standar Global Aktif (diperbarui dari `v1.0` untuk mendukung workflow Video 011+ tanpa menghilangkan aturan penting Video 001–010).
> **Cakupan:** Berlaku permanen untuk seluruh episode SakuSains. Simpan cue sheet dan laporan spesifik episode di `videos/video-XXX/`.

---

## 1. Tujuan & Identitas Suara

Sound design SakuSains harus terasa seperti dokumenter sains pendek yang hangat, jernih, hidup, presisi, dan nyaman di speaker ponsel:
- **Narasi** adalah kanal informasi utama dan selalu menjadi pusat fokus.
- **SFX & Foley** harus **benar-benar terdengar jelas** (pelajaran penting Video 006: jangan ditanam terlalu pelan di `-18` s.d. `-22 dB`), tetapi tidak menutupi konsonan/vokal narator.
- **Musik latar** mendukung emosi & alur cerita, *sidechain-ducked* saat narator berbicara, dan mengembang halus pada jeda.
- **Ambience** menjaga kontinuitas ruang antar shot.
- **Aksen ilmiah/mikroskopis** yang tidak menghasilkan suara nyata wajib ditandai eksplisit sebagai **non-literal / stylized design** di `audio-cues.md` dan `audio-mix-report.md`.
- **Silence / negative space** digunakan secara sengaja untuk jeda kontras dan penekanan informasi.

---

## 2. File Audio Kanonik per Episode

Simpan struktur terpisah agar file sumber asli tidak pernah tertimpa:

```text
videos/video-XXX/
  assets/audio/
    source/
      narration-original.mp3   # File asli ElevenLabs V4 (dilarang dimodifikasi)
      *.mp3 / *.ogg / *.wav    # Aset mentah Freesound / sumber berlisensi
    processed/
      narration-clean.wav      # Narasi dibersihkan (highpass, EQ ringan, kompresi wajar)
      narration-edited.wav     # Narasi hasil segmentasi & spasi napas alami
      audio-mix.wav            # Master mix PCM 48 kHz Stereo sebelum encoding akhir
  public/audio/
    final-mix.mp3              # File audio final yang dibundel Remotion
  narration-segments.json      # Peta segmen ucapan aktual & jeda
  voice.txt                    # Naskah bersih siap salin ke ElevenLabs V4
  voice-direction.md           # Arahan intonasi, pengucapan, & tag V4
  audio-cues.md                # Cue sheet per shot & label non-literal
  audio-mix-report.md          # Laporan teknis loudness, Peak, LRA, spectrogram, & status QA dengar
```

---

## 3. Workflow Narasi ElevenLabs V4 (Manual Web UI)

1. Periksa dokumentasi audio tag ElevenLabs V4 terkini sebelum menulis `voice.txt` (contoh tag valid: `[curiously]`, `[calmly]`, `[cheerfully]`, `[pause]`; hindari legacy SSML `<break>` yang tidak didukung V4 dan hindari menumpuk banyak tag dalam satu kalimat).
2. `voice.txt` **wajib diakhiri** kalimat penutup SakuSains:
   ```text
   [cheerfully] SakuSains. Kenali Dunia, Pahami Sains!
   ```
3. Jangan memasukkan instruksi SFX lingkungan (mis. `[air mengalir]`) ke dalam `voice.txt`; letakkan semua arahan SFX di `audio-cues.md`.
4. Hemat kredit ElevenLabs: gunakan ElevenLabs utama untuk narasi; cari SFX dari Freesound (CC0 / CC BY) terlebih dahulu.
5. **Integrasi dua tahap:** Jika MP3 ElevenLabs V4 belum tersedia dari pemilik proyek, buat **Stage 1 Preview Bed** (Freesound multi-layer ter-master) agar video preview dapat diaudit timing & koreografinya. Jangan pernah menyebut preview bed sebagai audio final.

---

## 4. Segmentasi Suara, Forced Alignment, VAD & Manajemen Silence

Setelah `narration-original.mp3` tersedia:
1. **Pertahankan file original** utuh di `assets/audio/source/narration-original.mp3`.
2. **Inspeksi teknis (`ffprobe`):** catat durasi eksak, codec, sample rate, channel, dan peak awal.
3. **Pemrosesan awal (`narration-clean.wav`):**
   - `highpass=f=80` (buang rumble rendah)
   - EQ kehadiran halus (mis. `-1.5 dB @ 250–280 Hz`, `+1.8 dB @ 3.2 kHz`)
   - Kompresi lembut (`ratio 2.4:1`, hindari suara metalik/pumping)
   - Resample ke `48000 Hz Stereo` PCM 16/24-bit.
4. **Transcription / Forced Alignment / VAD:**
   - Jika `whisper` / `faster-whisper` / `webrtcvad` tersedia di lingkungan, jalankan untuk mendapatkan timestamp kata aktual.
   - **Fallback jujur pada VPS tanpa Whisper/VAD:** gunakan `ffmpeg silencedetect=n=-34dB:d=0.22` + analisis RMS per segmen (`astats`) + pemeriksaan frasa naskah untuk membangun `narration-segments.json`. Catat secara jujur metode yang digunakan di `audio-mix-report.md`.
5. **Manajemen silence:** Jangan memotong napas alami secara kasar atau memangkas fonem akhir. Gunakan micro-fade `12–20 ms` di setiap batas segmen dan beri ruang napas `0.25–0.45s` di jeda transisi penting agar SFX terasa bernapas.
6. **Penyelarasan ke gambar:** Seluruh rentang shot & subtitle wajib disesuaikan ke durasi audio aktual (`narration-edited.wav`), bukan tebakan jumlah kata.

---

## 5. Penempatan SFX, Foley & Dynamic Mixing

### Hierarki Level Awal (Relatif terhadap Narasi)
| Layer | Level Awal Saat Jedanya | Level Saat Narasi Berbicara | Catatan Mixing |
|---|---|---|---|
| **Narasi (`narration-edited.wav`)** | — | **0 dB (pusat / anchor)** | Jelas, stabil, monocompatible |
| **Foley & SFX Utama** (air, sabun, gosok, whoosh) | **`-6` s.d. `-10 dB`** | **`-10` s.d. `-14 dB`** | Terdengar jelas di speaker HP, fade in/out bersih |
| **Aksen Ilmiah / Non-Literal** | **`-9` s.d. `-12 dB`** | **`-13` s.d. `-16 dB`** | Bandpass/lowpass halus, tidak menyerupai sci-fi keras |
| **Ambience Ruangan / Mikro** | **`-16` s.d. `-20 dB`** | **`-20` s.d. `-24 dB`** | Loop bersih, crossfade `0.2–0.5s` |
| **Musik Latar Dokumenter** | **`-10` s.d. `-13 dB`** | **Sidechain-ducked `-6` s.d. `-9 dB` lebih rendah** | Jangan dimatikan total; fade-in `0.5s`, fade-out `1.5–2.0s` |

### Teknik Wajib
- **Gain staging:** Pastikan setiap stem bersih tanpa peak > `-1 dBFS` sebelum masuk bus master.
- **Sidechain ducking:** Gunakan `sidechaincompress` FFmpeg (mis. `threshold=0.03:ratio=4.5:attack=20:release=260`) dari bus narasi ke bus musik (dan ambience bila perlu).
- **Automasi & transisi audio:** Jembatan suara (`J-cut` / `L-cut` atau soft airy whoosh tepat `0.1–0.2s` sebelum potongan visual) agar transisi terasa sinematik tanpa bunyi klik.
- **Anti-kliping & loudness master:** Target **`-16.0 ± 0.5 LUFS`** integrated stereo, **`LRA 2–6 LU`**, True Peak **`<= -1.0 dBTP`**, encoding `AAC LC 48 kHz Stereo`.

---

## 6. Sumber Aset, API Aman & Atribusi Lisensi

1. **Prioritas sumber:** Aset internal SakuSains -> **Freesound API** (`Authorization: Token ${FREESOUND_API_KEY}`) -> pustaka berlisensi terverifikasi -> ElevenLabs SFX hanya jika tidak tersedia dan disetujui biaya kreditnya.
2. **Aturan API:**
   - Pixabay API publik **hanya** menyediakan gambar (`https://pixabay.com/api/`) dan video (`https://pixabay.com/api/videos/`), **bukan** API SFX audio.
   - Jangan pernah menampilkan, mencatat, atau meng-commit API key / token / `.env`.
   - Untuk Freesound, gunakan HQ MP3/OGG preview (tanpa OAuth) bila kualitas memadai; jangan mengklaim API key dapat mengunduh file original tanpa OAuth2 Bearer.
3. **Lisensi ketat:** Periksa halaman aset satu per satu. Prioritaskan **CC0**; **CC BY** wajib mencantumkan atribusi lengkap di `asset-register.md`. **Dilarang CC BY-NC** untuk konten monetisasi/komersial tanpa izin tertulis terpisah.

---

## 7. Pemeriksaan Waveform, Spectrogram & Listening QA

Setiap `audio-mix-report.md` wajib mencakup:
1. Pengukuran `ffmpeg ebur128=peak=true` (Integrated LUFS, LRA, True Peak dBFS/dBTP).
2. Pemeriksaan `ffmpeg silencedetect=n=-45dB:d=0.35` dan `astats` (cek clipping, DC offset, RMS).
3. Pembuatan & **inspeksi visual** spectrogram (`ffmpeg -filter_complex showspectrumpic=s=1280x512:mode=combined`) serta waveform untuk mendeteksi noise floor berlebih, clipping datar, atau ruang kosong tak sengaja.
4. **Kejujuran Listening QA:** Jika produksi berjalan di server headless tanpa speaker fisik / kemampuan memutar audio, **dilarang mengklaim** "audio sudah terdengar natural di headphone/speaker". Laporkan dengan jujur bahwa verifikasi dilakukan melalui `ebur128`, `astats`, `silencedetect`, dan inspeksi visual spectrogram, lalu rekomendasikan pemilik proyek melakukan listening check akhir pada headphone dan speaker ponsel sebelum publikasi.
