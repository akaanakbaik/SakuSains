# SakuSains Global Skill Registry (`skill-registry.md`)

> **Tanggal Audit:** 2026-12-28
> **Lingkungan Audit:** Linux VPS headless (4 core CPU, 7.8 GiB RAM, Node v24, Python 3.12, FFmpeg 6.1, `/usr/bin/google-chrome`).
> **Cakupan:** Seluruh **23 entri skill baru** (21 repositori GitHub unik; `remotion-dev/skills` dideduplikasi dari #1 & #11; `anthropics/skills` memiliki 2 subpath `algorithmic-art` dan `canvas-design`), **15 repositori skill lama** (`mromidev/claude-animated-shorts` tercatat di kedua daftar), **1 sumber wajib tambahan** (`elevenlabs/skills`), serta **3 kandidat berkembang baru** (audit Video 012: `cinetic`, `blender-anything`, `explainer-video`). Total: **39 repositori GitHub unik**.
> **Prinsip Kejujuran:** Skill hanya berstatus **Installed** apabila benar-benar terpasang lokal dan dapat dibaca agent. Repositori berlisensi terbatas, non-komersial, unreachable (404), atau membutuhkan runtime eksternal dicatat apa adanya tanpa klaim palsu.

---

## 1. Daftar Skill Baru (23 Entri / 21 Repositori GitHub Unik)

| No | Repository / Skill | HEAD Commit | Lisensi Aktual (Diverifikasi) | Lokasi Lokal / Status | Kompatibilitas VPS | Peran dalam SakuSains |
|---:|---|---|---|---|---|---|
| 1 | `remotion-dev/skills` | `2d814248b8` | Tidak ada file `LICENSE` di root (lihat `remotion-license` di dalam repo; resmi Remotion) | `.agents/skills/remotion-skills/` (14 `SKILL.md`) | Penuh | Workflow Remotion, composition, timing, captions, studio, render |
| 2 | `motiondivision/motion` | `95c12c662d` | MIT | Belum dipasang sebagai npm pkg (audit README saja) | Penuh (browser/React) | Evaluasi animasi React; opsional untuk UI web/overlay non-scrub |
| 3 | `PandhuWibowo/asia-3d-assets` | `d729790961` | CC BY 4.0 (wajib atribusi) | Tidak diunduh (audit lisensi & README) | Penuh untuk glTF/GLB | Bank aset 3D lingkungan & properti Asia untuk episode relevan (tidak diperlukan untuk kimia mikroskopis Video 011) |
| 4 | `fxrnands/kisalora-animation` | `57ed62e6bb` | Lisensi Kisalora Animation v1.0 (gratis untuk video monetisasi, tetapi **wajib mempertahankan tanda `"KISALORA ANIMATION"`**; dilarang redistribusi) | **Audit saja — tidak dipasang** | Penuh secara teknis | Bertentangan dengan aturan brand SakuSains (tanpa branding pihak ketiga). Dipelajari sebatas referensi alur 2.5D; tidak disalin ke produksi |
| 5 | `airbnb/lottie-web` | `bede03d25d` | MIT | Terpasang sebagai **npm dependency** di Video 011 (`lottie-web`) | Penuh (SVG renderer deterministik via `goToAndStop`) | Pemutaran animasi vektor Lottie deterministik berbasis frame Remotion |
| 6 | `Imbad0202/academic-research-skills` | `5eb1e98ca6` | **CC BY-NC 4.0 (Non-Commercial)** | **Tidak dipasang** (pembatasan non-komersial) | N/A | Tidak digunakan dalam workflow komersial/monetisasi SakuSains; riset dilakukan dengan praktik akademik independen |
| 7 | `zainalsalamun/naltech-motion-skills` | `ee6dfb3c3f` | MIT | `.agents/skills/naltech-motion-skills/` (1 `SKILL.md` + 9 rules) | Penuh | Anti-AI-Slop editorial motion graphics, 9:16 safe-zone, explainer 3D, checklist QA visual |
| 8 | `KikiProjecto/nile-animator` | `e81339c318` | Tidak ada file `LICENSE` di root (README menyebut notice MIT bawaan; tidak disalin penuh karena ukuran/ketidakpastian file lisensi root) | **Audit saja (dibaca README & `SKILL.md`)** | Sebagian (panduan 3D/Blender tidak ada binary Blender di VPS) | Referensi workflow 2D/2.5D/3D dan quality contract |
| 9 | `NiazMorshed2007/reanimate` | `3f7a55a298` | MIT | Audit README (tidak dipasang penuh) | Terbatas (analisis video) | Referensi evaluasi dan perbandingan gerakan animasi |
| 10 | `KodekaTeam/superior-skills` | `8d3a3dc9e1` | MIT | `.agents/skills/superior-skills/` (20 `SKILL.md`) | Penuh | Quality engineering, arsitektur modul, hygiene komentar, dokumentasi, dan audit UI/kontras |
| 11 | `remotion-dev/skills` | `2d814248b8` | Duplikat entri #1 | Deduplikasi (tidak dipasang ulang) | Penuh | Lihat entri #1 |
| 12 | `greensock/gsap-skills` | `aed9cfd327` | MIT | `.agents/skills/gsap-skills/` (8 `SKILL.md`) + **npm `gsap` di Video 011** | Penuh (easing & scrub deterministik) | Easing presisi (`gsap.parseEase`), timeline choreography deterministik berbasis frame |
| 13 | `LottieFiles/motion-design-skill` | `d77a9fc8cb` | MIT | `.agents/skills/motion-design-skill/` (1 `SKILL.md` + references) | Penuh | 3 pilar motion (Emotional Intent, Visual Narrative, Motion Craft), Motion Personality, 1/3 rules, anticipation & follow-through |
| 14 | `EL4CTEO/blender-skills` | `d26a1324ab` | MIT | `.agents/skills/blender-skills/` (28 `SKILL.md`) | **Panduan only** (binary `blender` tidak terpasang di VPS) | Standar konseptual PBR material, lookdev, framing kamera, asset QA, retopology, dan export pipeline |
| 15 | `anthropics/skills` (`algorithmic-art`) | `719bc4d770` | Apache-2.0 (README) | `.agents/skills/anthropics-algorithmic-art/` (`SKILL.md`) | Penuh (p5.js / seeded procedural art) | Pola partikel deterministik ber-seed dan flow-field konseptual |
| 16 | `anthropics/skills` (`canvas-design`) | `719bc4d770` | Apache-2.0 (README) | `.agents/skills/anthropics-canvas-design/` (`SKILL.md`) | Penuh | Prinsip komposisi visual, ruang napas, hierarki, dan arahan seni |
| 17 | `nilbuild/developer-roadmap` | `27ec4d8759` | Tidak ada file `LICENSE`/README standar terdeteksi di root | Audit saja (referensi belajar eksternal) | N/A | Referensi pengembangan kompetensi umum (bukan tool produksi video) |
| 18 | `dmtrKovalenko/fframes` | `2aaf8c37c8` | MIT | Audit README (tidak dibangun) | **Tidak siap** (`cargo`/`rustc` tidak terpasang di VPS) | Evaluasi alternatif renderer video berbasis Rust untuk masa depan |
| 19 | `Moh4696/open-3d-skills` | `abb53d2322` | MIT | `.agents/skills/open-3d-skills/` (9 `SKILL.md`) | Penuh | Standar Three.js prosedural (IBL/PMREM, tone mapping ACES, shadows, exploded view, `InstancedMesh`, frame-capture QA) |
| 20 | `openfilm/openfilm` | `77601e7a2d` | MIT | Audit README saja | **Tidak tersedia** (tidak ada desktop GUI/runtime di VPS) | Evaluasi editor film kolaboratif agent untuk workflow masa depan |
| 21 | `ffroliva/gflow-cli` | `9d98050f85` | MIT | Audit README saja | **Blocked** (butuh akun, autentikasi, kuota/biaya Google Flow eksternal yang belum disetujui) | Evaluasi generasi gambar/video eksternal bersyarat persetujuan biaya |
| 22 | `artemnovitckii/claude-animation-skills` | `e225238a71` | MIT | `.agents/skills/claude-animation-skills/` (16 `SKILL.md`) | Penuh | Referensi gaya visual explainer (`kurzgesagt`, `vox`, `minimalistic-graphics`, `zach-3d-films`) |
| 23 | `mromidev/claude-animated-shorts` | `e3b817b6af` | MIT | `.agents/skills/animated-shorts/` (`SKILL.md` + `scripts/short_qa.py`) | Penuh | Pipeline short 9:16 2D+3D, kamera gliding, `short_qa.py` frame-by-frame QA |

---

## 2. Daftar Skill Lama (15 Repositori Unik; Wajib Dipertahankan & Diaudit)

| No | Repository / Skill | HEAD Commit | Lisensi Aktual | Lokasi Lokal / Status | Kompatibilitas VPS | Peran dalam SakuSains |
|---:|---|---|---|---|---|---|
| 1 | `mromidev/claude-animated-shorts` | `e3b817b6af` | MIT | `.agents/skills/animated-shorts/` (aktif sejak Video 001) | Penuh | Lihat entri #23 tabel baru |
| 2 | `haidrrrry/claude-remotion-skill` | `bab811d120` | MIT | `.agents/skills/claude-remotion-skill/` (1 `SKILL.md`) | Penuh | Pola Remotion motion graphics & komposisi deterministik |
| 3 | `miqdadbadjuber/anti-slop` | `52d3fb00f8` | MIT | Plugin global `/root/.gemini/config/plugins/antislop/` (6 sub-skills) | Penuh | Filter kualitas wajib (R-02 nol em-dash, R-25 WCAG AA, R-29 palet, R-31 alasan 1 baris, code hygiene) |
| 4 | `Leonxlnx/taste-skill` | `033b4aa632` | MIT | `.agents/skills/taste-skill/` (17 `SKILL.md`; folder `tests/` dirampingkan) | Penuh | Kurasi desain, tipografi, maskot, ruang, komposisi, dan restraint visual |
| 5 | `kurbitaev/ghost-editor` | N/A | N/A | **Unreachable (HTTP 404 / repo not found)** | N/A | Dipertahankan sebagai catatan historis; digantikan prinsip pacing editorial di `ALUR.md` & `claude-shorts` |
| 6 | `agricidaniel/claude-shorts` | `a369fad9d8` | MIT | `.agents/skills/claude-shorts/` (1 `SKILL.md`) | Sebagian (`faster-whisper` GPU tidak terpasang) | Pola retensi short-form & gaya caption singkat <= 2 baris |
| 7 | `claudeai-x/threejs-skills` | N/A | N/A | **Unreachable (HTTP 404 / repo not found)** | N/A | Prinsip Three.js digantikan & ditingkatkan oleh `Moh4696/open-3d-skills` (MIT, terpasang) |
| 8 | `OpenAEC-Foundation/Three.js-Claude-Skill-Package` | `6c190f0db9` | MIT | Audit README (tidak diduplikasi karena overlap dengan `open-3d-skills`) | Penuh | Prinsip stabilitas scene graph, `near/far` ketat, anti z-fighting |
| 9 | `iart-ai/motion-skills` | `eaa73411fc` | MIT | Audit README (overlap dengan `motion-design-skill` & `naltech-motion-skills`) | Penuh | Workflow *deliver-and-verify* (inspeksi still & metadata per adegan) |
| 10 | `Barty-Bart/motion-graphics` | `3d83d987d6` | MIT | `.agents/skills/motion-graphics/` (6 `SKILL.md`) | Sebagian (SAM 2 butuh GPU lokal) | *One-thread visual journey*, `explainer-engaging`, `motion-broll`, `sound-effects` |
| 11 | `mattypark/Motion-graphics-skill` | `5db5896235` | **Proprietary / All rights reserved** (`© 2026 Miftahul Islam Efaz`) | **Audit saja — tidak dipasang/disalin** | N/A | Tidak menyalin kode/template berhak cipta; hanya menerapkan prinsip label ringkas edukatif secara independen |
| 12 | `LPengYang/MotionClone` | `8b3d937f00` | Tidak ada file `LICENSE` di root | Audit README saja (deduplikasi 1x) | **Tidak kompatibel** (butuh GPU CUDA untuk difusi video) | Hanya mengadopsi prinsip konseptual pemisahan *global camera trajectory* vs *local subject motion* |
| 13 | `heygen-com/hyperframes` | `83a24aea47` | Apache-2.0 | Audit README (tidak menggantikan Remotion) | Sebagian | Konsep push-in/pull-back & *seam craft* tanpa menambah render pipeline tandingan |
| 14 | `zhuyansen/awesome-claude-video-skills` | `9250ecee8a` | CC0 1.0 Universal (daftar itu sendiri; tiap repo tertaut punya lisensi sendiri) | Audit katalog | Penuh sebagai referensi | Indeks kurasi untuk penemuan skill video masa depan |
| 15 | `obsidianmd/obsidian-skills` | `43d0e1faa2` | MIT | `.agents/skills/obsidian-skills/` (7 `SKILL.md`) | Penuh | Standar YAML frontmatter, `[[wikilinks]]`, callouts, JSON Canvas, & Bases untuk memori episode |

---

## 3. Sumber Wajib Tambahan

| No | Repository / Skill | HEAD Commit | Lisensi Aktual | Lokasi Lokal / Status | Kompatibilitas VPS | Peran dalam SakuSains |
|---:|---|---|---|---|---|---|
| 1 | `elevenlabs/skills` | `0b96c4747d` | MIT | `.agents/skills/elevenlabs-skills/` (13 `SKILL.md`) | Manual web UI only (hemat kredit; tanpa API berbayar otomatis) | Arahan voiceover ElevenLabs V4, audio tags, pengucapan, & kebijakan SFX |

---

## 3B. Kandidat Berkembang Baru (Audit Video 012, 2026-12-28)

| No | Repository / Skill | HEAD Commit | Lisensi Aktual | Lokasi Lokal / Status | Kompatibilitas VPS | Peran dalam SakuSains |
|---:|---|---|---|---|---|---|
| 1 | `Leonxlnx/cinetic` | `07e41b240a` | MIT | Audit README & `SKILL.md` saja (tidak dipasang) | Sebagian (tool Python Skia/Playwright lokal tidak terpasang) | Adopsi prinsip motion direction, phrasing/waveform timing, *join* frame-by-frame inspection, *attack-on-contact* audio, quiet/mono check, & export QA |
| 2 | `TiElixir/blender-anything` | `04adc9f149` | MIT | Audit README & `SKILL.md` saja (tidak dipasang) | Panduan saja (Blender 5 & `scipy` tidak terpasang di VPS) | Adopsi prinsip skala fisik nyata, pencocokan cahaya/eksposur footage ke 3D, & pelabelan jujur (*measured* vs *estimated/conceptual*) |
| 3 | `doorlessai/explainer-video` | `342e7a0d4e` | MIT | Audit README & `LICENSE` saja (tidak dipasang) | Penuh secara prinsip (tanpa menyalin template kanal lain) | Adopsi prinsip struktur cutaway jelas & pemeriksaan batas/overlap teks otomatis (`readcheck`-style); identitas visual tetap 100% orisinal SakuSains |

---

## 4. Ringkasan Audit & Keputusan Resolusi Konflik

1. **Skill yang benar-benar terpasang lokal & aktif di `.agents/skills/` (17 folder + plugin global `antislop`):**
   `animated-shorts`, `anthropics-algorithmic-art`, `anthropics-canvas-design`, `blender-skills`, `claude-animation-skills`, `claude-remotion-skill`, `claude-shorts`, `elevenlabs-skills`, `gsap-skills`, `motion-design-skill`, `motion-graphics`, `naltech-motion-skills`, `obsidian-skills`, `open-3d-skills`, `remotion-skills`, `superior-skills`, `taste-skill` + `/root/.gemini/config/plugins/antislop/`.
2. **Resolusi konflik pustaka animasi (Satu fungsi, satu penanggung jawab):**
   - **Remotion** = timeline master, frame timing deterministik, audio sync, composition, dan rendering MP4.
   - **Three.js (`@remotion/three`)** = seluruh visual 3D mikroskopis/ilmiah (dipandu `open-3d-skills`, `blender-skills` untuk PBR/lookdev, dan stabilitas scene graph `OpenAEC-Foundation`).
   - **GSAP** = easing curves deterministik (`gsap.parseEase`) & choreography helper untuk overlay 2D/diagram tanpa `requestAnimationFrame` bebas.
   - **Lottie-web** = aksen vektor JSON ringan (SVG renderer) di-scrub sinkron via `goToAndStop(localFrame, true)`.
   - **`motiondivision/motion`** tidak dipasang bersamaan dengan GSAP pada elemen yang sama agar tidak terjadi konflik timeline.
3. **Kepatuhan Lisensi & Keamanan:**
   - Repositori **CC BY-NC** (`Imbad0202/academic-research-skills`), **All Rights Reserved** (`mattypark/Motion-graphics-skill`), atau **wajib watermark pihak ketiga** (`fxrnands/kisalora-animation`) **tidak disalin/dipasang** ke proyek produksi SakuSains.
   - Repositori 404 (`kurbitaev/ghost-editor`, `claudeai-x/threejs-skills`) dicatat jujur tanpa klaim palsu.
   - Tool yang tidak tersedia di VPS (`blender`, `fframes`/Rust, `openfilm`, `gflow-cli`, GPU CUDA `MotionClone`, `faster-whisper`) dicatat jujur sebagai panduan konseptual / evaluasi masa depan / *blocked*.
