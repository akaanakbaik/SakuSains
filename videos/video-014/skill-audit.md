# Skill Audit: SakuSains Video 014

**Proyek:** Kenapa Cicak Bisa Menempel di Dinding, Bahkan Berjalan Terbalik?  
**Tanggal Audit:** 2026-12-29  
**Sumber Registri Global:** [`../../skill-registry.md`](../../skill-registry.md) (39 repositori GitHub unik telah diaudit lisensi & kompatibilitasnya)

## 1. Prinsip Seleksi Skill

1. Satu teknologi memegang satu tanggung jawab yang jelas (anti-konflik).
2. Tidak memasang duplikat atau repositori yang berlisensi non-komersial (`CC BY-NC`), hak cipta tertutup (`All Rights Reserved`), atau mewajibkan watermark pihak ketiga.
3. Tidak mengklaim skill dipakai apabila tidak benar-benar diterapkan pada kode atau artefak Video 014.

## 2. Matriks Audit Skill Relevan Video 014

| Nama Skill / Repo | Fungsi Utama | Lisensi | Status Audit | Status Instalasi | Status Penggunaan Video 014 | Bagian yang Digunakan | Alasan Pemilihan / Penolakan |
|---|---|---|---|---|---|---|---|
| `remotion-dev/skills` | Workflow Remotion, composition, timing, render | Resmi Remotion | Diaudit | Terpasang (`.agents/skills/remotion-skills/`) | **Digunakan** | Timeline 45 FPS, `Sequence`, `OffthreadVideo`, deterministik `useCurrentFrame()` | Standar resmi orkestrasi video Remotion |
| `Moh4696/open-3d-skills` | Three.js PBR, IBL/PMREM, `InstancedMesh`, tone mapping | MIT | Diaudit | Terpasang (`.agents/skills/open-3d-skills/`) | **Digunakan** | `WorldCanvas3D`, `GeckoFootLamellaeScene3D`, `SetaeForestScene3D`, `SpatulaeVanDerWaalsScene3D`, `PeelingBiomechanicsScene3D` | Kualitas 3D ilmiah tinggi di CPU `swangle` tanpa bloat |
| `EL4CTEO/blender-skills` | Lookdev PBR, lighting, topology, framing | MIT | Diaudit | Terpasang (panduan only) | **Panduan konseptual** | Referensi proporsi, roughness kulit/keratin, key/fill/rim lighting | Binary `blender` tidak terpasang di VPS; prinsip diterapkan di Three.js |
| `greensock/gsap-skills` + npm `gsap` | Easing curves & motion choreography | MIT | Diaudit | Terpasang (`.agents/skills/gsap-skills/` + npm) | **Digunakan** | `evalEase` & `gsap.parseEase` deterministik untuk transisi overlay/callout/subtitle | Easing murni berbasis frame tanpa timer bebas |
| `airbnb/lottie-web` | Aksen vektor SVG JSON deterministik | MIT | Diaudit | Terpasang (npm) | **Digunakan** | `LottieAccent` (`public/lottie/scale-ring.json`) via `goToAndStop` | Indikator transisi skala halus tanpa beban GPU |
| `LottieFiles/motion-design-skill` | 3 pilar motion, anticipation, follow-through | MIT | Diaudit | Terpasang (`.agents/skills/motion-design-skill/`) | **Digunakan** | Koreografi kontak & peeling jari cicak, timing subtitle & callouts | Mengurangi gerak kaku atau generik |
| `zainalsalamun/naltech-motion-skills` | Anti-AI-Slop editorial motion, 9:16 safe-zone | MIT | Diaudit | Terpasang (`.agents/skills/naltech-motion-skills/`) | **Digunakan** | Safe area subtitle `bottom: 420px`, kontras label, transisi skala | Sesuai format vertikal SakuSains |
| `Barty-Bart/motion-graphics` | *One-thread visual journey*, explainer pacing | MIT | Diaudit | Terpasang (`.agents/skills/motion-graphics/`) | **Digunakan** | Alur kontinu dunia nyata -> lamellae -> setae -> spatulae -> molekul -> kembali ke dunia nyata | Menjaga orientasi spasial penonton |
| `mromidev/claude-animated-shorts` | Pipeline short 9:16 & QA `short_qa.py` | MIT | Diaudit | Terpasang (`.agents/skills/animated-shorts/`) | **Digunakan** | QA frame-by-frame (`black`, `white`, `frozen`, contact sheets) | Gate verifikasi otomatis wajib |
| `miqdadbadjuber/anti-slop` | Filter kualitas R-01 s.d. R-40, nol em-dash | MIT | Diaudit | Terpasang global | **Digunakan** | Nol em-dash (`—`), alasan 1 baris R-31, kontras WCAG AA, nol komentar slop | Standar wajib SakuSains |
| `Leonxlnx/taste-skill` | Kurasi desain, tipografi, ruang napas | MIT | Diaudit | Terpasang (`.agents/skills/taste-skill/`) | **Digunakan** | Palet sandstone/olive-taupe/amber terbatas, hierarki teks bersih | Estetika dokumenter sains premium |
| `KodekaTeam/superior-skills` | Arsitektur modular & code hygiene | MIT | Diaudit | Terpasang (`.agents/skills/superior-skills/`) | **Digunakan** | Pemisahan modul `camera/`, `three/`, `diagrams/`, `components/` | Kode bersih, deterministik, nol komentar |
| `elevenlabs/skills` | Arahan ElevenLabs V4 audio tags | MIT | Diaudit | Terpasang (`.agents/skills/elevenlabs-skills/`) | **Digunakan** | `voice.txt`, `voice-direction.md`, `pronunciation-guide.md` | Workflow manual web UI tanpa biaya API tak berizin |
| `obsidianmd/obsidian-skills` | Format memori Obsidian | MIT | Diaudit | Terpasang (`.agents/skills/obsidian-skills/`) | **Digunakan** | `memory.md`, `deliverables.base`, `production-map.canvas` | Konsistensi arsip produksi SakuSains |
| `haidrrrry/claude-remotion-skill` | Pola komposisi Remotion | MIT | Diaudit | Terpasang (`.agents/skills/claude-remotion-skill/`) | **Panduan** | Struktur komponen Remotion modular | Melengkapi `remotion-dev/skills` |
| `artemnovitckii/claude-animation-skills` | Gaya explainer visual | MIT | Diaudit | Terpasang (`.agents/skills/claude-animation-skills/`) | **Panduan** | Referensi diagram bersih dan transisi skala | Tidak disalin mentah |
| `agricidaniel/claude-shorts` | Pacing short-form & caption <= 2 baris | MIT | Diaudit | Terpasang (`.agents/skills/claude-shorts/`) | **Panduan** | Struktur hook 0-4s dan subtitle ringkas | `faster-whisper` GPU tidak tersedia di VPS |
| `anthropics/skills` (`canvas-design` & `algorithmic-art`) | Komposisi & seeded procedural pattern | Apache-2.0 | Diaudit | Terpasang | **Panduan** | Seeded procedural `CanvasTexture` untuk kulit, keratin, dan dinding | Deterministik antar render |
| `OpenAEC-Foundation/Three.js-Claude-Skill-Package` | Stabilitas scene graph Three.js | MIT | Diaudit | Audit README saja | **Panduan** | `near=0.12`, `far=65`, anti z-fighting | Tidak diduplikasi dengan `open-3d-skills` |
| `iart-ai/motion-skills` | Workflow *deliver-and-verify* | MIT | Diaudit | Audit README saja | **Panduan** | Inspeksi still sebelum render penuh | Overlap dengan skill terpasang |
| `motiondivision/motion` | Animasi UI React | MIT | Diaudit | Tidak dipasang | **Tidak digunakan** | N/A | Dihindari agar tidak konflik dengan GSAP + Remotion |
| `PandhuWibowo/asia-3d-assets` | Aset 3D lingkungan Asia | CC BY 4.0 | Diaudit | Tidak diunduh | **Tidak digunakan** | N/A | Tidak ada aset anatomi mikroskopis kaki cicak |
| `fxrnands/kisalora-animation` | Alur 2.5D | Lisensi khusus (wajib watermark) | Diaudit | **Ditolak** | **Tidak digunakan** | N/A | Bertentangan dengan aturan tanpa branding pihak ketiga |
| `Imbad0202/academic-research-skills` | Workflow riset | **CC BY-NC 4.0** | Diaudit | **Ditolak** | **Tidak digunakan** | N/A | Pembatasan non-komersial; digantikan riset akademik independen |
| `mattypark/Motion-graphics-skill` | Motion templates | **All Rights Reserved** | Diaudit | **Ditolak** | **Tidak digunakan** | N/A | Hak cipta tertutup |
| `KikiProjecto/nile-animator` | Referensi workflow 2D/3D | Lisensi root tidak jelas | Diaudit | Audit saja | **Tidak digunakan** | N/A | Ketidakpastian file lisensi root |
| `NiazMorshed2007/reanimate` | Analisis gerakan | MIT | Diaudit | Audit saja | **Tidak digunakan** | N/A | Tidak diperlukan untuk pipeline Remotion deterministik |
| `dmtrKovalenko/fframes` | Renderer video Rust | MIT | Diaudit | Tidak dipasang | **Tidak digunakan** | N/A | `cargo`/`rustc` tidak terpasang di VPS |
| `openfilm/openfilm` | Editor film GUI | MIT | Diaudit | Tidak dipasang | **Tidak digunakan** | N/A | Tidak ada desktop GUI di VPS |
| `ffroliva/gflow-cli` | CLI Google Flow | MIT | Diaudit | **Blocked** | **Tidak digunakan** | N/A | Memerlukan akun/biaya eksternal tanpa persetujuan |
| `LPengYang/MotionClone` | Difusi video GPU | Tanpa lisensi root | Diaudit | Audit saja | **Tidak digunakan** | N/A | Membutuhkan GPU CUDA |
| `heygen-com/hyperframes` | Transisi & seam craft | Apache-2.0 | Diaudit | Audit saja | **Panduan** | Konsep seam transisi halus | Tidak menggantikan Remotion |
| `zhuyansen/awesome-claude-video-skills` | Katalog referensi | CC0 1.0 | Diaudit | Audit katalog | **Referensi** | Indeks penemuan skill | Bukan tool eksekusi |
| `nilbuild/developer-roadmap` | Referensi belajar umum | Tidak terdeteksi | Diaudit | Audit saja | **Tidak digunakan** | N/A | Tidak relevan dengan produksi video |
| `kurbitaev/ghost-editor` | Pacing editorial | N/A (HTTP 404) | Diaudit | Unreachable | **Tidak digunakan** | N/A | Repo tidak tersedia |
| `claudeai-x/threejs-skills` | Three.js legacy | N/A (HTTP 404) | Diaudit | Unreachable | **Tidak digunakan** | N/A | Digantikan oleh `open-3d-skills` |

## 3. Kesimpulan Arsitektur Tool Video 014

- **Master Compositor & Timeline:** Remotion `4.0.240` (`1080×1920`, `45 FPS` native, `2.700` frame eksak).
- **3D Engine:** Three.js `0.169.0` + `@remotion/three` (hanya di-mount pada Shot 03 sampai Shot 07 untuk efisiensi render CPU `swangle`).
- **2D Motion & Easing:** SVG draw-on + GSAP `parseEase` deterministik + Lottie-web SVG (`goToAndStop`).
- **Real Media:** Footage cicak nyata berlisensi via `<OffthreadVideo>` untuk Shot 01, 02, dan 08.
- **Audio & QA:** FFmpeg `6.1.1` (`-threads 2`), Freesound API (CC0/CC BY), ElevenLabs V4 manual (`voice.txt`), dan `short_qa.py`.
