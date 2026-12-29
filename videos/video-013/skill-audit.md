---
title: "Skills & Ecosystem Audit: SakuSains Video 013"
date: 2026-12-29
tags:
  - sakusains
  - video-013
  - skill-audit
  - licensing
status: phase-1-audit-complete
---

# Audit Skill & Ekosistem Produksi: Video 013

> **Basis Audit:** Diverifikasi langsung terhadap `skill-registry.md` (39 repositori GitHub unik, audit `2026-12-28`) dan inspeksi folder lokal `/root/sakusains/SakuSains/.agents/skills/` (`17` folder) serta plugin global `/root/.gemini/config/plugins/antislop/`.
> **Prinsip Kejujuran:** Skill hanya berstatus **`Applied (Phase 1)`** bila panduannya benar-benar dipakai pada riset, naskah, storyboard, atau dokumen Tahap 1 ini. Skill yang baru akan dipakai pada implementasi kode/render berstatus **`Planned (Phase 2)`**. Repositori berlisensi terbatas, non-komersial, atau tidak tersedia dicatat jujur tanpa klaim palsu.

---

## 1. Skill & Repositori Baru (22 Entri / 21 Repo Unik; `remotion-dev/skills` Dideduplikasi 1×)

| No | Repositori / Skill | Klasifikasi | Fungsi Sebenarnya | Status Instalasi | Kompatibilitas VPS | Lisensi Terverifikasi | Risiko Teknis / Lisensi | Fitur yang Bisa Dipakai & Penerapan Video 013 | Status Jujur |
|---:|---|---|---|---|---|---|---|---|---|
| 1 | `remotion-dev/skills` *(tercantum 2× di prompt; dideduplikasi)* | Agent skill | Best practices resmi Remotion (komposisi, timing, captions, render) | Installed (`.agents/skills/remotion-skills/`) | Penuh | Resmi Remotion (`remotion-license`, tanpa file `LICENSE` root) | Rendah | Panduan timeline `2.700f @ 45 FPS`, audio sync, & komposisi deterministik | **Planned (Phase 2)** |
| 2 | `motiondivision/motion` | Library | Animasi React/web (spring, gesture, layout) | Not installed (npm) | Penuh di React | MIT | Konflik timeline jika dicampur GSAP/Remotion clock | Tidak dipasang pada render video agar satu elemen tidak punya dua engine animasi | **Audit Only / Not Used** |
| 3 | `PandhuWibowo/asia-3d-assets` | Asset collection | Bank model glTF/GLB lingkungan & properti Asia | Not downloaded | Penuh | CC BY 4.0 (wajib atribusi) | Tidak relevan topik | Video 013 membutuhkan paku besi, magnet batang, dan cutaway domain prosedural, bukan bangunan Asia | **Audit Only / Not Used** |
| 4 | `fxrnands/kisalora-animation` | Template / workflow | Alur animasi 2.5D bergaya | **Tidak dipasang** | Secara teknis penuh | **Kisalora Animation v1.0** (wajib tanda `"KISALORA ANIMATION"`, larang redistribusi) | Konflik identitas brand SakuSains | Tidak disalin/dipasang karena larangan watermark pihak ketiga | **Blocked / Not Used** |
| 5 | `airbnb/lottie-web` | Library | Pemutar animasi vektor JSON deterministik (SVG) | Planned npm pkg (teruji di V011–V012) | Penuh (`goToAndStop`) | MIT | JSON v5 sensitif headless (`ty:"gr"+ty:"tr"+e/i/o`) | Aksen ring/indikator vektor ringan deterministik bila dibutuhkan pada Scene 3/6 | **Planned (Phase 2)** |
| 6 | `Imbad0202/academic-research-skills` | Agent skill | Alur riset & sitasi akademik | **Tidak dipasang** | N/A | **CC BY-NC 4.0 (Non-Commercial)** | Risiko monetisasi SakuSains | Diblokir; riset magnetisme dilakukan independen berbasis OpenStax, Feynman, HyperPhysics, MagLab | **Blocked / Not Used** |
| 7 | `zainalsalamun/naltech-motion-skills` | Agent skill | Motion graphics editorial anti-slop & 9:16 safe-zone | Installed (`.agents/skills/naltech-motion-skills/`) | Penuh | MIT | Rendah | Aturan safe-zone `bottom: 420px`, determinisme frame murni, & anti-slop | **Applied (Phase 1)** |
| 8 | `KikiProjecto/nile-animator` | Workflow / skill | Alur 2D/2.5D/3D dan quality contract | Audit README & `SKILL.md` | Sebagian (bagian 3D butuh Blender) | Tidak ada file `LICENSE` root (notice MIT di README) | Ketidakpastian lisensi root | Hanya mengadopsi konsep quality contract secara umum, tanpa menyalin isi | **Audit Only (Prinsip)** |
| 9 | `NiazMorshed2007/reanimate` | Agent skill / tool | Reverse-engineering & evaluasi gerakan animasi | Audit README | Terbatas | MIT | Overlap dengan `short_qa.py` | QA gerak Video 013 tetap memakai `short_qa.py` & contact sheets | **Audit Only / Not Used** |
| 10 | `KodekaTeam/superior-skills` | Agent skill | Arsitektur modular, hygiene komentar, audit kontras | Installed (`.agents/skills/superior-skills/`) | Penuh | MIT | Rendah | Struktur modular `src/three/`, `src/camera/`, `src/components/`, nol komentar kode | **Planned (Phase 2)** |
| 11 | `greensock/gsap-skills` | Agent skill + library | Easing & choreography (`gsap.parseEase`) | Installed (`.agents/skills/gsap-skills/`) | Penuh (tanpa RAF bebas) | MIT | Dilarang live tween di Remotion | Hanya fungsi easing murni `gsap.parseEase(...)` dikunci ke `useCurrentFrame()` | **Planned (Phase 2)** |
| 12 | `LottieFiles/motion-design-skill` | Agent skill | 3 pilar motion, anticipation, follow-through, 1/3 rule | Installed (`.agents/skills/motion-design-skill/`) | Penuh | MIT | Rendah | Merancang gerakan paku, perpindahan kamera, dan tempo Scene 1–8 | **Applied (Phase 1)** |
| 13 | `EL4CTEO/blender-skills` | Agent skill | Standar lookdev PBR, roughness, lighting, & framing Blender | Installed (`.agents/skills/blender-skills/`) | **Panduan only** (binary `blender` tidak ada di VPS) | MIT | Tidak bisa menjalankan Blender di VPS | Prinsip PBR brushed steel & pencahayaan 4 titik diterjemahkan ke Three.js | **Applied (Phase 1, Prinsip)** |
| 14 | `anthropics/skills` (`algorithmic-art`) | Agent skill | Seni & partikel prosedural ber-seed | Installed (`.agents/skills/anthropics-algorithmic-art/`) | Penuh | Apache-2.0 | Rendah | Basis PRNG ber-seed untuk tekstur besi disikat & lintasan partikel medan | **Planned (Phase 2)** |
| 15 | `anthropics/skills` (`canvas-design`) | Agent skill | Komposisi visual, hierarki, ruang napas | Installed (`.agents/skills/anthropics-canvas-design/`) | Penuh | Apache-2.0 | Rendah | Komposisi tidak penuh sesak & panel perbandingan Fe/Cu/Al di Scene 7 | **Applied (Phase 1)** |
| 16 | `nilbuild/developer-roadmap` | Referensi belajar | Roadmap kompetensi developer umum | Audit saja | N/A | Tidak terdeteksi di root | Tidak relevan | Di luar cakupan produksi video | **Audit Only / Not Used** |
| 17 | `dmtrKovalenko/fframes` | Tool / library | Renderer video berbasis Rust | Audit README | **Tidak siap** (`cargo`/`rustc` absen di VPS) | MIT | Toolchain tidak tersedia | Tidak menggantikan Remotion yang teruji di V001–V012 | **Blocked / Not Used** |
| 18 | `Moh4696/open-3d-skills` | Agent skill | Three.js prosedural (PMREM IBL, ACES, `InstancedMesh`, cutaway) | Installed (`.agents/skills/open-3d-skills/`) | Penuh (`swangle`) | MIT | Beban CPU tinggi bila tidak di-benchmark | Tulang punggung Scene 1–6 (macro iron nail, field trajectories, domain cutaway) | **Planned (Phase 2)** |
| 19 | `openfilm/openfilm` | Tool | Editor film kolaboratif agent | Audit README | **Tidak tersedia** (headless VPS tanpa GUI) | MIT | Butuh runtime desktop | Tidak dipakai di produksi VPS | **Blocked / Not Used** |
| 20 | `ffroliva/gflow-cli` | Tool / CLI | Generasi media eksternal Google Flow | Audit README | **Blocked** (butuh akun, auth, kuota/biaya eksternal) | MIT | Biaya & ketergantungan eksternal | Tidak diperlukan; visual dibuat lewat kode deterministik + aset berlisensi | **Blocked / Not Used** |
| 21 | `artemnovitckii/claude-animation-skills` | Agent skill | Referensi 16 gaya explainer visual | Installed (`.agents/skills/claude-animation-skills/`) | Penuh | MIT | Risiko meniru gaya kanal lain jika disalin mentah | Hanya prinsip kejelasan cutaway; gaya visual tetap 100% orisinal SakuSains | **Applied (Phase 1, Prinsip)** |
| 22 | `mromidev/claude-animated-shorts` | Agent skill + script QA | Pipeline short 9:16 2D+3D & `short_qa.py` | Installed (`.agents/skills/animated-shorts/`) | Penuh | MIT | Default Inggris/tanpa subtitle di-override SakuSains | Validasi frame-by-frame (`black`, `white`, `frozen`), contact sheet, alur 9:16 | **Planned (Phase 2)** |

---

## 2. Skill Lama & Dokumentasi Proyek (15 Repo + 2 Dokumen Internal)

| No | Skill / Dokumen | Klasifikasi | Status Instalasi / Lokasi | Kompatibilitas VPS | Lisensi | Penerapan Video 013 | Status Jujur |
|---:|---|---|---|---|---|---|---|
| 1 | `mromidev/claude-animated-shorts` | Agent skill | Installed (`.agents/skills/animated-shorts/`) | Penuh | MIT | Sama seperti tabel baru #22 | **Planned (Phase 2)** |
| 2 | `haidrrrry/claude-remotion-skill` | Agent skill | Installed (`.agents/skills/claude-remotion-skill/`) | Penuh | MIT | Pola still-check sebelum render penuh 2.700 frame | **Planned (Phase 2)** |
| 3 | `miqdadbadjuber/anti-slop` | Agent skill (global plugin) | Installed (`/root/.gemini/config/plugins/antislop/`) | Penuh | MIT | R-02 (0 em-dash), R-17/R-36 (fakta bersumber), R-29 (palet), R-31 (alasan 1 baris) | **Applied (Phase 1)** |
| 4 | `Leonxlnx/taste-skill` | Agent skill | Installed (`.agents/skills/taste-skill/`) | Penuh | MIT | Design Read `ENERGY 2 / RHYTHM 3 / MOTION 3` & restraint visual | **Applied (Phase 1)** |
| 5 | `kurbitaev/ghost-editor` | Referensi historis | **Unreachable (HTTP 404)** | N/A | N/A | Digantikan pacing editorial `ALUR.md` & `claude-shorts` | **Blocked / Not Used** |
| 6 | `agricidaniel/claude-shorts` | Agent skill | Installed (`.agents/skills/claude-shorts/`) | Sebagian (`faster-whisper` GPU absen) | MIT | Hook awal cepat & subtitle <= 2 baris | **Applied (Phase 1)** |
| 7 | `claudeai-x/threejs-skills` | Referensi historis | **Unreachable (HTTP 404)** | N/A | N/A | Digantikan `Moh4696/open-3d-skills` | **Blocked / Not Used** |
| 8 | `OpenAEC-Foundation/Three.js-Claude-Skill-Package` | Agent skill | Audit README | Penuh | MIT | Prinsip `near/far` ketat & anti z-fighting | **Planned (Phase 2)** |
| 9 | `iart-ai/motion-skills` | Agent skill | Audit README | Penuh | MIT | Workflow *deliver-and-verify* (inspeksi still tiap adegan) | **Planned (Phase 2)** |
| 10 | `Barty-Bart/motion-graphics` | Agent skill | Installed (`.agents/skills/motion-graphics/`) | Sebagian (SAM 2 butuh GPU) | MIT | *One-thread visual journey* (paku -> medan -> domain -> kontak -> banding) | **Applied (Phase 1)** |
| 11 | `mattypark/Motion-graphics-skill` | Template / skill | **Tidak dipasang** | N/A | **All Rights Reserved** | Hak cipta proprietary; tidak disalin | **Blocked / Not Used** |
| 12 | `LPengYang/MotionClone` | Repo riset | Audit README | **Tidak kompatibel** (butuh GPU CUDA) | Tanpa file `LICENSE` root | Hanya prinsip pemisahan gerak kamera global vs gerak lokal objek | **Audit Only (Prinsip)** |
| 13 | `heygen-com/hyperframes` | Referensi konsep | Audit README | Sebagian | Apache-2.0 | Konsep Z-push/pull-back tanpa menambah pipeline tandingan | **Applied (Phase 1, Prinsip)** |
| 14 | `zhuyansen/awesome-claude-video-skills` | Katalog kurasi | Audit indeks | Penuh | CC0 1.0 (indeks saja) | Indeks referensi verifikasi lisensi terpisah | **Audit Only** |
| 15 | `obsidianmd/obsidian-skills` | Agent skill | Installed (`.agents/skills/obsidian-skills/`) | Penuh | MIT | Format YAML frontmatter & struktur dokumentasi Obsidian-ready | **Applied (Phase 1)** |
| 16 | `EFFECTSOUND.md` (v2.0.0) | Dokumen global SakuSains | `/root/sakusains/SakuSains/EFFECTSOUND.md` | Penuh | Internal | Hierarki audio, ducking, spectrogram QA, `-16 LUFS`, kejujuran headless QA | **Applied (Phase 1)** |
| 17 | `SKILL.md` (v3.1.0) | Dokumen global SakuSains | `/root/sakusains/SakuSains/SKILL.md` | Penuh | Internal | Arsitektur anti-konflik, QA 15 poin, & standar upload akhir OwsCDN | **Applied (Phase 1)** |

---

## 3. Sumber Wajib Tambahan & Kandidat Berkembang (`skill-registry.md`)

| Repo / Skill | Klasifikasi | Status Lokal | Lisensi | Penerapan Video 013 | Status Jujur |
|---|---|---|---|---|---|
| `elevenlabs/skills` | Agent skill | Installed (`.agents/skills/elevenlabs-skills/`) | MIT | Panduan `eleven_v4` (tanpa SSML `<break>`, Audio Tags alami) & parameter `eleven_text_to_sound_v3` (batas 450 char); **manual Web UI only** tanpa API key | **Applied (Phase 1)** |
| `Leonxlnx/cinetic` | Agent skill | Audit README & `SKILL.md` | MIT | Prinsip *1 visual rule*, inspeksi frame *join*, *attack-on-contact* audio pada snap paku (`44.5–47.5s`) | **Applied (Phase 1, Prinsip)** |
| `TiElixir/blender-anything` | Agent skill | Audit README & `SKILL.md` | MIT | Prinsip skala fisik relatif nyata & pemisahan label *terukur* vs *konseptual* | **Applied (Phase 1, Prinsip)** |
| `doorlessai/explainer-video` | Agent skill | Audit README & `LICENSE` | MIT | Prinsip cutaway bersih & cek anti-overlap teks 9:16 tanpa meniru gaya kanal lain | **Applied (Phase 1, Prinsip)** |

---

## 4. Arsitektur Anti-Konflik Tahap 2 (1 Tool = 1 Tanggung Jawab)

- **Remotion (`4.0.240`):** Timeline master, frame clock deterministik (`45 FPS`, `2.700 frame`), sinkronisasi audio, dan ekspor MP4.
- **Three.js (`@remotion/three`):** Seluruh adegan makro logam 3D, partikel medan, dan cutaway domain magnetik.
- **GSAP (`gsap.parseEase`):** Kurva easing murni deterministik (tanpa live RAF tween).
- **Lottie-web:** Opsional hanya untuk aksen vektor SVG ringan via `goToAndStop`.
- **FFmpeg (`6.1.1`):** Pengolahan audio, ducking, `loudnorm` 2-pass, `showspectrumpic`, dan remux `BT.709` dengan `-threads 2`.
