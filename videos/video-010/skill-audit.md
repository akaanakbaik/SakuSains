---
title: "Skill Audit Video 010"
date: 2026-12-07
tags:
  - sakusains
  - video-010
  - skills-audit
aliases:
  - Skill Audit Video 010
status: active
---

# Audit Skill, API, dan Tool Lingkungan Kerja SakuSains Video 010

## 1. Audit Lingkungan, API, dan Software Terpasang
- **Node.js & npm:** `v24.22.2` / `npm` aktif (mendukung Remotion `4.0.240`, Three.js `0.169.0`, `@remotion/three`, `@react-three/fiber`).
- **Browser Headless:** `/usr/bin/google-chrome` terpasang; Remotion dikonfigurasi dengan `Config.setChromiumOpenGlRenderer("swangle")` dan `concurrency=2` agar stabil pada VPS CPU 4 core / RAM 7.8 GiB (3.4 GiB tersedia) dan disk 93 GB bebas.
- **FFmpeg & FFprobe:** `6.1.1-3ubuntu5` (tersedia penuh untuk `silencedetect`, `ebur128`, `astats`, segmentasi audio, mixing multi-track, normalisasi LUFS, dan verifikasi metadata `45 FPS` / `BT.709` / `yuv420p` / `AAC LC 48 kHz`).
- **Python 3:** `3.12.3` dengan `numpy`, `PIL` (Pillow), dan `requests` terpasang (mendukung `short_qa.py` dan `sbs_sheet.py`).
- **Speech-to-Text / Forced Alignment / VAD Lokal:** `whisper`, `faster_whisper`, `webrtcvad`, `librosa`, `scipy`, `pydub`, `soundfile`, `mutagen` tidak terpasang di lingkungan VPS. Strategi fallback yang jujur dan presisi saat MP3 ElevenLabs V4 tersedia: gunakan `ffmpeg silencedetect`, analisis energi/durasi `ffprobe`, segmentasi berbasis jeda frasa (`narration-segments.json`), serta inspeksi langsung audio.
- **Konfigurasi API & Keamanan (`.env` di `/root/sakusains/.env`, di luar repo Git):**
  - `PIXABAY_API_KEY`: Terkonfigurasi dan teruji live (`PIXABAY_IMG: HTTP 200` dengan 6.070 hasil bawang; `PIXABAY_VID: HTTP 200` dengan 83 video bawang).
  - `FREESOUND_API_KEY`: Terkonfigurasi dan teruji live (`FREESOUND: HTTP 200` dengan 64 hasil suara pisau/sayuran).
  - `FREESOUND_CLIENT_ID` & `FREESOUND_CLIENT_SECRET`: Terkonfigurasi di `.env` (tidak digunakan untuk OAuth kecuali unduhan original benar-benar diperlukan; pencarian dan HQ preview memakai `Authorization: Token`).
  - Tidak ada secret, token, atau file `.env` yang ditampilkan di log atau masuk ke repository Git.

## 2. Matriks Kepatuhan Skill Wajib (`SKILL.md`)

| Skill / Repository | Source / Version Checked | Instructions Read | Concrete Capability Applied | Artifact / Scene Where Applied | Status | Evidence or Reason |
|---|---|---|---|---|---|---|
| `sakusains-global-production-audio-media` (`SKILL.md` + `EFFECTSOUND.md` + `ALUR.md`) | Root repo `main@90444f3` | Dibaca penuh | Tagline penutup wajib terucap, 7 lapisan audio jelas (`-8` s.d. `-12 dB`), Pixabay & Freesound API aman `.env` | `voice.txt`, `audio-cues.md`, `asset-register.md`, semua scene | Applied | `PIXABAY_IMG/VID=200`, `FREESOUND=200`, nol secret di repo. |
| 1. `mromidev/claude-animated-shorts` | `.agents/skills/animated-shorts/` | `SKILL.md` dibaca penuh | Pipeline short 9:16 2D+3D, `smootherStep` + `cameraCreep`, kedipan natural, `short_qa.py` | `cameraRig.ts`, `SakuCharacter.tsx`, `shots.json`, QA | Applied | Gerak kamera kontinu 45 FPS + verifikasi `short_qa.py`. |
| 2. `haidrrrry/claude-remotion-skill` | Prinsip Remotion `4.0.240` deterministik | Diterapkan penuh | Animasi `useCurrentFrame()` pada 45 FPS, `Sequence`, staggered entrance, inspeksi still pra-render | `timeline.ts`, `ScientificHUD.tsx`, `qa/` | Applied | Seluruh animasi deterministik berbasis frame 45 FPS + inspeksi still per adegan. |
| 3. `miqdadbadjuber/anti-slop` | Plugin lokal `/root/.gemini/config/plugins/antislop/skills/antislop/SKILL.md` | Dibaca penuh | R-02 nol em-dash, R-25 kontras WCAG, R-29 palet terkendali, R-31 alasan 1 baris, nol komentar slop di `src/` | `visual-research.md`, `voice.txt`, seluruh `src/` | Applied | Nol em-dash pada copy/subtitle/HUD; nol komentar AI-slop di `src/`. |
| 4. `Leonxlnx/taste-skill` | Standar kurasi visual SakuSains | Prinsip hierarki, ruang napas & restraint | Satu fokus ilmiah per adegan, margin aman `84px`, tanpa glow/HUD dekoratif berlebihan | `visual-research.md`, `ScientificHUD.tsx` | Applied | Komposisi bersih, kredit sumber kecil terbaca di sudut atas. |
| 5. `kurbitaev/ghost-editor` | Standar pacing reel vertikal | Ritme 6 adegan (<= 57 detik) & zona caption | Seluruh fokus visual utama ditempatkan di atas rel subtitle (`bottom: 420px`) | `storyboard.md`, `SubtitleBar.tsx` | Applied | Zona subtitle aman dari UI TikTok/Reels/Shorts. |
| 6. `agricidaniel/claude-shorts` | Standar retensi short-form | Hook langsung detik 0-6 + subtitle <= 2 baris | Hook memotong bawang dan mata berair langsung di frame 0; subtitle ringkas dengan highlight kata kunci | `voice.txt`, `SubtitleBar.tsx` | Applied | Subtitle <= 2 baris + kalimat penutup interaktif alami. |
| 7. `claudeai-x/threejs-skills` | Three.js `0.169.0` + `@remotion/three` | PBR material biologis/botanis, 4-point lighting, `InstancedMesh`, geometri molekuler | `OnionCell3D.tsx`, `BiochemReaction3D.tsx`, `EyeAnatomy3D.tsx`, `LacrimalReflex3D.tsx` | `src/three/*.tsx` | Applied | Material lapisan bawang lembap, dinding sel tumbuhan, molekul C3H6OS akurat, kornea transparan, iris, saraf trigeminal & kelenjar lakrimal. |
| 8. `OpenAEC-Foundation/Three.js-Claude-Skill-Package` | Prinsip stabilitas scene graph 3D | Anti z-fighting, `useMemo`, `near/far` ketat | `near: 0.12`, `far: 60`, jarak lapisan kornea/iris/tear film `>= 0.06`, `depthWrite={false}` untuk lapisan transparan | `WorldCanvas3D.tsx`, `src/three/*.tsx` | Partially applied | URL repo eksternal sebelumnya tidak tersedia; seluruh prinsip stabilitas scene graph diterapkan penuh. |
| 9. `iart-ai/motion-skills` | Workflow *deliver-and-verify* | Inspeksi still & metadata per adegan | Render still lintas seluruh adegan, inspeksi visual langsung, `ffprobe` & `short_qa.py` | `qa/`, `qa-report.md` | Partially applied | Workflow verifikasi still & metadata diterapkan penuh. |
| 10. `Barty-Bart/motion-graphics` | *One-thread visual journey* | Kontinuitas spasial makro -> mikro -> anatomi | Perjalanan kontinu: bawang dipotong -> sel bawang pecah -> reaksi alliinase + LFS -> molekul terbang ke kornea -> saraf trigeminal -> kelenjar lakrimal -> mata berair | `storyboard.md`, `cameraRig.ts` | Applied | Orientasi ruang penonton terjaga mulus dari dapur hingga refleks air mata. |
| 11. `mattypark/Motion-graphics-skill` | *Educational Level 3* | Label anatomi & kimia ringkas <= 6 kata | Label bersih untuk *Alliinase*, *LFS*, *syn-propanethial-S-oxide*, *Kornea & TRPA1*, *Saraf Trigeminal*, *Kelenjar Lakrimal* | `ScientificHUD.tsx` | Applied | Label pendek terbaca seketika pada layar ponsel. |
| 12. `LPengYang/MotionClone` (deduplikasi 1x) | Prinsip pemisahan gerak | *Global Camera Trajectory* vs *Local Subject Motion* | Lintasan kamera global (`cameraRig.ts`) terpisah dari gerak difusi molekul, pulsa impuls saraf, dan tetesan air mata | `cameraRig.ts`, `src/three/*.tsx` | Partially applied | Inferensi difusi CUDA tidak tersedia pada CPU headless; pemisahan gerak diterapkan deterministik berbasis frame 45 FPS. |
| 13. `heygen-com/hyperframes` | *Vector Law* & *Seam Craft* | Full-bleed `1080x1920`, push-in & pull-back | Push-in saat menembus sel bawang, tracking saat molekul terbang, pull-back menuju wajah & Saku | `SakuSainsVideo010.tsx`, `cameraRig.ts` | Applied | Tetap memakai Remotion tanpa pipeline render tandingan. |
| 14. `zhuyansen/awesome-claude-video-skills` | QA 4 pilar video terprogram | Playback, kontrak 45 FPS/resolusi/durasi, keterbacaan teks, gerak dinamis | `qa-report.md` + `short_qa.py` | `qa-report.md` | Applied | Diverifikasi melalui `short_qa.py`, `ffprobe`, dan inspeksi still. |
| 15. `obsidianmd/obsidian-skills` | Standar Obsidian memori episode | YAML frontmatter, `[[wikilinks]]`, callouts, Bases, Canvas | `memory.md`, `memory/production-memory.md`, `memory/deliverables.base`, `memory/production-map.canvas` | `memory.md`, `memory/` | Applied | Kesinambungan memori terstruktur dari Video 008-009. |
| 16. `elevenlabs/skills` | Workflow ElevenLabs V4 manual | Audio tags V4 selektif, hemat kredit | `voice.txt` bersih (termasuk tagline penutup wajib) + `voice-direction.md`, tanpa panggilan API berbayar | `voice.txt`, `voice-direction.md` | Applied | Menunggu upload manual MP3 ElevenLabs V4 dari pemilik proyek sebelum render final. |
