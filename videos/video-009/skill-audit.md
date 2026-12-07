---
title: "Skill Audit Video 009"
date: 2026-12-07
tags:
  - sakusains
  - video-009
  - skills-audit
aliases:
  - Skill Audit Video 009
status: active
---

# Audit Skill, API, dan Tool Lingkungan Kerja SakuSains Video 009

## 1. Audit Lingkungan, API, dan Tool Terpasang
- **Node.js & npm:** `v24.22.2` / `11.19.1` (mendukung Remotion `4.0.240`, Three.js `0.169.0`, `@remotion/three`, `@react-three/fiber`).
- **FFmpeg & FFprobe:** `6.1.1` (tersedia penuh untuk `silencedetect`, `ebur128`, `astats`, segmentasi audio, mixing multi-track, normalisasi LUFS, dan verifikasi metadata BT.709).
- **Python 3:** `3.12.3` dengan `PIL` (Pillow) dan `numpy` aktif untuk `short_qa.py` dan `sbs_sheet.py`.
- **Speech-to-Text / Forced Alignment Lokal:** `whisper`, `faster-whisper`, `aeneas`, `librosa`, `pydub` belum terpasang di lingkungan VPS. Strategi fallback yang akurat dan legal: gunakan `ffmpeg silencedetect` + analisis energi/durasi `ffprobe` + audit dengar langsung saat file MP3 ElevenLabs V4 tersedia.
- **Konfigurasi API & Keamanan (`.env` di `/root/sakusains/.env`, di luar repo Git):**
  - `PIXABAY_API_KEY`: Terkonfigurasi dan teruji aktif (`PIXABAY_HTTP=200`). Digunakan hanya untuk pencarian foto dan video berlisensi.
  - `FREESOUND_API_KEY`: Terkonfigurasi dan teruji aktif (`FREESOUND_HTTP=200`). Digunakan untuk pencarian SFX, foley, ambience, dan musik berlisensi (HQ preview via token header, tanpa menampilkan secret di log/dokumen/repo).
  - Tidak ada secret atau file `.env` di dalam repository `/root/sakusains/SakuSains`.

## 2. Matriks Kepatuhan Skill Wajib (`SKILL.md`)

| Skill / Repository | Source / Version Checked | Instructions Read | Concrete Capability Applied | Artifact / Scene Where Applied | Status | Evidence or Reason |
|---|---|---|---|---|---|---|
| `sakusains-global-production-audio-media` (`SKILL.md` + `EFFECTSOUND.md` + `ALUR.md`) | Root repo `main@8b6ee02` | Dibaca penuh | Tagline penutup terucap, level SFX jelas (`-8` s.d. `-12 dB`), Pixabay & Freesound API aman `.env` | `voice.txt`, `audio-cues.md`, `asset-register.md`, semua scene | Applied | `PIXABAY_HTTP=200`, `FREESOUND_HTTP=200`, nol secret di repo. |
| 1. `mromidev/claude-animated-shorts` | `.agents/skills/animated-shorts/` | `SKILL.md` dibaca penuh | Pipeline short 9:16 2D+3D, `smootherStep` + `cameraCreep`, kedipan 4f, `short_qa.py` | `cameraRig.ts`, `SakuCharacter.tsx`, `shots.json`, QA | Applied | Gerak kamera kontinu deterministik + verifikasi `short_qa.py`. |
| 2. `haidrrrry/claude-remotion-skill` | Prinsip Remotion 4.0 deterministik | Diterapkan penuh | Animasi `useCurrentFrame()`, staggered entrance, inspeksi still pra-render | `timeline.ts`, `ScientificHUD.tsx`, `qa/` | Applied | Seluruh animasi deterministik berbasis frame + inspeksi still per adegan. |
| 3. `miqdadbadjuber/anti-slop` | Plugin lokal `antislop`, `antislop-code`, `antislop-copywriting` | Dibaca penuh (`SKILL.md` x3) | R-02 nol em-dash, R-25 kontras WCAG, R-29 palet terkendali, R-31 alasan 1 baris, 0 komentar slop di `src/` | `visual-research.md`, `voice.txt`, seluruh `src/` | Applied | Nol em-dash pada copy/subtitle; nol komentar AI-slop di `src/`. |
| 4. `Leonxlnx/taste-skill` | Referensi standar Video 008 | Prinsip hierarki & kurasi visual | Satu fokus ilmiah per adegan, margin aman `84px`, tanpa HUD/glow dekoratif berlebihan | `visual-research.md`, `ScientificHUD.tsx` | Applied | Komposisi bersih, kredit sumber kecil terbaca di sudut atas. |
| 5. `kurbitaev/ghost-editor` (`kurbaitaev/ghost-editor`) | Referensi standar Video 008 | Pacing reel vertikal & zona caption | Ritme 5 adegan utama (`52.0s`), seluruh elemen penting di atas rel subtitle (`bottom: 420px`) | `storyboard.md`, `SubtitleBar.tsx` | Applied | Zona subtitle aman UI TikTok/Reels/Shorts. |
| 6. `agricidaniel/claude-shorts` | Referensi standar Video 008 | Retensi hook & subtitle ringkas | Hook langsung pada detik 0-6 (luka kertas di jari); subtitle maks 2 baris + highlight kata kunci | `voice.txt`, `SubtitleBar.tsx` | Applied | 13 cue subtitle <= 2 baris + pertanyaan interaktif alami di penutup. |
| 7. `claudeai-x/threejs-skills` (`CloudAI-X/threejs-skills`) | Three.js `0.169.0` + `@remotion/three` | PBR material biologis, 4-point lighting, `InstancedMesh` | `Hemostasis3D.tsx`, `Inflammation3D.tsx`, `Proliferation3D.tsx` | `src/three/*.tsx` | Applied | Material jaringan organik lembap, trombosit, fibrin, neutrofil, makrofag, fibroblas, kolagen, dan keratinosit 3D. |
| 8. `OpenAEC-Foundation/Three.js-Claude-Skill-Package` | Prinsip stabilitas scene graph | Anti z-fighting & `useMemo` | `near: 0.12`, `far: 60`, jarak lapisan jaringan `>= 0.08`, `depthWrite={false}` untuk lapisan transparan | `WorldCanvas3D.tsx`, `src/three/*.tsx` | Partially applied | URL README repo sebelumnya 404 pada audit repo; seluruh prinsip stabilitas 3D diterapkan penuh. |
| 9. `iart-ai/motion-skills` | Workflow *deliver-and-verify* | Inspeksi still & metadata | Render still lintas semua adegan, inspeksi visual langsung, `ffprobe` & `short_qa.py` | `qa/`, `qa-report.md` | Partially applied | URL README repo sebelumnya 404; workflow verifikasi visual diterapkan penuh. |
| 10. `Barty-Bart/motion-graphics` | *One-thread visual journey* | Kontinuitas spasial makro ke mikro | Alur kontinu: jari/kertas nyata -> selam ke pembuluh darah -> fase inflamasi & keropeng -> proliferasi kolagen & keratinosit -> kulit sembuh + Saku | `storyboard.md`, `cameraRig.ts` | Applied | Penonton selalu menjaga orientasi ruang lapisan kulit (epidermis -> dermis -> permukaan). |
| 11. `mattypark/Motion-graphics-skill` | *Educational Level 3* | Label anatomi ringkas <= 6 kata | Label tahapan (Hemostasis, Inflamasi, Proliferasi & Remodeling) + penunjuk lapisan kulit | `ScientificHUD.tsx` | Applied | Label pendek terbaca seketika pada layar smartphone. |
| 12. `LPengYang/MotionClone` (deduplikasi 1x) | Prinsip pemisahan gerak | *Global Camera Trajectory* vs *Local Subject Motion* | Kamera global (`cameraRig.ts`) terpisah dari aliran eritrosit/trombosit, migrasi sel imun, dan penutupan keratinosit | `cameraRig.ts`, `src/three/*.tsx` | Partially applied | Inferensi difusi CUDA tidak tersedia pada CPU headless; pemisahan gerak diterapkan deterministik. |
| 13. `heygen-com/hyperframes` | *Vector Law* & *Seam Craft* | Full-bleed `1080x1920`, push-in & pull-back | Push-in saat menyelam ke luka, pull-back saat kembali ke kulit sembuh & Saku | `SakuSainsVideo009.tsx`, `cameraRig.ts` | Applied | Tetap memakai Remotion tanpa render pipeline tandingan. |
| 14. `zhuyansen/awesome-claude-video-skills` | QA 4 pilar video terprogram | Playback, kontrak durasi/resolusi, keterbacaan teks, gerak dinamis | `qa-report.md` + `short_qa.py` | `qa-report.md` | Applied | Diverifikasi melalui `short_qa.py`, `ffprobe`, dan inspeksi still. |
| 15. `obsidianmd/obsidian-skills` | Standar Obsidian vault episode | YAML frontmatter, `[[wikilinks]]`, callouts, Bases, Canvas | `memory.md`, `memory/production-memory.md`, `memory/deliverables.base`, `memory/production-map.canvas` | `memory.md`, `memory/` | Applied | Kesinambungan memori terstruktur dari Video 008. |
| 16. `elevenlabs/skills` | Workflow ElevenLabs V4 manual | Audio tags V4 selektif, hemat kredit | `voice.txt` bersih (118 kata, 3 tag V4) + `voice-direction.md`, tanpa panggilan API berbayar | `voice.txt`, `voice-direction.md` | Applied | Narasi menunggu upload manual ElevenLabs V4 oleh pemilik proyek. |
