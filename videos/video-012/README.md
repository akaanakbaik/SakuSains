# SakuSains Video 012

**Judul Utama:** Kenapa Jagung Bisa Meledak Menjadi Popcorn?
**Tagline:** SakuSains. Kenali Dunia, Pahami Sains!
**Format Target:** `1080 × 1920` (`9:16`), **`45 FPS` native**, **tepat `60,000 detik` (`2.700 frame`)**, Remotion + Three.js, ElevenLabs V4 (Indonesia).
**Status Saat Ini:** **GERBANG 1 SELESAI (Menunggu TTS ElevenLabs V4 dari Pemilik Proyek).** Belum ada source code animasi, instalasi paket, unduhan aset, atau render yang dimulai.

## Dokumen Gerbang 1
- [mapping-report.md](mapping-report.md) - Pemetaan repo, inventarisasi 155 `.md` episode + global/web/skill, resolusi konflik, & audit VPS
- [skill-audit.md](skill-audit.md) - Audit jujur 39 repositori skill unik (22 baru, 15 lama, ElevenLabs, & 3 kandidat berkembang) + kepatuhan lisensi
- [research-notes.md](research-notes.md) - Riset ilmiah fisika popcorn (*Hoseney 1983*, *Virot & Ponomarenko 2015*, *Exploratorium*, *Purdue Extension*)
- [video-blueprint.md](video-blueprint.md) - Konsep final, art direction, 2D/3D/kamera/footage, arsitektur kode, VPS safety, & QA plan
- [storyboard.md](storyboard.md) - Storyboard 7 segmen (`00.00–60.00s` / `f0–2700 @ 45 FPS`, pra-TTS)
- [audio-cues.md](audio-cues.md) - Rencana 6 bus soundscape & 13 cue terpisah (pra-TTS)
- [asset-register.md](asset-register.md) - Rencana aset & kepatuhan lisensi ketat (0 aset eksternal diunduh di Gerbang 1)
- [voice.txt](voice.txt) - Naskah final bersih siap salin ke ElevenLabs V4 (**124 kata lisan**, 6 Audio Tags, 0 SSML `<break>`, 0 em-dash)
- [voice-direction.md](voice-direction.md) - Panduan suara, pengaturan V4, ringkasan tag, pelafalan, & instruksi upload MP3
- [memory.md](memory.md) - Indeks memori Obsidian episode Video 012

## Langkah Berikutnya (Menunggu Izin Pengguna untuk Gerbang 2)
1. Buat TTS manual di ElevenLabs V4 Web UI menggunakan [voice.txt](voice.txt).
2. Unggah/simpan MP3 asli ke `videos/video-012/assets/audio/source/narration-original.mp3` dan beri tahu bahwa TTS sudah selesai.
3. Gerbang 2 (analisis TTS, penguncian timeline 60,000s, source code Remotion + Three.js, sourcing aset, sound design, render bertahap, QA, OwsCDN, & update README) baru dimulai setelah audio tersedia dan disetujui.
