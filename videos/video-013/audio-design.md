---
title: "Audio Design & Mixing Plan: SakuSains Video 013"
date: 2026-12-29
tags:
  - sakusains
  - video-013
  - audio-design
  - mixing
status: phase-1-plan-only
---

# Perencanaan Audio, Soundscape, & Mixing: Video 013

> **Status Tahap Ini:** Perencanaan teknis saja. Belum ada audio narasi, SFX, atau musik yang diunduh/dibuat pada Tahap 1. Seluruh angka waktu di bawah ini adalah timeline awal `60.000s` (`2.700 frame @ 45 FPS`) yang akan dikunci ulang ke audio MP3 ElevenLabs V4 aktual pada Tahap 2.

---

## 1. Hierarki Audio & Pemisahan Lapisan

Seluruh efek suara **dipisahkan total dari `voice.txt`**. Tidak ada tag SFX seperti `[metal clank]` di dalam naskah TTS agar timing, EQ, level, dan stereo placement dapat dikontrol presisi di Tahap 2.

Urutan prioritas (dari paling dominan ke paling halus):
1. **Voice Narration** (`narration-edited.wav`): pusat informasi, mono-centered, stabil, jernih.
2. **Primary SFX & Foley**: terasa hidup dan jelas di speaker ponsel (terutama pada jeda narasi), tetapi tidak menutupi konsonan kata.
3. **Documentary Music Bed**: instrumental hangat, minimal, bernuansa rasa ingin tahu ilmiah; *sidechain-ducked* saat narator berbicara.
4. **Ambience & Micro-Textures**: menjaga kesinambungan ruang makro dan kedalaman mikroskopis.

---

## 2. Soundscape Berdasarkan Cerita (Kategori A sampai H)

| Kategori | Waktu Rencana | Jenis Bunyi | Status Literal / Non-Literal | Catatan Karakter & Batasan |
|---|---|---|---|---|
| **A. Hook: Metal Movement** | `00.3–03.8s` | Geseran paku besi di meja matte | **Literal Foley** | Dekat (*close-miked*), kering, detail tekstur logam dan permukaan meja; singkat, **bukan** dentuman trailer |
| **B. Magnet Approach** | `01.2–04.2s` | Gerakan halus magnet mendekat | **Literal Motion** | Friksi lembut meja dan sedikit gerak udara; **tidak** mengeluarkan suara listrik palsu |
| **C. Magnetic Field Visualization** | `11.0–19.0s` | Tonal shimmer lembut & resonansi harmonik | **Non-Literal / Stylized Design** | Bahasa desain untuk membantu penonton merasakan medan tak terlihat; **bukan** klaim bahwa medan magnet mengeluarkan suara nyata |
| **D. Microscopic Transition** | `18.5–20.8s` | Transisi spasial turun ke struktur besi | **Non-Literal Transition** | Sapuan udara terfilter halus + tekstur granular sangat halus; bersih tanpa *bass drop* keras |
| **E. Magnetic Domains** | `19.5–39.5s` | Ambience mikro logam + geseran granular lembut | **Non-Literal / Stylized Design** | Mengiringi pertumbuhan dan rotasi domain secara terukur; **dilarang** bunyi laser, sengatan listrik, atau bunyi klik tombol mekanis berulang |
| **F. Magnetic Attraction** | `44.5–47.5s` | Luncuran cepat besi + kontak magnetik bersih | **Literal Foley** | Sedikit antisipasi geseran meningkat, ditutup satu *clink* logam rapat yang realistis (*attack-on-contact*) |
| **G. Return to Macro & Compare** | `39.0–41.0s`, `49.0–53.5s` | Sapuan naik halus + ketukan ringan Cu & Al | **Non-Literal Transition** & **Literal Foley** | Menghubungkan dunia mikro kembali ke ruang meja nyata; bunyi koin tembaga (agak tumpul hangat) dan strip aluminium (ringan lebih terang) |
| **H. Ending Identity** | `57.2–59.8s` | Audio logo pendek SakuSains | **Brand Identity** | Dua nada naik lembut bernuansa hangat-marimba/kaca menuju akor resolve singkat; tidak keras dan tidak kepanjangan |

---

## 3. Strategi Gain Staging, EQ, & Dynamic Ducking

Mengikuti standar global `EFFECTSOUND.md` v2.0.0 dan pelajaran penting Video 006 (jangan sampai SFX tenggelam terlalu pelan di `-20 dB`):

| Layer / Stem | Level Saat Jeda Narasi | Level Saat Narasi Berbicara | Processing & Stereo Placement |
|---|---|---|---|
| **Voice Narration** | N/A | **`0 dB` (anchor)** | `highpass=80 Hz`, EQ `-1.5 dB @ 260 Hz` (bersihkan lumpur), `+1.5 dB @ 3.2 kHz` (kejelasan kata), kompresi ringan `2.4:1`; posisi **Center (Mono)** |
| **Foley Utama (A, B, F, G-tap)** | **`-6` s.d. `-9 dB`** | **`-10` s.d. `-13 dB`** | Trim sub-rumble `highpass=60–100 Hz`, jaga transient logam alami, fade `10–25 ms`; sedikit offset stereo mengikuti posisi objek di layar (`L/R ±15–25%`) |
| **Aksen Non-Literal (C, D, E, G-return)** | **`-9` s.d. `-12 dB`** | **`-14` s.d. `-17 dB`** | Bandpass/lowpass lembut (potong >`8 kHz` bila mengganggu sibilans suara); ruang stereo halus (`±30–45%`) untuk rasa luas |
| **Ambience Ruangan / Mikro** | **`-16` s.d. `-20 dB`** | **`-20` s.d. `-24 dB`** | Crossfade loop `0.25–0.5s`, noise floor bersih |
| **Music Bed Dokumenter** | **`-10` s.d. `-13 dB`** | **Sidechain-ducked `-6` s.d. `-9 dB` lebih rendah** | `sidechaincompress` FFmpeg (`threshold=0.03:ratio=4.5:attack=20:release=260`); fade-in `0.5s`, fade-out `1.8s` |
| **Closing Accent (H)** | **`-8` s.d. `-10 dB`** | Tidak menabrak kata | Diletakkan tepat saat ekor kalimat *"Pahami Sains!"* selesai |

### Target Master Final
- **Integrated Loudness:** **`-16.0 ± 0.5 LUFS`** (2-pass FFmpeg `loudnorm`)
- **Loudness Range (LRA):** **`2–6 LU`**
- **True Peak:** **`<= -1.0 dBTP`** (tanpa clipping)
- **Format Encoding:** `AAC LC`, `48 kHz`, Stereo (192 kbps target di mux MP4 final)
- **Reverb & Spatial Continuity:** Satu karakter *small quiet studio room* yang tipis pada foley meja agar paku, magnet, tembaga, dan aluminium terasa berada di ruangan yang sama.

---

## 4. Rencana Audio Timeline (00.0s sampai 60.0s)

| Waktu (s) | Frame (@ 45 FPS) | Segmen Voice | SFX Masuk / Keluar | Music Level & Ducking | Transisi & Intentional Silence |
|---|---|---|---|---|---|
| `00.0–00.4` | `0–18` | *Lead-in hening* | `sfx-01` & `sfx-02` masuk halus | Fade-in lembut `-14 dB` (no voice) | **Ruang visual pembuka** tanpa terburu-buru bicara |
| `00.4–04.5` | `18–202` | P1 Hook (`[softly, intrigued]`) | `sfx-01` aktif lalu fade `03.8s`; `sfx-02` halt `04.2s` | Ducked `-19 dB` | Transisi halus menuju jeda elipsis |
| `04.5–05.5` | `202–248` | `[pause]` pasca elipsis | Ekor halus logam mati alami | Mengembang tipis `-13 dB` | **Intentional silence ~0.6s** memancing rasa penasaran |
| `05.5–10.8` | `248–486` | P2 Pertanyaan (`[warm, curious]`) | Ambience ruangan hangat sangat tipis | Ducked `-18 dB` | J-cut sangat tipis `sfx-03` mulai di `10.6s` |
| `10.8–18.8` | `486–846` | P3 Medan (`[calm, thoughtful]`) | `sfx-03-magnetic-field-shimmer` (`11.0–19.0s`, non-literal) | Ducked `-18 dB` | `sfx-04` mulai di `18.5s` (J-cut ke mikro) |
| `18.8–29.5` | `846–1328` | P4 Domain (`[slowly, clear]`) | `sfx-04` keluar `20.8s`; `sfx-05-micro-crystal-ambience` loop masuk `19.5s` | Ducked `-19 dB` | Kontras tenang agar istilah *domain magnetik* jernih |
| `29.5–39.5` | `1328–1778` | P5 Interaksi (`[intrigued]`) | `sfx-05` berlanjut; `sfx-06-domain-alignment-shift` (`29.8–39.0s`, non-literal) | Naik tipis ke `-17 dB` (energi cerita naik) | `sfx-07` mulai di `39.0s` (J-cut kembali ke makro) |
| `39.5–44.5` | `1778–2002` | P6 Gaya Tarik awal (`[amazed, warm]`) | `sfx-07` selesai `41.0s`; `sfx-05` crossfade habis `40.5s` | Ducked `-17 dB` | Ruang fokus kembali ke paku & magnet |
| `44.5–48.0` | `2002–2160` | P6 akhir + `[pause]` | **`sfx-08-iron-attraction-contact`** slide -> *clink!* tepat di titik kontak | Ducked saat kata, lalu turun tipis *micro-silence* `0.2s` pra-kontak | **Payoff audio utama** menonjol di jeda `[pause]` |
| `48.0–54.5` | `2160–2453` | P7 Perbandingan (`[playful, conversational]`) | `sfx-09-material-compare-taps` (`49.0–53.5s`) sinkron munculnya Cu & Al | Ducked `-18 dB` | Ritme ringan dan santai |
| `54.5–57.4` | `2453–2583` | P8 Payoff (`[peaceful, warm]`) | Ambience ruangan hangat menipis | Mengembang lembut `-14 dB` | Jeda napas bersih `0.35s` sebelum tagline |
| `57.4–60.0` | `2583–2700` | P9 Tagline (`[cheerfully]`) | `sfx-10-sakusains-closing-accent` pada ekor tagline (`58.2–59.8s`) | Resolve `-11 dB` lalu fade-out mulus ke `60.0s` | Berakhir bersih tanpa klik atau potongan kasar |

---

## 5. Sumber Aset, Keamanan Env, & Protokol Lisensi

Hasil audit nama variabel `.env` (tanpa membuka atau menampilkan nilai secret):
- Tersedia: `FREESOUND_API_KEY`, `FREESOUND_CLIENT_ID`, `FREESOUND_CLIENT_SECRET`, `PIXABAY_API_KEY`.
- Tidak tersedia: `ELEVENLABS_API_KEY` (penggunaan ElevenLabs TTS & SFX dilakukan secara manual lewat Web UI bila diinginkan).

Catatan sumber aset:
- **Jalur 1 (ElevenLabs SFX Manual):** Gunakan [sfx-prompts.md](sfx-prompts.md) di ElevenLabs Playground bila Anda ingin efek unik bernuansa sinematik (`WAV 48 kHz` bila paket mendukung).
- **Jalur 2 (Freesound API CC0 / CC BY):** Otomatis tersedia di Tahap 2 sebagai cadangan atau pelengkap, dengan prioritas `CC0 1.0`. `CC BY` wajib dicantumkan atribusi lengkap.
- **Pixabay API:** Hanya menyediakan gambar dan video, **bukan** SFX audio.
- **Dilarang keras:** `CC BY-NC` untuk konten berpotensi dimonetisasi tanpa izin tertulis terpisah, serta membocorkan API key/token ke dokumen atau Git.

Setiap aset audio yang akhirnya dipakai di Tahap 2 wajib dicatat di `asset-register.md` dengan kolom lengkap:
`Nama Aset | Sumber | URL | Pembuat | Lisensi | Atribusi Wajib | Tanggal Pengambilan | Path Lokal | Adegan Pemakaian`.

---

## 6. Rencana Analisis & QA Audio Pasca-TTS (Tahap 2)

Setelah MP3 diterima dan pengguna mengatakan **`sudah`**:
1. Simpan file asli tanpa ubahan di `videos/video-013/assets/audio/source/narration-original.mp3`.
2. Ukur durasi eksak, codec, sample rate, dan bitrate dengan `ffprobe`.
3. Periksa clipping, noise floor, dan jeda dengan `ffmpeg astats`, `ebur128=peak=true`, dan `silencedetect=n=-34dB:d=0.22`.
4. **Segmentasi suara / VAD:** Karena `whisper` / `faster-whisper` tidak terpasang di VPS ini, gunakan fallback jujur berbasis Python `numpy` 10ms RMS VAD + `silencedetect` + pencocokan frasa naskah untuk membangun `narration-segments.json`.
5. Bangun spectrogram visual (`showspectrumpic=s=1280x512:mode=combined`) dan inspeksi langsung untuk mendeteksi clipping datar, noise floor tinggi, atau jeda tak sengaja.
6. **Kejujuran Listening QA:** Karena VPS berjalan headless tanpa speaker fisik, laporan QA Tahap 2 akan menyatakan secara eksplisit bahwa verifikasi dijalankan lewat metrik (`ebur128`, `astats`, `silencedetect`) dan inspeksi visual spectrogram, lalu meminta pemilik proyek melakukan *listening check* akhir di headphone dan speaker ponsel sebelum publikasi.
