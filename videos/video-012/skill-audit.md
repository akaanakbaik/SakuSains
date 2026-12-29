---
title: "Skill Audit & License Compliance Matrix: Video 012 (39 Repos)"
date: 2026-12-28
tags:
  - sakusains
  - video-012
  - skill-audit
  - licensing
status: gerbang-2-applied
---

# Audit Seluruh Skill & Kepatuhan Lisensi: Video 012

> **Cakupan Total:** **39 repositori GitHub unik** (21 unik dari 23 entri baru setelah deduplikasi `remotion-dev/skills` + split `anthropics/skills`, 15 skill lama termasuk `mromidev/claude-animated-shorts` yang juga ada di daftar baru, 1 `elevenlabs/skills`, dan **3 kandidat berkembang baru**).
> **Prinsip Kejujuran:** Tidak ada klaim penggunaan palsu. Pada Gerbang 1 status `"Planned"` menunjukkan skill terpasang dan dirancang untuk Gerbang 2; `"Applied (Gate 1)"` berarti instruksinya benar-benar dipakai untuk riset/audit/naskah/blueprint saat ini. Lihat registri global di [../../skill-registry.md](../../skill-registry.md).

---

## A. Skill & Repository Baru (22 entri / 21 repo unik; `remotion-dev/skills` dideduplikasi 1x)

| No | Nama Skill & Repo | Commit / Versi | Tujuan | Kemampuan Utama | Kelebihan | Kekurangan | Lisensi | Dependensi | Kompatibilitas VPS | Bagian Produksi Relevan | Cara Integrasi | Digunakan? / Status | Bukti atau Alasan Jujur |
|---:|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `remotion-dev/skills` *(duplikat entri #1 & #11 daftar awal, diaudit 1x)* | `2d814248b8` (v4.0.551) | Best practices Remotion resmi | Komposisi, timing, captions, markup, render, studio | Resmi, terstruktur (14 `SKILL.md`), selaras Remotion 4 | Tidak ada `LICENSE` standar di root (merujuk `remotion-license`) | Resmi Remotion (`remotion-license`) | Remotion 4, Node | Penuh | Blueprint timeline, komposisi 2.700f @ 45 FPS, render | Panduan utama struktur Remotion Gerbang 2 | **Planned (Gerbang 2)** | Terpasang di `.agents/skills/remotion-skills/`; mendasari `durationInFrames=2700` di `video-blueprint.md` |
| 2 | `motiondivision/motion` | `95c12c662d` | Library animasi React/web | Spring, scroll, gesture, layout animations | Ergonomis untuk UI React | Bentrok timeline bila dicampur GSAP/Remotion frame clock | MIT | React | Penuh | Tidak dipakai pada render utama | Tidak dipasang bersamaan GSAP | **Tidak digunakan** | Dilarang menumpuk 2 engine animasi pada elemen yang sama (aturan anti-konflik `SKILL.md`) |
| 3 | `PandhuWibowo/asia-3d-assets` | `d729790961` | Bank aset 3D lingkungan Asia | Model glTF/GLB bangunan & properti | CC BY 4.0 (komersial dengan atribusi) | Tidak mencakup anatomi biji jagung/popcorn | CC BY 4.0 | Three.js GLTFLoader | Penuh | Tidak relevan | Tidak diunduh | **Tidak digunakan** | Topik Video 012 membutuhkan model prosedural kernel popcorn & cutaway internal, bukan bangunan Asia |
| 4 | `fxrnands/kisalora-animation` | `57ed62e6bb` | Alur animasi 2.5D | Storytelling & komposisi bergaya | Gratis untuk monetisasi bersyarat | **Wajib mempertahankan tanda `"KISALORA ANIMATION"`** & larang redistribusi | Kisalora Animation v1.0 (terbatas) | Tidak dipasang | Secara teknis penuh | Konflik branding | **Diblokir / tidak disalin** | **Tidak digunakan (Blocked)** | Syarat branding pihak ketiga bertentangan dengan identitas SakuSains |
| 5 | `airbnb/lottie-web` | `bede03d25d` | Pemutar vektor Lottie JSON | SVG renderer deterministik (`goToAndStop`) | Ringan, tajam segala resolusi | JSON v5 sensitif di headless (`ty:"gr"+ty:"tr"+e/i/o` wajib) | MIT | `lottie-web` npm | Penuh | Aksen uap tipis, ring tekanan, pop burst SVG | `useLayoutEffect` + `delayRender` scrub frame | **Planned (Gerbang 2)** | Terbukti bekerja di Video 011 (`clean-bubbles.json`), direncanakan di `video-blueprint.md` |
| 6 | `Imbad0202/academic-research-skills` | `5eb1e98ca6` | Workflow riset akademik | Sistematisasi paper & sitasi | Alur riset rapi | **CC BY-NC 4.0 (Non-Commercial)** | **CC BY-NC 4.0** | N/A | N/A | Diblokir lisensi | **Tidak dipasang / tidak disalin** | **Tidak digunakan (Blocked)** | SakuSains berpotensi dimonetisasi; riset popcorn dilakukan independen di `research-notes.md` |
| 7 | `zainalsalamun/naltech-motion-skills` | `ee6dfb3c3f` | Editorial motion graphics anti-slop | Safe-zone 9:16, explainer 3D, time driving murni | Aturan anti-slop tajam, cocok vertikal | Fokus pada aturan umum | MIT | Tidak ada runtime berat | Penuh | Safe area, palet editorial, QA visual | Aturan diadopsi dalam `video-blueprint.md` | **Applied (Gate 1)** | Terpasang `.agents/skills/naltech-motion-skills/`; aturan safe-zone & pure frame time dipakai di blueprint |
| 8 | `KikiProjecto/nile-animator` | `e81339c318` | Workflow 2D/2.5D/3D | Quality contract & alur produksi | Checklist mutu rapi | Tidak ada file `LICENSE` root; butuh Blender untuk bagian 3D | Tidak pasti di root (notice MIT disebut di README) | Sebagian butuh Blender | Sebagian | Referensi quality contract | Audit saja, tidak disalin penuh | **Partially applied** | Prinsip quality contract diadaptasi secara konseptual ke checklist QA Gerbang 2 |
| 9 | `NiazMorshed2007/reanimate` | `3f7a55a298` | Analisis/evaluasi gerak animasi | Perbandingan frame & gerak | Bermanfaat untuk audit gerakan | Overlap dengan `short_qa.py` & inspeksi contact sheet | MIT | Analisis video | Terbatas | Evaluasi pasca-render | Tidak dipasang penuh | **Tidak digunakan** | Pengujian gerak Video 012 dilakukan dengan `short_qa.py` & contact sheets |
| 10 | `KodekaTeam/superior-skills` | `8d3a3dc9e1` | Engineering & documentation quality | Modular architecture, comment hygiene, UI contrast | 20 `SKILL.md` rapi & komprehensif | Umum (lintas domain software) | MIT | Tidak ada | Penuh | Struktur modul Gerbang 2 & hygiene komentar | Dipasang di `.agents/skills/superior-skills/` | **Planned (Gerbang 2)** | Arsitektur modular `src/three/`, `src/diagrams/`, `src/camera/`, `src/components/` direncanakan di blueprint |
| 11 | `greensock/gsap-skills` | `aed9cfd327` | Easing & choreography GSAP | `gsap.parseEase`, utility math, timeline | Easing presisi & halus | Dilarang memakai live RAF tween di Remotion | MIT | `gsap` npm | Penuh | Kurva easing 2D, kamera, subtitle | Hanya `gsap.parseEase(...)` deterministik murni | **Planned (Gerbang 2)** | Terbukti stabil di Video 011; tercantum di blueprint 2D & kamera |
| 12 | `LottieFiles/motion-design-skill` | `d77a9fc8cb` | Prinsip motion design | 3 pilar motion, 1/3 rule, anticipation/follow-through | Melarang animasi fade/linear malas | Referensi konseptual | MIT | Tidak ada | Penuh | Koreografi teks, diagram, Saku | Terpasang di `.agents/skills/motion-design-skill/` | **Applied (Gate 1)** | Prinsip 3 pilar & aturan 1/3 dipakai dalam perancangan `storyboard.md` & `video-blueprint.md` |
| 13 | `EL4CTEO/blender-skills` | `d26a324ab` | Standar Blender 5 PBR/lookdev/QA | Material, lighting, framing, UV, topology | 28 `SKILL.md` sangat detail | **Binary `blender` tidak ada di VPS** | MIT | Blender 5 (absen) | Panduan saja | PBR kulit kernel, endosperm, pencahayaan 4 titik | Diterjemahkan ke material PBR Three.js | **Partially applied** | Terpasang `.agents/skills/blender-skills/`; prinsip lookdev/roughness diadaptasi ke Three.js blueprint |
| 14 | `anthropics/skills` (`algorithmic-art`) | `719bc4d770` | Seni prosedural deterministik | Seeded PRNG, partikel, flow-field | Sepenuhnya deterministik per frame | Berbasis p5.js (perlu adaptasi ke Canvas2D/Three) | Apache-2.0 | Tanpa dep wajib | Penuh | Tekstur kulit kernel & uap ber-seed | PRNG ber-seed di `proceduralTextures.ts` & partikel uap | **Planned (Gerbang 2)** | Terpasang `.agents/skills/anthropics-algorithmic-art/` |
| 15 | `anthropics/skills` (`canvas-design`) | `719bc4d770` | Prinsip komposisi visual | Hierarki, ruang napas, typography staging | Kuat untuk kartu perbandingan 2D | Fokus statis/poster | Apache-2.0 | Tidak ada | Penuh | Diagram anatomi & komparasi biji normal vs dud | Terpasang `.agents/skills/anthropics-canvas-design/` | **Applied (Gate 1)** | Dipakai merancang tata letak non-penuh & ruang napas di `video-blueprint.md` |
| 16 | `nilbuild/developer-roadmap` | `27ec4d8759` | Roadmap belajar umum | Panduan kompetensi developer | Informatif umum | Bukan tool produksi video | Tidak terdeteksi di root | N/A | N/A | Tidak relevan | Audit saja | **Tidak digunakan** | Di luar cakupan produksi Video 012 |
| 17 | `dmtrKovalenko/fframes` | `2aaf8c37c8` | Renderer video Rust | Alternatif rendering cepat | Menarik untuk evaluasi jangka panjang | **`cargo`/`rustc` tidak terpasang di VPS** | MIT | Rust toolchain | Tidak siap | Tidak dipakai | Audit saja | **Tidak digunakan (Blocked)** | Tidak menggantikan Remotion yang sudah stabil & teruji |
| 18 | `Moh4696/open-3d-skills` | `abb53d2322` | Standar Three.js prosedural | PMREM IBL, ACES tone mapping, exploded view, `InstancedMesh` | Paling relevan untuk simulasi 3D Remotion | Berbasis `three@0.169` CPU `swangle` | MIT | Three.js | Penuh | Cutaway kernel, sistem tekanan, retak, ekspansi, uap | Terpasang `.agents/skills/open-3d-skills/` | **Planned (Gerbang 2)** | Diadopsi sebagai tulang punggung arsitektur Three.js di `video-blueprint.md` |
| 19 | `openfilm/openfilm` | `77601e7a2d` | Editor film kolaboratif | Editing visual berbasis agent | Menarik untuk masa depan | Butuh runtime desktop/GUI | MIT | Desktop GUI | Tidak tersedia | Tidak dipakai | Audit saja | **Tidak digunakan (Blocked)** | VPS bersifat headless Linux tanpa GUI |
| 20 | `ffroliva/gflow-cli` | `9d98050f85` | CLI Google Flow eksternal | Generasi gambar/video AI eksternal | Otomatisasi generatif | Butuh akun, auth, kuota/biaya berbayar | MIT | Akun eksternal | Blocked | Tidak dipakai | Tidak diaktifkan | **Tidak digunakan (Blocked)** | Membutuhkan persetujuan biaya & tidak diperlukan karena produksi murni kode + footage berlisensi |
| 21 | `artemnovitckii/claude-animation-skills` | `e225238a71` | 16 gaya visual explainer | `kurzgesagt`, `vox`, `minimalistic-graphics`, `zach-3d-films` | Blueprint komposisi sangat jelas | Risiko meniru gaya khas jika disalin mentah | MIT | Tidak ada | Penuh | Struktur 1 fakta/shot & kejelasan label | Ambil prinsip kejelasan; gaya tetap 100% SakuSains | **Applied (Gate 1)** | Terpasang `.agents/skills/claude-animation-skills/`; prinsip kejelasan cutaway dipakai di `storyboard.md` |
| 22 | `mromidev/claude-animated-shorts` | `e3b817b6af` | Pipeline short 9:16 2D+3D | Kamera gliding, `short_qa.py`, contact sheets | Terbukti di V001–V011 | Default pribadi (tanpa caption, Inggris) di-override SakuSains | MIT | Python/PIL/numpy/FFmpeg | Penuh | Pipeline & QA frame-by-frame | Terpasang `.agents/skills/animated-shorts/` | **Planned (Gerbang 2)** | `short_qa.py` wajib dijalankan untuk memvalidasi master 2.700 frame |

---

## B. Skill Lama yang Dipertahankan & Diaudit (15 Repo Unik)

| No | Nama Skill & Repo | Commit / Versi | Tujuan | Lisensi | Kompatibilitas VPS | Status Penggunaan | Bukti / Alasan Jujur |
|---:|---|---|---|---|---|---|---|
| 1 | `mromidev/claude-animated-shorts` | `e3b817b6af` | Pipeline short 9:16 & QA | MIT | Penuh | **Planned (Gerbang 2)** | Lihat Bagian A #22 |
| 2 | `haidrrrry/claude-remotion-skill` | `bab811d120` | Pola Remotion motion graphics | MIT | Penuh | **Planned (Gerbang 2)** | Terpasang `.agents/skills/claude-remotion-skill/`; pola still-check pra-render penuh |
| 3 | `miqdadbadjuber/anti-slop` | `52d3fb00f8` | Filter kualitas & keaslian | MIT | Penuh | **Applied (Gate 1)** | Plugin global `/root/.gemini/config/plugins/antislop/`; R-02 nol em-dash, R-17/R-36 fakta bersumber, R-29 palet 3+1, R-31 alasan 1 baris aktif di semua dokumen V012 |
| 4 | `Leonxlnx/taste-skill` | `033b4aa632` | Kurasi desain, tipografi, & ruang | MIT | Penuh | **Applied (Gate 1)** | Terpasang `.agents/skills/taste-skill/`; Design Read `ENERGY 2 / RHYTHM 3 / MOTION 3` di `video-blueprint.md` |
| 5 | `kurbitaev/ghost-editor` | N/A | Editorial pacing | N/A | N/A | **Tidak digunakan (Blocked)** | Repo HTTP 404 (unreachable); dipertahankan sebagai catatan historis, digantikan `ALUR.md` & `claude-shorts` |
| 6 | `agricidaniel/claude-shorts` | `a369fad9d8` | Retensi short-form & caption <= 2 baris | MIT | Sebagian (`faster-whisper` GPU absen) | **Applied (Gate 1)** | Terpasang `.agents/skills/claude-shorts/`; hook 1–3s & aturan subtitle <= 2 baris diterapkan di blueprint |
| 7 | `claudeai-x/threejs-skills` | N/A | Pola Three.js lama | N/A | N/A | **Tidak digunakan (Blocked)** | Repo HTTP 404 (unreachable); digantikan `Moh4696/open-3d-skills` |
| 8 | `OpenAEC-Foundation/Three.js-Claude-Skill-Package` | `6c190f0db9` | Stabilitas scene graph Three.js | MIT | Penuh | **Planned (Gerbang 2)** | Audit README; prinsip `near/far` ketat & anti z-fighting wajib di blueprint 3D |
| 9 | `iart-ai/motion-skills` | `eaa73411fc` | Alur *deliver-and-verify* | MIT | Penuh | **Planned (Gerbang 2)** | Inspeksi still tiap shot sebelum render panjang 2.700 frame |
| 10 | `Barty-Bart/motion-graphics` | `3d83d987d6` | *One-thread visual journey* | MIT | Sebagian (SAM 2 butuh GPU) | **Applied (Gate 1)** | Terpasang `.agents/skills/motion-graphics/`; alur kontinu kernel -> internal -> retak -> popping -> mangkuk |
| 11 | `mattypark/Motion-graphics-skill` | `5db5896235` | Motion graphics template | **All Rights Reserved** | N/A | **Tidak digunakan (Blocked)** | Hak cipta proprietary; tidak dipasang/disalin |
| 12 | `LPengYang/MotionClone` | `8b3d937f00` | Pemisahan gerak kamera vs objek | Tidak ada `LICENSE` di root | Tidak kompatibel (CUDA GPU) | **Partially applied** | Hanya prinsip konseptual pemisahan *global camera trajectory* vs *local kernel motion* |
| 13 | `heygen-com/hyperframes` | `83a24aea47` | Konsep push-in/pull-back & *seam craft* | Apache-2.0 | Sebagian | **Applied (Gate 1)** | Prinsip vektor Z-push/pull-back diterapkan di `storyboard.md` tanpa menambah pipeline tandingan |
| 14 | `zhuyansen/awesome-claude-video-skills` | `9250ecee8a` | Katalog indeks kurasi skill | CC0 1.0 (indeks saja) | Penuh sebagai indeks | **Applied (Gate 1)** | Referensi verifikasi tiap lisensi repo secara terpisah |
| 15 | `obsidianmd/obsidian-skills` | `43d0e1faa2` | Frontmatter YAML, wikilinks, callouts, Bases, Canvas | MIT | Penuh | **Applied (Gate 1)** | Terpasang `.agents/skills/obsidian-skills/`; dipakai di seluruh dokumen & `memory.md` V012 |

---

## C. Skill Resmi ElevenLabs (`elevenlabs/skills`, `0b96c4747d`, MIT)

Terpasang lokal di `.agents/skills/elevenlabs-skills/` (13 `SKILL.md`). **Aturan Kritis:** SakuSains menggunakan **workflow manual Web UI ElevenLabs V4** (`voice.txt` + `voice-direction.md`). Tidak ada pemanggilan API berbayar otomatis, dan tidak ada API key yang diminta, dibaca, atau dicetak.

| Modul ElevenLabs Skill | Kemampuan Utama | Kelebihan / Catatan V4 | Kompatibilitas Workflow SakuSains | Status di Video 012 |
|---|---|---|---|---|
| **`text-to-speech`** | Sintesis suara `eleven_v4` (90+ bahasa), inline Audio Tags, `stability` & `similarity_boost` | **V4 tidak mendukung `style`, `speed`, atau SSML `<break>`**; pakai Audio Tags & tanda baca | Sangat relevan untuk menyusun `voice.txt` manual | **Applied (Gate 1)**: mendasari format `voice.txt` & `voice-direction.md` (0 SSML `<break>`) |
| **`speech-to-text`** | Transkripsi Scribe v3 + timestamp per kata | Akurat untuk forced alignment / subtitle | **Tidak dijalankan** (butuh `ELEVENLABS_API_KEY` berbayar) | **Tidak digunakan**: Gerbang 2 memakai fallback lokal gratis `numpy 10ms RMS VAD` + `ffmpeg silencedetect` |
| **`sound-effects`** | Generasi SFX teks-ke-audio (`eleven_text_to_sound_v3`) | Mendukung `loop` & `duration_seconds` | Dihemat kredit; prioritas Freesound CC0/CC BY dulu | **Tidak digunakan**: kecuali disetujui eksplisit pemilik proyek di Gerbang 2 bila SFX popcorn tidak tersedia memadai |
| **`music`** | Generasi musik instrumental (`music_v2_5`) | Mendukung composition plan bertahap | Dihemat kredit; prioritas Freesound CC BY/CC0 | **Tidak digunakan**: dicari di Freesound dulu pada Gerbang 2 |
| **`voice-isolator`** | Pembersihan noise / isolasi vokal | Bagus untuk rekaman lapangan bising | Tidak relevan untuk TTS ElevenLabs V4 yang sudah bersih | **Tidak digunakan**: Gerbang 2 cukup `highpass=80` + EQ ringan |
| **`voice-changer`** | Speech-to-speech ubah warna suara sambil jaga emosi | Berguna untuk dubbing/karakter berbeda | Tidak diperlukan; narasi memakai satu suara konsisten (`Afri`) | **Tidak digunakan** |

---

## D. Evaluasi 3 Skill Tambahan yang Sedang Berkembang (Audit Baru 2026-12-28)

| Nama Skill & Repo | Commit / Branch | Lisensi | Kemampuan & Evaluasi Spesifik | Kekurangan / Batasan VPS | Cara Integrasi (Tanpa Menyalin Desain/Aset) | Status di Video 012 |
|---|---|---|---|---|---|---|
| **`Leonxlnx/cinetic`** (Cinetic Studio 3.1) | `07e41b240a` (`main`, pushed `2026-12-26`) | **MIT** | Dievaluasi pada: (1) *Motion direction* (3 pembukaan berbeda, satu *visual rule* lintas cut); (2) *Phrasing & timing narasi* (menautkan tiap kata/frasa ke waveform); (3) *Frame-by-frame review* (inspeksi frame berurutan di sekitar *join*, kontak, & teks); (4) *Audio-aware editing* (antisipasi suara, attack di titik kontak, tail melintasi cut, tes mono & pelan); (5) *Visual rhythm* (potong pengulangan, beri jeda baca akhir 1–1.5s); (6) *Export QA* (warna, timestamp, ukuran, decoding). | Tool lokalnya memakai Python `skia-python`, `uharfbuzz`, `opencv-python-headless`, & Playwright (tidak terpasang di VPS dan bukan pengganti Remotion). | **Adopsi prinsip & disiplin** (*1 visual rule*, *join frame inspection*, *attack-on-contact audio*, *quiet/mono check*, clean still ending) ke dalam `video-blueprint.md`, `audio-cues.md`, dan checklist QA Gerbang 2. | **Applied (Gate 1, prinsip)** |
| **`TiElixir/blender-anything`** | `04adc9f149` (`main`, pushed `2026-12-26`) | **MIT** | Dievaluasi pada: (1) *Rekonstruksi adegan nyata* (skala fisik dari 1 ukuran nyata acuan); (2) *Kamera & perspektif* (solve kamera mengikuti arah gerak footage); (3) *Material & pencahayaan* (fit eksposur, warna cahaya, & *lens glow* terhadap footage); (4) *Pencocokan footage vs 3D* (tabel bukti: mana terukur, estimasi, atau asumsi). | Membutuhkan **Blender 5** + Python `scipy` (keduanya tidak terpasang di VPS headless). | **Adopsi prinsip** pencocokan eksposur, *white balance*, arah cahaya, skala relatif kernel (~5–8 mm), dan pelabelan jujur (*terukur* vs *konseptual*) pada jembatan footage nyata ke 3D di Gerbang 2. | **Partially applied (prinsip)** |
| **`doorlessai/explainer-video`** | `342e7a0d4e` (`main`) | **MIT** | Dievaluasi pada: (1) *Referensi visual edukasi* (alur visual jernih, tanpa halusinasi AI video); (2) *Struktur cutaway* (diagram berlapis teratur); (3) *Visualisasi konsep ilmiah* (Three.js/Canvas/SVG deterministik); (4) *Komposisi 2D & 3D* (sinkronisasi vertikal 9:16); (5) *Sistem pengecekan layout* (`readcheck` overlap & batas teks di 9:16). | Mengemas 133 gaya meniru kanal YouTube lain (`Vox`, `Kurzgesagt`, dll.) & `edge-tts`; **dilarang** menyalin gaya khas kreator lain atau mengganti ElevenLabs V4. | **Adopsi prinsip** struktur cutaway jelas & pemeriksaan overlap/batas teks otomatis (`readcheck`-style) pada still/layout Gerbang 2, sementara seluruh estetika, palet, dan karakter **100% orisinal SakuSains**. | **Partially applied (prinsip)** |

---

## E. Ringkasan Aturan Lisensi & Pemisahan Aset

1. **Diblokir Tegas (Tidak Dipasang / Tidak Disalin):**
   - `Imbad0202/academic-research-skills` (`CC BY-NC 4.0`, membatasi penggunaan komersial/monetisasi).
   - `fxrnands/kisalora-animation` (wajib watermark `"KISALORA ANIMATION"`).
   - `mattypark/Motion-graphics-skill` (`All Rights Reserved`).
2. **Aturan Lisensi Per-Aset (Gerbang 2):**
   - Lisensi repositori **tidak pernah** disamakan dengan lisensi model, tekstur, font, footage, musik, atau SFX di dalamnya.
   - Setiap aset eksternal wajib dicatat satu per satu di `asset-register.md` (URL sumber, pembuat, lisensi, hak komersial, atribusi wajib, tanggal akses, path lokal, dan shot pemakai).
   - Prioritas hanya: **Pixabay Content License**, **CC0 1.0**, **CC BY 3.0 / 4.0** (dengan atribusi lengkap di `captionandtag.md`). **Nol** CC BY-NC, **nol** watermark.
