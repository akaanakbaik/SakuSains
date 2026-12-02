---
title: "Panduan Voice-Over ElevenLabs V4 & Sound Design Video 004"
date: 2026-12-02
tags:
  - sakusains
  - video-004
  - audio
  - elevenlabs-v4
aliases:
  - Audio Guide Video 004
status: awaiting-narration-upload
---

# Panduan Voice-Over ElevenLabs V4 & Sound Design: Video 004

## 1. Status Audio Saat Ini

- **File Narasi Manual (`narration.mp3`):** **BELUM TERSEDIA** (menunggu pembuatan manual oleh pemilik proyek melalui antarmuka web ElevenLabs V4).
- **Status Video Saat Ini:** **VISUAL PREVIEW (`output/preview-video-004.mp4`)** yang dilengkapi *synthesized ambient & physiological SFX bed* deterministik pada `public/audio/preview-soundbed.wav` untuk memvalidasi ritme adegan tanpa mengklaim narasi final telah tersedia.

---

## 2. Panduan Pembuatan Manual di Web UI ElevenLabs V4

Berdasarkan dokumentasi resmi ElevenLabs (*Prompting Eleven v4*, *Audio Tags in v3 & v4*, dan *Voice Design*):

1. Buka antarmuka web **ElevenLabs Text to Speech**.
2. Pastikan model yang dipilih adalah **`Eleven v4`** (jangan gunakan model v2 agar tag dalam kurung siku `[...]` tidak ikut dibacakan sebagai teks biasa).
3. Pilih suara narator Bahasa Indonesia konsisten SakuSains (misalnya profil kreator edukasi muda Indonesia seperti pada Video 001-003, atau melalui *Voice Design* dengan deskripsi di bawah).
4. **Rekomendasi Voice Settings (Eleven v4):**
   - **Stability:** `45% - 52%` (cukup stabil untuk edukasi sains namun tetap responsif terhadap audio tags `[curious]`, `[excited]`, `[thoughtful]`, `[warmly]`, `[cheerfully]`).
   - **Similarity:** `78% - 85%` (menjaga kejernihan artikulasi konsonan Bahasa Indonesia seperti *ng*, *ny*, dan *r* tanpa artefak).
5. **Rekomendasi Prompt Voice Design (opsional bila merancang suara baru sesuai pedoman resmi ElevenLabs):**
   ```text
   Native Indonesian, standard Jakarta Indonesian without regional dialect drift. Young adult male, 22-28. Studio quality. Persona: modern science documentary host. Emotion: curious, warm, intelligent, approachable. Clean mid-warm timbre with crisp articulation, forward proximity, and a noise-free signal. Speaks at a balanced conversational pace with natural emphasis on key scientific discoveries.
   ```
   *(Catatan sesuai dokumentasi resmi Voice Design: hindari kata efek seperti "reverb" atau "echo", dan jangan gunakan kata "accent" untuk memaksudkan intonasi.)*
6. Salin seluruh isi file **`videos/video-004/voiceover.txt`** secara utuh ke kolom teks ElevenLabs V4.
   - Tidak ada tag SSML `<break>` (karena Eleven v4 resmi tidak mendukung SSML break tags; jeda diatur alami lewat paragraf, tanda koma, dan elipsis `...`).
   - Istilah `NREM` telah ditulis **`non-REM`** agar vokal Bahasa Indonesia mengalir mulus tanpa tersangkut gugus konsonan `nr-`.
   - Hanya menggunakan **5 audio tags selektif** di awal perubahan suasana kalimat sehingga stabilitas suara terjaga penuh dari awal hingga akhir.
7. Dengarkan pratinjau hasil baca:
   - Pastikan durasi berada di kisaran **50 - 55 detik**.
   - Pastikan kelima tag (`[curious]`, `[excited]`, `[thoughtful]`, `[warmly]`, `[cheerfully]`) diterjemahkan menjadi ekspresi suara dan **tidak ikut terucap**.
8. Unduh hasil audio dan simpan sebagai **`videos/video-004/narration.mp3`** (atau unggah ke folder `videos/video-004/`).

---

## 3. Peta Sound Design & Cue SFX (30 FPS)

Seluruh lapis suara disusun dengan prioritas ketat: **Narasi > SFX Kontekstual > Ambien & Musik Latar**.

| Frame (Preview) | Waktu | Elemen Audio / SFX | Fungsi Naratif & Referensi Prompt ElevenLabs SFX v3 |
|---|---|---|---|
| `f0 - f180` | `0.0 - 6.0s` | Ambien kamar malam lembut + napas tenang | Menetapkan suasana hening pukul 02:14 (`"Quiet midnight bedroom room tone with distant soft night air, loop"`). |
| `f154 - f196` | `5.1 - 6.5s` | *Warm low sub-swell* transisi kranial | Mengantar gerak kamera menembus siluet kepala masuk ke ruang otak (`"Warm deep cinematic sub-bass transition whoosh, smooth and organic"`). |
| `f195 - f475` | `6.5 - 15.8s` | Pulsa osilasi halus gelombang tidur | Mengiringi peralihan `Non-REM` ke `REM` dan aktifnya korteks sensorik belakang. |
| `f545 - f665` | `18.1 - 22.1s` | *Soft ocular flutter* / bisik gerakan halus | Menandai fase gerak mata cepat (REM) secara organik, tidak berlebihan. |
| `f680 - f750` | `22.6 - 25.0s` | Nada kunci lembut berfrekuensi rendah (*atonia lock*) | Menandai sinyal inhibisi batang otak yang mengunci otot rangka dengan aman. |
| `f812 - f935` | `27.0 - 31.1s` | Percikan sinaptik kristal hangat (*neural sparks*) | Sinkron dengan paket sinyal emas yang melompati celah sinapsis neuron 3D (`"Delicate warm crystalline neural synapse pulse shimmer, subtle documentary sound design"`). |
| `f1046 - f1075` | `34.8 - 35.8s` | *Dream portal shimmer swell* | Mengantar *match-cut* dari celah sinapsis ke langit awan Dunia Mimpi. |
| `f1075 - f1258` | `35.8 - 41.9s` | Pad atmosfer mimpi etereal lembut | Memberi rasa melayang tenang saat fragmen memori dan pesawat kertas melintas. |
| `f1440 - f1530` | `48.0 - 51.0s` | Koda hangat SakuSains | Menutup cerita dengan rasa kagum yang bersih tanpa menutupi kalimat penutup. |

---

## 4. Pipeline Integrasi & Mastering Setelah `narration.mp3` Diunggah

Begitu `videos/video-004/narration.mp3` tersedia, jalankan skrip integrasi atau langkah berikut:

1. **Inspeksi Teknis `narration.mp3`:**
   - Periksa durasi aktual (`ffprobe`), sample rate, silence awal/akhir, noise lantai, dan potensi clipping (`ebur128=peak=true`).
2. **Penyelarasan Timeline (`src/timeline.ts`):**
   - Sesuaikan `TOTAL_FRAMES`, batas `SHOTS`, dan ke-14 segmen `SUBTITLES` mengikuti stempel waktu kata aktual pada `narration.mp3` (tetap menjaga batas absolut `<= 55.0 detik`).
3. **Processing & Mixing (`-16 LUFS` Stereo, True Peak `<= -1.0 dBTP`):**
   ```bash
   ffmpeg -y -i narration.mp3 -i public/audio/preview-soundbed.wav \
     -filter_complex "[0:a]highpass=f=80,equalizer=f=260:t=q:w=1.2:g=-1.6,equalizer=f=3400:t=q:w=1.0:g=2.0,deesser=i=0.25,acompressor=threshold=-18dB:ratio=2.4:attack=12:release=140[vo];[1:a]volume=0.28[bed];[bed][vo]sidechaincompress=threshold=0.03:ratio=4:attack=25:release=320[ducked];[vo][ducked]amix=inputs=2:duration=first:dropout_transition=0,loudnorm=I=-16:TP=-1.2:LRA=7[out]" \
     -map "[out]" -ar 48000 -ac 2 -c:a libmp3lame -b:a 192k public/audio/final-mix.mp3
   ```
4. **Render Final & Verifikasi Penuh (`short_qa.py` + FFprobe + Visual Contact Sheet).**
