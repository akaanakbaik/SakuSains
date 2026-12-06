---
title: "Documentation Audit Video 007"
date: 2026-12-06
tags:
  - sakusains
  - video-007
  - documentation-audit
aliases:
  - Documentation Audit Video 007
status: verified
---

# Audit Dokumentasi Repository — SakuSains Video 007

## 1. Informasi Sinkronisasi GitHub

- **Repository:** `https://github.com/akaanakbaik/SakuSains`
- **Direktori kerja repo:** `/root/sakusains/SakuSains`
- **Branch aktif:** `main`
- **Commit saat sinkronisasi:** `7dcca64` (`docs: add ALUR.md with mandatory spoken tagline closing, audible SFX standards, and SakuSains signature traits (Video 001-006 audit)`)
- **Metode sinkronisasi:** `git fetch origin` + `git pull --ff-only` (hasil: *Already up to date*, tanpa operasi destruktif).
- **Kondisi working tree:** Tidak ada perubahan pada file terlacak; folder untracked lama `videos/video-006/assets/` dibiarkan utuh tanpa disentuh.

---

## 2. Dokumen Global Wajib yang Dibaca Penuh

| File | Relevansi | Penerapan pada Video 007 |
|---|---|---|
| `ALUR.md` | **Kritis (Baru sejak Video 007):** Mewajibkan kalimat penutup terucap di `voice.txt`, level SFX terdengar jelas (`-8` s.d. `-12 dB`), dan ciri khas SakuSains dari audit 001–006. | `voice.txt` ditutup `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`; SFX foley/transisi di-mix terdengar jelas (tidak `-20 dB` seperti Video 006). |
| `Brand.md` | Identitas brand, target audiens, prinsip komunikasi ramah & akurat. | Gaya bahasa percakapan sederhana, menjelaskan istilah *retronasal* dan *umami* tanpa menggurui. |
| `Saku.md` | Spesifikasi permanen karakter Saku (*Identity First, Scene Second*). | Komponen 2D `SakuCharacter.tsx` 100% mengikuti HEX solid `#D9A77F`, `#25272B`, `#252525`, `#F4F4F2`, `#263B59`, bahu membulat, 5 jari, kedipan 4f, tanpa `flipX`. |
| `production-guide.md` | Standar subtitle lower-middle (`bottom: 380–440px`), hybrid 2D+3D, wajib `captionandtag.md`, dan workflow manual ElevenLabs V4. | Subtitle `bottom: 420px`, margin `84px`, maks 2 baris; `captionandtag.md` 6 platform; `voice.txt` manual ElevenLabs V4. |
| `EFFECTSOUND.md` | Standar global sound design, prioritas Freesound API v2, pemeriksaan lisensi CC0/CC BY, target `-16 LUFS` & true peak `<= -1 dBTP`. | Seluruh SFX/foley/ambience dicari via Freesound API v2 dengan audit lisensi dan dicatat di `audio-cues.md` & `asset-register.md`. |
| `SKILL.md` | Standar global v2.0.0 untuk 16 repository skill unik, gerbang `anti-slop` & `taste-skill`, dan keamanan kredensial Pixabay/Freesound. | Seluruh skill diaudit jujur di `skill-audit.md`; kredensial `.env` hanya dibaca di proses lokal tanpa pernah dicetak/dikomit. |
| `README.md` | Daftar resmi Video 001–006 & URL Owens CDN. | Menjaga konsistensi penamaan & pendaftaran video final setelah selesai. |
| `chac/README.md` | Referensi visual `chac/saku.jpg` & pose `SakuCharacter.tsx`. | Digunakan sebagai acuan proporsi dan pose Saku pada Scene 2 dan Scene 7. |
| `.agents/skills/animated-shorts/SKILL.md` & `README.md` | Pipeline Remotion + Three.js, kamera `smootherStep`, `short_qa.py`, pencegahan frame beku. | Diterapkan pada `cameraRig.ts` (`cameraCreep`), `shots.json`, dan verifikasi `short_qa.py`. |

---

## 3. Inventarisasi Seluruh Markdown Repository yang Diperiksa (75/75 File)

Seluruh 75 file `.md` di dalam repository (mengecualikan `node_modules/` dan `.git/`) telah diinventarisasi dan diperiksa:
- **Root & Global (10 file):** `ALUR.md`, `Brand.md`, `Saku.md`, `production-guide.md`, `EFFECTSOUND.md`, `SKILL.md`, `README.md`, `chac/README.md`, `.agents/skills/animated-shorts/SKILL.md`, `.agents/skills/animated-shorts/README.md`.
- **Video 001 (8 file):** `memory/{decisions,production-log,README}.md`, `metadata.md`, `qa-report.md`, `qa/report.md`, `script.md`, `storyboard.md`.
- **Video 002 (11 file):** `captionandtag.md`, `memory/{production-memory,research-memory}.md`, `metadata.md`, `qa-report.md`, `qa/report.md`, `README.md`, `research.md`, `script.md`, `storyboard.md`, `visual-direction.md`.
- **Video 003 (11 file):** `audio-guide.md`, `captionandtag.md`, `memory/{production-memory,research-memory}.md`, `metadata.md`, `qa-report.md`, `qa/report.md`, `research.md`, `script.md`, `storyboard.md`, `visual-direction.md`.
- **Video 004 (14 file):** `audio-guide.md`, `captionandtag.md`, `memory.md`, `memory/{production-memory,research-memory,skill-audit}.md`, `metadata.md`, `qa-report.md`, `qa/report.md`, `README.md`, `research.md`, `script.md`, `storyboard.md`, `visual-direction.md`.
- **Video 005 (13 file):** `asset-register.md`, `captionandtag.md`, `memory.md`, `memory/{production-memory,skill-audit}.md`, `qa-report.md`, `qa/report.md`, `README.md`, `research.md`, `script.md`, `storyboard.md`, `visual-direction.md`, `voice-direction.md`.
- **Video 006 (15 file):** `asset-register.md`, `audio-cues.md`, `captionandtag.md`, `documentation-audit.md`, `memory.md`, `memory/production-memory.md`, `qa-report.md`, `qa/report.md`, `README.md`, `research.md`, `script.md`, `skill-audit.md`, `storyboard.md`, `visual-direction.md`, `voice-direction.md`.

---

## 4. Pelajaran Kunci dari Video 001–006 yang Diterapkan di Video 007

1. **Tagline Wajib Terucap (`ALUR.md`):** Memperbaiki kelalaian Video 005–006 dengan memasukkan `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!` di akhir `voice.txt`.
2. **Level SFX Terdengar Jelas (`ALUR.md`):** Memperbaiki kekurangan Video 006 (SFX terlalu pelan di `-18` s.d. `-22 dB`) dengan menaikkan SFX aksi/transisi ke `-8` s.d. `-12 dB` relatif terhadap narasi.
3. **Geometri 3D Organik Halus & Bebas Z-Fighting (Video 004 & 006):** Menggunakan `SphereGeometry`/`TubeGeometry` berindeks halus (bukan `IcosahedronGeometry`) dan jarak minimal `>= 0.06` unit antar lapisan jaringan 3D di `swangle`.
4. **Framing Komparasi 9:16 & Subtitle Safe Area (Video 002, 004, 006):** Full-bleed `1080×1920`, subtitle `bottom: 420px`, maks 2 baris, Saku di atas rel subtitle tanpa `flipX`, jarak kamera komparasi `z >= 6.25`.
5. **Kepatuhan Kode & Memori (Video 003–006):** Nol em-dash (`—`), nol komentar AI-slop di `src/`, hashtag huruf kecil semua di `captionandtag.md`, memori Obsidian lengkap (`.md` + `.base` + `.canvas`).

---

## 5. Status Lingkungan, API, dan Obsidian

- **Obsidian Vault:** Konsisten dengan Video 004–006, tidak ada vault Obsidian eksternal khusus SakuSains (vault `/root/botwa/migrasi/vault` adalah proyek berbeda dan tidak disentuh). Memori Obsidian SakuSains dikelola langsung di `videos/video-007/memory.md` dan `videos/video-007/memory/` (`production-memory.md`, `deliverables.base`, `production-map.canvas`).
- **Kredensial API (`/root/sakusains/.env`):** `PIXABAY_API_KEY`, `FREESOUND_API_KEY`, `FREESOUND_CLIENT_ID`, dan `FREESOUND_CLIENT_SECRET` tersedia dan terverifikasi aktif (`PIXABAY_HTTP=200`, `FREESOUND_HTTP=200`) tanpa pernah mencetak atau mengekspor secret.
