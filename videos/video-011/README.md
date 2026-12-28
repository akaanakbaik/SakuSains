# SakuSains Video 011

**Judul:** Kenapa Sabun Bisa Menghilangkan Minyak, Padahal Air dan Minyak Tidak Bisa Bercampur?
**Tagline:** SakuSains. Kenali Dunia, Pahami Sains!
**Format:** `1080 × 1920` (9:16), **`45 FPS` native**, **`52.000 detik`** (`2.340 frame`), `H.264 High L4.0`, `CRF 16`, `yuv420p`, `BT.709`, `AAC LC 48 kHz Stereo`, **`-16.3 LUFS`**, Peak **`-1.4 dBFS`**.
**Status:** **FINAL QA PASSED & UPLOADED TO OWSCDN** - [https://cdn.owens.my.id/2klyxLjM.mp4](https://cdn.owens.my.id/2klyxLjM.mp4) (`HTTP/2 200`, `29,919,303 bytes` / `28.5 MB`, `expire=never`, lokal: `output/kenapa-sabun-hilangkan-minyak-011.mp4`, siap cek dengar fisik & upload 6 platform).

## Dokumen Episode
- [research.md](research.md) — Riset kimia fisik & akademik (PubChem, OpenStax, IUPAC, Rosen, Israelachvili)
- [visual-research.md](visual-research.md) — Palet warna, tipografi, subtitle safe zone, PBR/IBL, anti-slop R-31
- [storyboard.md](storyboard.md) — Alur visual 7 shot hybrid (`Real Footage × 3D × 2D × Lottie`)
- [shotlist.md](shotlist.md) — Koreografi kamera deterministik `45 FPS`
- [voice.txt](voice.txt) — Naskah bersih ElevenLabs V4 (`118 kata`, tagline wajib terucap)
- [voice-direction.md](voice-direction.md) — Arahan emosi, pelafalan istilah, & tag V4
- [audio-cues.md](audio-cues.md) — Cue sheet 10 layer dengan label non-literal eksplisit
- [audio-mix-report.md](audio-mix-report.md) — Laporan audio & mastering Stage 2 Final (`-16.2 LUFS` mix / `-16.3 LUFS` MP4, Peak `-1.4 dBFS`, spectrogram)
- [asset-register.md](asset-register.md) — Sumber, ID, lisensi, dan atribusi Pixabay + Freesound
- [skill-audit.md](skill-audit.md) — Audit jujur 22 skill baru + 15 skill lama + ElevenLabs
- [qa-report.md](qa-report.md) — Audit QA 15 poin, log polish visual, `ffprobe`, & `short_qa.py`
- [production-report.md](production-report.md) — Ringkasan upgrade vs Video 001–010 & panduan Stage 2
- [publishing-kit.md](publishing-kit.md) & [captionandtag.md](captionandtag.md) — Materi publikasi 6 platform
- [memory.md](memory.md) — Indeks memori Obsidian episode

## Cara Reproduksi / Render Ulang Stage 2 (Opsional)
Stage 2 sudah selesai dan video final sudah diunggah ke OwsCDN (`https://cdn.owens.my.id/2klyxLjM.mp4`). Perintah berikut hanya diperlukan untuk reproduksi atau render ulang:
```bash
# 1. Simpan MP3 asli ElevenLabs V4 (hasil copy dari voice.txt) ke:
#    assets/audio/source/narration-original.mp3

# 2. Jalankan pipeline audio Stage 2 (segmentasi, sidechain ducking, 2-pass loudnorm, spectrogram)
npm run audio:master

# 3. Render final CPU-safe 45 FPS
npm run render:final

# 4. Jalankan QA frame-by-frame
npm run qa:final
```
