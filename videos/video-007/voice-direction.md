---
title: "Voice Direction Video 007 (ElevenLabs V4 Manual Workflow)"
date: 2026-12-06
tags:
  - sakusains
  - video-007
  - voice-direction
  - elevenlabs
aliases:
  - Voice Direction Video 007
status: final
---

# Voice Direction — SakuSains Video 007

## 1. Workflow ElevenLabs V4
- **Metode:** Manual melalui ElevenLabs V4 Web UI (sesuai `production-guide.md`, `EFFECTSOUND.md`, dan `SKILL.md`).
- **File sumber copy-paste:** `videos/video-007/voice.txt` (116 kata, 1 file kontinu tanpa instruksi SFX).
- **Voice ID / Profil yang direkomendasikan:** Konsisten dengan Video 005–006 (*Afri - Young Social Media Creator* atau narator pria muda Indonesia yang ramah, hangat, dan jernih).
- **Parameter V4 yang disarankan:**
  - Stability: `0.50` (natural, ekspresif, tidak monoton)
  - Similarity Boost: `0.75`
  - Style Exaggeration: `0.00–0.10` (hindari overacting iklan)
  - Speed: `1.00` (natural `~2.30–2.40 kata/detik` -> estimasi durasi `50–53 detik`)
- **Output yang diunggah pemilik proyek:** Simpan sebagai `videos/video-007/public/audio/narration.mp3` (atau unggah file hasil download ElevenLabs ke folder `videos/video-007/` lalu kami sinkronkan).

---

## 2. Arahan Tone, Tempo, dan Emosi per Bagian

| Bagian | Tag V4 | Tone & Emosi | Tempo | Penekanan Kata | Jeda |
|---|---|---|---|---|---|
| Paragraf 1 (Hook) | `[curious]` | Penasaran, akrab, seperti bertanya ke teman | Sedang-ringan | **tersumbat**, **hambar**, **baik-baik saja** | Jeda natural 0.3s sebelum *"Kenapa bisa begitu?"* |
| Paragraf 2 (Premis) | `[thoughtful]` | Reflektif, membuka rahasia sains | Sedikit melambat | **cita rasa**, **bukan cuma kerja lidah** | Jeda 0.4s setelah kalimat |
| Paragraf 3 (Lidah) | *(tanpa tag)* | Informatif, jelas, ritmis saat menyebut daftar | Stabil | **lima rasa dasar**, **umami**, **kuncup pengecap** | Koma pendek terukur antar 5 rasa |
| Paragraf 4 (Retronasal) | *(tanpa tag)* | Mengalir, visual, mengajak membayangkan arah gerak | Stabil | **mengunyah**, **molekul aroma**, **jalur retronasal**, **reseptor penciuman** | Jeda 0.3s sebelum *"Di sana..."* |
| Paragraf 5 (Otak) | *(tanpa tag)* | Menyatu, hangat, membangun rasa takjub | Stabil | **otak menggabungkan**, **satu cita rasa yang kaya** | Jeda 0.4s sebelum kontras |
| Paragraf 6 (Tersumbat) | *(tanpa tag)* | Empatik namun jernih, tegas pada pembedaan fakta | Sedikit menurun di akhir *"jauh lebih datar"* | **pembengkakan dan lendir**, **menghalangi**, **tetap merasakan**, **jauh lebih datar** | Jeda napas 0.4–0.5s sebelum tagline |
| Paragraf 7 (Outro) | `[cheerfully]` | Cerah, ramah, tegas, mudah diingat | Mantap | **SakuSains**, **Kenali Dunia, Pahami Sains!** | Berakhir bersih tanpa potongan |

---

## 3. Panduan Pelafalan (Pronunciation Notes)

- **`umami`**: lafalkan natural `u-ma-mi` (bukan mengeja huruf).
- **`retronasal`**: lafalkan jelas dan mengalir `re-tro-na-sal` (tekanan ringan pada suku kata *-na-*).
- **`reseptor`**: lafalkan `re-sep-tor` dengan huruf *e* pepet/taling natural bahasa Indonesia.
- **`SakuSains`**: lafalkan `Sa-ku-Sains` (jelas pada *Sains*, seperti pada Video 001–004).

---

## 4. Pemeriksaan Tag V4 & Aturan Kebersihan
- Hanya menggunakan 3 audio tag V4 resmi yang terbukti bersih di Video 005–006: `[curious]`, `[thoughtful]`, `[cheerfully]`.
- Tidak menggunakan SSML `<break>`, tidak ada em-dash (`—`), dan tidak ada instruksi SFX lingkungan di dalam `voice.txt`.
- Setelah `narration.mp3` diunggah, audio wajib didengarkan langsung untuk memastikan tidak ada tag `[...]` yang terbaca dan seluruh timing `shots.json` & `SUBTITLES` dikalibrasi ke jeda bicara aktual.
