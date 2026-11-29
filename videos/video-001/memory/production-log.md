# Production Log: Video 001

## 2026-11-29

- **Audit Workspace & Repo:** Ditemukan `gh` perlu `HTTPS_PROXY=""` pada VPS ini agar tidak terblokir `socks5h`. Repo `akaanakbaik/SakuSains` di-clone ke `/root/sakusains/SakuSains`.
- **Dokumentasi Root:** `Brand.md`, `Saku.md`, dan `production-guide.md` dibaca lengkap sebagai sumber kebenaran.
- **Skill Installation:**
  - `antislop` plugin terpasang via `agy plugin install https://github.com/miqdadbadjuber/anti-slop` (6 skills, 2 rules aktif).
  - `claude-animated-shorts` diadaptasi ke `.agents/skills/animated-shorts/` (hanya `SKILL.md`, `README.md`, `LICENSE`, dan skrip QA `short_qa.py`, `sbs_sheet.py`; aset studi privat di `references/` tidak diunggah).
- **Environment:** Node v24.22.2, npm 11.19.1, Python 3.12.3, FFmpeg 6.1.1, `python3-pil` & `python3-numpy` terpasang.
- **Remotion Setup:** Proyek di `videos/video-001/` dengan Remotion 4.0.240, React 18.3.1, Three.js 0.169.0, `@remotion/three` 4.0.240. `tsc --noEmit` lulus tanpa error.
- **Perbaikan Config:** `Config.setAngleBackend` tidak tersedia di Remotion 4.0.240; diganti menjadi `Config.setChromiumOpenGlRenderer("swiftshader")`, lalu disesuaikan ke `"swangle"` untuk dukungan WebGL Three.js headless.
- **Integrasi Audio & Subtitle Final:** MP3 ElevenLabs v4 (`46.76s`) dinormalisasi ke `-16.5 LUFS` (`48 kHz` stereo) di `public/audio/voiceover.mp3`. Seluruh 8 shot disinkronkan ke `1410` frames (`47.000s`), ditambahkan `SubtitleOverlay.tsx` semi-bening di bagian bawah layar, dan dirender ke `render/perkenalan-sakusains-001.mp4` (7.7 MB).
- **CDN & README:** Video final diunggah ke OwsCDN (`https://cdn.owens.my.id/pFFb029x.mp4`) dan didaftarkan di `README.md` root repository.
