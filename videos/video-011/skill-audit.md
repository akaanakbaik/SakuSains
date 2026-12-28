---
title: "Skill Audit & Compliance Matrix — Video 011"
date: 2026-12-28
tags:
  - sakusains
  - video-011
  - skill-audit
status: verified
---

# Audit Kepatuhan Skill Lengkap — Video 011

> **Prinsip Kejujuran:** Skill hanya diberi status **Applied** apabila instruksinya benar-benar dibaca dan diterapkan pada artefak Video 011 dengan bukti nyata. Skill yang tidak dapat diakses (404), dibatasi lisensi (CC BY-NC / All Rights Reserved / wajib watermark pihak ketiga), atau membutuhkan runtime tidak tersedia di VPS dicatat jujur tanpa klaim palsu.
> Lihat detail HEAD commit dan lisensi lengkap di [../../skill-registry.md](../../skill-registry.md).

---

## 1. Skill Baru (23 Entri / 21 Repositori GitHub Unik)

| No | Repository / Skill | Status | Instruksi Dibaca / Audit | Penerapan Nyata / Alasan Jujur |
|---:|---|---|---|---|
| 1 | `remotion-dev/skills` (`.agents/skills/remotion-skills/`) | **Applied** | `remotion-best-practices/SKILL.md` | Arsitektur komposisi 45 FPS (`DURATION_FRAMES = 2385`), `OffthreadVideo`, static asset bundling, & render CLI CPU-safe |
| 2 | `motiondivision/motion` | **Not relevant** | Audit README & lisensi MIT | Sengaja tidak dicampur bersama GSAP pada elemen yang sama agar bebas konflik timeline |
| 3 | `PandhuWibowo/asia-3d-assets` | **Not relevant** | Audit README & lisensi CC BY 4.0 | Fokus Video 011 adalah kimia mikroskopis & cuci tangan nyata; tidak butuh properti bangunan Asia |
| 4 | `fxrnands/kisalora-animation` | **Blocked** | Audit `LICENSE` penuh (`Kisalora v1.0`) | Lisensi mewajibkan tanda `"KISALORA ANIMATION"` pada properti film & melarang redistribusi; bertentangan dengan identitas SakuSains tanpa branding pihak ketiga |
| 5 | `airbnb/lottie-web` | **Applied** | Terpasang sebagai npm `lottie-web` | `src/components/LottieAccent.tsx` men-scrub `public/lottie/clean-bubbles.json` secara deterministik (`goToAndStop`, renderer SVG) pada S5B & S7 |
| 6 | `Imbad0202/academic-research-skills` | **Blocked** | Audit `LICENSE` penuh (**CC BY-NC 4.0**) | Pembatasan non-komersial; tidak dipasang. Digantikan riset akademik independen di `research.md` (PubChem, OpenStax, IUPAC, Rosen, Israelachvili) |
| 7 | `zainalsalamun/naltech-motion-skills` | **Applied** | `SKILL.md` dibaca penuh | Anti-AI-slop editorial palette, safe zone `9:16` (`y >= 220`, caption aman rail kanan/bawah), deterministic time driving |
| 8 | `KikiProjecto/nile-animator` | **Partially applied** | Audit README & `SKILL.md` | Diadopsi prinsip *graphics quality contract*; tidak dipasang penuh karena tidak ada file `LICENSE` di root & tidak ada binary Blender |
| 9 | `NiazMorshed2007/reanimate` | **Not relevant** | Audit README (MIT) | Tidak dipasang; evaluasi gerak dilakukan langsung melalui `short_qa.py` & inspeksi contact sheets |
| 10 | `KodekaTeam/superior-skills` | **Applied** | `superior-architecture/SKILL.md` | Pemisahan tanggung jawab modul (`src/three/`, `src/diagrams/`, `src/components/`, `src/camera/`, `scripts/master_audio.py`) & code hygiene |
| 11 | `remotion-dev/skills` (duplikat #1) | **Deduplicated** | Lihat entri #1 | Tidak diinstal dua kali |
| 12 | `greensock/gsap-skills` | **Applied** | `gsap-timeline/SKILL.md` & npm `gsap` | `gsap.parseEase("power3.out" / "power2.inOut" / "back.out(1.4)")` dipakai deterministik di `src/timeline.ts`, `cameraRig.ts`, `ScienceDiagrams.tsx`, `SubtitleBar.tsx` |
| 13 | `LottieFiles/motion-design-skill` | **Applied** | `motion-design/SKILL.md` | 3 pilar motion (Emotional Intent, Visual Narrative, Motion Craft), anticipation/follow-through & secondary coat sway pada `SakuCharacter.tsx` |
| 14 | `EL4CTEO/blender-skills` | **Partially applied** | Audit 28 `SKILL.md` terpasang | Binary `blender` tidak terpasang di VPS; prinsip PBR lookdev, roughness/bump, dan framing kamera diterapkan langsung di Three.js |
| 15 | `anthropics/skills/algorithmic-art` | **Applied** | `SKILL.md` terpasang | Seeded procedural RNG deterministik (`seeded(n)`) untuk tekstur pori kulit & riak minyak di `src/three/proceduralTextures.ts` |
| 16 | `anthropics/skills/canvas-design` | **Applied** | `SKILL.md` terpasang | Ruang napas, hierarki komposisi visual, dan perancangan `BeforeAfterComparison` di Shot 6 |
| 17 | `nilbuild/developer-roadmap` | **Not relevant** | Audit repo (bukan tool video) | Referensi pembelajaran umum di luar pipeline produksi Video 011 |
| 18 | `dmtrKovalenko/fframes` | **Blocked** | Audit README (MIT) | `cargo`/`rustc` tidak terpasang di VPS; tetap memakai Remotion |
| 19 | `Moh4696/open-3d-skills` | **Applied** | `threejs-scene/SKILL.md` | `RoomEnvironment` PMREM IBL, `ACESFilmicToneMapping`, soft shadow map, depth fog, `CanvasTexture` prosedural, & distribusi Fibonacci 3D |
| 20 | `openfilm/openfilm` | **Blocked** | Audit README (MIT) | Runtime desktop/GUI tidak tersedia di Linux VPS headless |
| 21 | `ffroliva/gflow-cli` | **Blocked** | Audit README (MIT) | Membutuhkan akun, autentikasi, dan persetujuan kuota/biaya Google Flow eksternal |
| 22 | `artemnovitckii/claude-animation-skills` | **Applied** | `kurzgesagt/SKILL.md` | Satu ide jelas per shot, fakta kimia terverifikasi tanpa teks paragraf di layar, label ringkas |
| 23 | `mromidev/claude-animated-shorts` | **Applied** | `.agents/skills/animated-shorts/SKILL.md` | Pipeline 9:16 2D+3D, kamera gliding kontinu (zero static hold), kedipan 6 frame @ 45 FPS, & verifikasi `short_qa.py` |

---

## 2. Skill Lama (15 Repositori Unik) + ElevenLabs

| No | Repository / Skill | Status | Penerapan Nyata / Alasan Jujur |
|---:|---|---|---|
| 1 | `mromidev/claude-animated-shorts` | **Applied** | Lihat entri #23 di atas |
| 2 | `haidrrrry/claude-remotion-skill` | **Applied** | Terpasang di `.agents/skills/claude-remotion-skill/`; pola composition & preview still sebelum render final |
| 3 | `miqdadbadjuber/anti-slop` | **Applied** | Plugin global aktif: R-02 nol em-dash, R-25 kontras WCAG, R-29 palet 3 core + 1 accent, R-31 alasan 1 baris, nol komentar slop di `src/` |
| 4 | `Leonxlnx/taste-skill` | **Applied** | Terpasang di `.agents/skills/taste-skill/`; Design Read `ENERGY 2 / RHYTHM 3 / MOTION 3`, margin aman `84px`, tanpa efek glow generik |
| 5 | `kurbitaev/ghost-editor` | **Blocked** | Repo HTTP 404 (unreachable); pacing reel digantikan standar `ALUR.md` & `claude-shorts` |
| 6 | `agricidaniel/claude-shorts` | **Partially applied** | Terpasang; aturan retensi hook & subtitle <= 2 baris diterapkan (`faster-whisper` GPU tidak tersedia di VPS) |
| 7 | `claudeai-x/threejs-skills` | **Blocked** | Repo HTTP 404 (unreachable); digantikan `Moh4696/open-3d-skills` |
| 8 | `OpenAEC-Foundation/Three.js-Claude-Skill-Package` | **Applied** | Prinsip stabilitas scene graph (`near: 0.12`, `far: 65`, `depthWrite={false}`, anti z-fighting) |
| 9 | `iart-ai/motion-skills` | **Applied** | Workflow *deliver-and-verify*: 10 still awal + 6 still v2 diinspeksi visual sebelum render preview MP4 |
| 10 | `Barty-Bart/motion-graphics` | **Applied** | Terpasang; *one-thread visual journey* (tangan air -> sabun -> polaritas -> surfaktan -> roll-up/misel -> bilas -> komparasi) |
| 11 | `mattypark/Motion-graphics-skill` | **Blocked** | Proprietary (`All rights reserved`); tidak disalin/dipasang |
| 12 | `LPengYang/MotionClone` | **Partially applied** | GPU CUDA tidak tersedia; hanya prinsip konseptual pemisahan *global camera trajectory* vs *local molecule motion* |
| 13 | `heygen-com/hyperframes` | **Applied** | Push-in/pull-back & *seam craft* tanpa menambah render pipeline tandingan |
| 14 | `zhuyansen/awesome-claude-video-skills` | **Applied** | Audit katalog CC0 & verifikasi lisensi masing-masing repo |
| 15 | `obsidianmd/obsidian-skills` | **Applied** | Terpasang; YAML frontmatter, `[[wikilinks]]`, callouts, `deliverables.base`, & `production-map.canvas` |
| 16 | `elevenlabs/skills` | **Applied** | Terpasang; tag inline V4 valid (`[curiously]`, `[calmly]`, `[cheerfully]`), manual web UI, hemat kredit tanpa panggilan API berbayar |
