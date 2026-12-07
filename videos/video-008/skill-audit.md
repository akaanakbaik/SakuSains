---
title: "Skill Audit Video 008"
date: 2026-12-07
tags:
  - sakusains
  - video-008
  - skills-audit
aliases:
  - Skill Audit Video 008
status: active
---

# Audit & Bukti Penerapan Seluruh Skill — SakuSains Video 008

| Skill / Repository | Source / Version Checked | Instructions Read | Concrete Capability Applied | Artifact / Scene Where Applied | Status | Evidence or Reason |
|---|---|---|---|---|---|---|
| `sakusains-global-production-audio-media` (`SKILL.md` + `EFFECTSOUND.md` + `ALUR.md`) | Root repo `main@f0c5122` | Dibaca penuh | Tagline penutup terucap, level SFX jelas (`-8` s.d. `-12 dB`), Pixabay & Freesound API aman `.env` | `voice.txt`, `audio-cues.md`, `asset-register.md`, semua scene | Applied | `PIXABAY_HTTP=200`, `FREESOUND_HTTP=200`, nol secret di repo. |
| 1. `mromidev/claude-animated-shorts` | `.agents/skills/animated-shorts/` | `SKILL.md` & `README.md` | Pipeline short 9:16 2D+3D, `smootherStep` + `cameraCreep`, kedipan 4f, `short_qa.py` | `cameraRig.ts`, `SakuCharacter.tsx`, `shots.json`, QA | Applied | Gerak kamera kontinu deterministik + verifikasi `short_qa.py`. |
| 2. `haidrrrry/claude-remotion-skill` | GitHub `main` | Prinsip Remotion deterministik | Animasi `useCurrentFrame()`, staggered entrance, inspeksi still pra-render | `timeline.ts`, `ScientificHUD.tsx`, QA stills | Applied | Seluruh animasi deterministik + inspeksi 8 still lintas 6 scene. |
| 3. `miqdadbadjuber/anti-slop` | Lokal plugin `antislop` + `antislop-code` | `SKILL.md` & `antislop-code` | R-02 nol em-dash, R-25 kontras WCAG, R-29 palet 3+1, R-31 alasan 1 baris, 0 komentar slop di `src/` | `visual-research.md`, `voice.txt`, seluruh `src/` | Applied | Nol em-dash di teks/subtitle; nol komentar di `src/`. |
| 4. `Leonxlnx/taste-skill` | GitHub `main` | Kurasi visual & hierarki tipografi | Satu fokus per layar, margin aman `84px`, tanpa HUD/orb dekoratif berlebihan | `visual-research.md`, `ScientificHUD.tsx` | Applied | Komposisi bersih, kredit sumber kecil di sudut atas. |
| 5. `kurbitaev/ghost-editor` (`kurbaitaev/ghost-editor`) | GitHub `main` | Pacing reel vertikal & zona caption | Ritme 6 scene padat (`52.5s`), seluruh objek di atas rel subtitle (`bottom: 420px`) | `storyboard.md`, `SubtitleBar.tsx` | Applied | Slug asli `kurbaitaev/ghost-editor`; zona subtitle aman untuk Reels/TikTok/Shorts. |
| 6. `agricidaniel/claude-shorts` | GitHub `main` | Retensi & subtitle short-form | Hook 0–7.2s langsung pada antisipasi bersin; subtitle <=2 baris dengan highlight kata kunci | `script.md`, `SubtitleBar.tsx` | Applied | 14 cue subtitle <=2 baris + pertanyaan alami di penutup. |
| 7. `claudeai-x/threejs-skills` (`CloudAI-X/threejs-skills`) | GitHub `main` | Geometri organik halus, PBR material, lighting 4-titik, `InstancedMesh` | `NasalMucosa3D.tsx` (80 silia + partikel iritan), `TrigeminalReflex3D.tsx` (28 impuls), `SneezeMechanics3D.tsx` (96 partikel turbulen) | `src/three/*.tsx` | Applied | Slug asli `CloudAI-X/threejs-skills`; material lembap biologis & 4-point lighting. |
| 8. `OpenAEC-Foundation/Three.js-Claude-Skill-Package` | Referensi audit repo (README `main` 404) | Stabilitas scene graph & anti z-fighting | `near: 0.12`, `far: 60`, `camera.updateProjectionMatrix()`, `useMemo`, jarak lapisan `>= 0.08`, `depthWrite={false}` | `WorldCanvas3D.tsx`, `NasalMucosa3D.tsx` | Partially applied | URL README `main` 404 saat pemeriksaan langsung; prinsip stabilitas tetap diterapkan penuh. |
| 9. `iart-ai/motion-skills` | Referensi audit repo (README `main` 404) | Workflow *deliver-and-verify* | Ekstraksi still per adegan, inspeksi visual, `ffprobe` & `short_qa.py` | `qa/`, `qa-report.md` | Partially applied | URL README `main` 404 saat pemeriksaan langsung; workflow verifikasi tetap diterapkan penuh. |
| 10. `Barty-Bart/motion-graphics` | GitHub `main` | *One-thread visual journey* & audio cues | Alur satu benang merah: antisipasi nyata -> Saku -> makro mukosa hidung -> saraf trigeminal -> biomekanika bersin -> Saku | `storyboard.md`, `camera-plan.md`, `audio-cues.md` | Applied | Kontinuitas spasial dari makro luar ke dalam tubuh dan kembali ke Saku. |
| 11. `mattypark/Motion-graphics-skill` | GitHub `main` | *Educational Level 3* label ringkas `<= 6–8 kata` | Label anatomi & status 3 fase (*Inspirasi*, *Kompresi*, *Ekspulsi*) | `ScientificHUD.tsx` | Applied | Label pendek terbaca seketika di layar ponsel. |
| 12. `LPengYang/MotionClone` (deduplikasi 1x) | GitHub `main` | Dekomposisi *Global Camera Trajectory* vs *Local Subject Motion* | Kamera global (`cameraRig.ts`) terpisah dari gerak lokal biologis (gelombang silia, impuls saraf, kontraksi diafragma, semburan turbulen) | `cameraRig.ts`, `src/three/*.tsx` | Partially applied | Inferensi difusi CUDA tidak tersedia pada CPU headless; prinsip pemisahan gerak diterapkan penuh secara deterministik. |
| 13. `heygen-com/hyperframes` | GitHub `main` | *Vector Law*, *Seam Craft*, *Captions Overlay* | Full-bleed `1080×1920`, push-in masuk ke mukosa/kompresi, pull-back saat ekspulsi & outro | `SakuSainsVideo008.tsx`, `cameraRig.ts` | Applied | Tidak mengganti Remotion; arah Z & komposisi overlay diterapkan konsisten. |
| 14. `zhuyansen/awesome-claude-video-skills` | GitHub `main` | Checklist QA 4 pilar video terprogram | Verifikasi playback, kontrak durasi/resolusi, keterbacaan teks, dan gerak dinamis | `qa-report.md` | Applied | Diterapkan bersama `short_qa.py` & `ffprobe`. |
| 15. `obsidianmd/obsidian-skills` | GitHub `main` | `obsidian-markdown`, `obsidian-bases`, `json-canvas` | YAML frontmatter, `[[wikilinks]]`, callouts, `memory/deliverables.base`, `memory/production-map.canvas` | `memory.md`, `memory/` | Applied | Memori produksi terstruktur & berkesinambungan dari Video 007. |
| 16. `elevenlabs/skills` | GitHub `main` + Docs V4 | Audio tags V4 selektif, manual Web UI | `voice.txt` bersih (121 kata, 3 tag V4) + `voice-direction.md` tanpa panggilan API berbayar | `voice.txt`, `voice-direction.md` | Applied | Kredit ElevenLabs dihemat penuh khusus narasi manual Web UI. |
