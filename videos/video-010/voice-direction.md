---
title: "Voice Direction Video 010"
date: 2026-12-07
tags:
  - sakusains
  - video-010
  - voice-direction
aliases:
  - Voice Direction Video 010
status: ready-for-elevenlabs
---

# Arahan Pengisian Suara (ElevenLabs V4) — Video 010

## 1. Profil Narator & Workflow
- **Platform:** ElevenLabs V4 (Web UI manual oleh pemilik proyek, tanpa panggilan API otomatis).
- **File sumber copy-ready:** `videos/video-010/voice.txt` (112 kata / ~117 satuan ucap termasuk istilah ilmiah dan tagline wajib penutup).
- **Target durasi narasi aktual:** **51.0–54.5 detik** (memberi ruang lead-in `0.3s` dan tail `1.0s` sehingga video final berada di **53.0–56.0 detik**, aman di bawah batas maksimal **57.0 detik**).
- **Karakter suara:** Narator edukasi sains muda yang hangat, cerdas, ramah, komunikatif, tidak menggurui, dan terasa seperti teman bercerita di dokumenter sains modern.

## 2. Panduan Intonasi, Emosi, & Jeda Per Bagian
1. **Hook (`00.0–06.0s`):** `[curiously]` — Ringan, akrab, sedikit humor saat *"Padahal, bawangnya nggak menyedihkan!"*. Beri jeda napas alami `~0.45s` setelah kalimat hook agar suara potongan pisau sempat bernapas.
2. **Kerusakan Sel Bawang (`06.0–12.5s`):** Informatif, ritme sedang (`~2.2 kata/detik`), tegas pada kata *"dinding sel tumbuhan"* dan *"ikut pecah"*.
3. **Reaksi Biokimia (`12.5–23.0s`):** Jelas dan artikulatif, jangan terburu-buru saat menyebut istilah ilmiah. Beri jeda mikro `~0.25s` sebelum menyebut nama senyawa.
4. **Perjalanan Molekul (`23.0–30.0s`):** Mengalir halus mengikuti perjalanan molekul melayang ke mata.
5. **Deteksi Saraf Mata (`30.0–38.5s`):** `[calmly]` — Fokus dan presisi dokumenter pada *"kornea"*, *"saraf trigeminal"*, dan *"batang otak"*.
6. **Refleks Air Mata (`38.5–47.0s`):** Hangat dan meyakinkan, menekankan *"Secara refleks"*, *"kelenjar lakrimal"*, dan *"mengencerkan dan membilas"*.
7. **Kesimpulan (`47.0–52.0s`):** Ringan, tersenyum, kembali akrab ke pengalaman sehari-hari. Beri jeda `0.35–0.50s` sebelum tagline.
8. **Tagline Penutup Wajib (`52.0–55.0s`):** `[cheerfully]` — Antusias natural, hangat, tegas, dan mudah diingat: *"SakuSains. Kenali Dunia, Pahami Sains!"*.

## 3. Panduan Pelafalan Istilah Ilmiah
| Istilah di `voice.txt` | Pelafalan yang Diharapkan | Catatan |
|---|---|---|
| `alliinase` | *a-li-i-na-se* | Jelas, jangan terpeleset jadi "alinase" terlalu cepat |
| `LFS` | *el-ef-es* | Dieja per huruf dengan ritme stabil |
| `syn-propanethial-S-oxide` | *sin pro-pa-ne-ti-al es ok-said* | Artikulasi tenang, tidak terburu-buru |
| `kornea` | *kor-ne-a* | Bahasa Indonesia baku |
| `trigeminal` | *tri-ge-mi-nal* | Tekanan lembut di suku ketiga |
| `fasialis` | *fa-si-a-lis* | Jelas dan natural |
| `lakrimal` | *la-kri-mal* | Jelas dan natural |

## 4. Instruksi Pengumpulan File Audio
Setelah pemilik proyek menghasilkan audio melalui ElevenLabs V4 Web UI:
1. Simpan file asli tanpa modifikasi ke `videos/video-010/assets/audio/source/narration-original.mp3`.
2. Salin versi kerja ke `videos/video-010/public/audio/narration.mp3`.
3. Tim produksi akan menjalankan analisis `ffprobe` + `ffmpeg silencedetect`, membuat `narration-clean.wav`, `narration-segments.json`, dan `narration-edited.wav`, menyinkronkan ulang seluruh cue subtitle & frame 45 FPS, melakukan mixing 7 lapisan (`-16.0 LUFS`, `<= -1.0 dBTP`), lalu merender video final 45 FPS.
