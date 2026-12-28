---
title: "Production Memory Detail: Video 012 (Gate 1)"
date: 2026-12-28
tags:
  - sakusains
  - video-012
  - memory
  - gate-1
status: gate-1-complete-awaiting-tts
---

# Catatan Memori & Keputusan Kunci: Video 012 (Gerbang 1)

## 1. Keputusan Utama Gerbang 1
- **Two-Gate Hard Boundary:** Gerbang 1 berhenti bersih pada dokumentasi + `voice.txt` + sinkronisasi GitHub. Tidak ada `package.json`, source code animasi, unduhan aset, atau render yang dimulai sebelum audio MP3 ElevenLabs V4 dikirim pengguna.
- **Override Durasi:** Directive Video 012 menetapkan **tepat `60,000 detik` (`durationInFrames = 2700 @ 45 FPS`)**, meng-override default `50–55s` pada `ALUR.md`/`SKILL.md` (selaras dengan klausa fleksibilitas `Brand.md`).
- **Audit Skill Diperluas (36 -> 39 Repo):** 3 kandidat berkembang diaudit langsung dari GitHub: `Leonxlnx/cinetic` (`07e41b240a`, MIT), `TiElixir/blender-anything` (`04adc9f149`, MIT), dan `doorlessai/explainer-video` (`342e7a0d4e`, MIT). Prinsip terbaiknya diadopsi tanpa menyalin aset/gaya khas kreator lain.
- **Konsep Terpilih:** *Opsi A: Panci Presto Terkecil di Dunia*, dilengkapi twist akustik resonansi uap (~6 ms pasca-retakan kedua, Virot & Ponomarenko 2015) serta alasan singkat biji gagal meletup.
- **Kalibrasi `voice.txt`:** `124 kata lisan` + 6 Audio Tags ElevenLabs V4 + 0 SSML `<break>` + 0 em-dash, diakhiri tagline wajib `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`. Berdasarkan laju empiris `Afri` (`2.29–2.45 w/s` di V008–V011), estimasi bicara `~52.5–55.5s` dengan ruang napas SFX `~4.5–7.5s` untuk mendarat tepat di `60,000s`.

## 2. Catatan Penting untuk Gerbang 2
- Gunakan **pelajaran teknis V011**: integer `540×960` (`2×`) benchmark-first, `RoomEnvironment` PMREM IBL, `visible` toggling, `LeaderCallout` backing gelap, `<Sequence>` untuk tiap klip footage nyata, Lottie v5 dengan `ty:"gr"+ty:"tr"+e/i/o` + `useLayoutEffect` + `delayRender`, 2-pass `loudnorm`, inspeksi `audio-spectrogram.png`, dan jalankan `short_qa.py` di luar `MemoryHigh=1800M`.
- Perhatikan ram VPS tersedia saat ini (`~1.9 GiB` karena 11 container Docker aktif) dan disk kosong (`87G`).
- Selaraskan **seluruh** dokumen perencanaan (`storyboard.md`, `audio-cues.md`, `asset-register.md`, `voice-direction.md`) ke durasi aktual MP3 TTS pasca-segmentasi agar tidak mengulang ketidaksinkronan status seperti V002–V011.
- Jangan lupa tahap akhir Gerbang 2: upload MP4 final ke OwsCDN (`SKILL.md` Bagian 11, `expire=never`), verifikasi `HEAD`, dan perbarui root `README.md`.
