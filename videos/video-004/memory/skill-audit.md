---
title: "Audit & Integrasi Seluruh Skill Produksi Video 004"
date: 2026-12-02
tags:
  - sakusains
  - video-004
  - skills-audit
  - workflow
aliases:
  - Skill Audit Video 004
status: completed
---

# Audit Lengkap & Penerapan Skill Produksi Video 004

> [!note] Transparansi Audit Skill
> Seluruh daftar skill wajib (entri 1-16, dengan entri 12 & 13 merujuk ke satu repository `LPengYang/MotionClone`) ditambah repository resmi `elevenlabs/skills` dan tiga halaman dokumentasi resmi ElevenLabs telah diperiksa langsung melalui kloning repository, pembacaan `README.md`, pembacaan `SKILL.md`, dan verifikasi kompatibilitas terhadap environment produksi Linux headless (`Remotion 4.0.240`, `Three.js 0.169.0`, `@react-three/fiber 8.17.10`, `FFmpeg 6.1.1`, `Python 3.12`, tanpa GPU fisik diskrit, menggunakan `swangle`).

---

## 1. Catatan Resolusi URL Repository yang Tidak Ditemukan Langsung

Dua URL pada daftar awal mengembalikan HTTP 404 karena perbedaan ejaan nama akun GitHub:
1. **Entri #5 (`https://github.com/kurbitaev/ghost-editor`):** Akun `kurbitaev` tidak ditemukan (404). Pencarian GitHub API mengonfirmasi repository aslinya berada di **`https://github.com/kurbaitaev/ghost-editor`** (*Open-source AI video editor for Claude Code*). Repository asli berhasil di-clone dan `SKILL.md`-nya diaudit penuh.
2. **Entri #7 (`https://github.com/claudeai-x/threejs-skills`):** Akun `claudeai-x` tidak ditemukan (404). Pencarian GitHub API mengonfirmasi repository resminya berada di **`https://github.com/CloudAI-X/threejs-skills`** (*13 modular Three.js & R3F skills*). Repository asli berhasil di-clone dan seluruh sub-skill relevan diaudit penuh.
3. **Entri #12 & #13 (`https://github.com/LPengYang/MotionClone`):** Tercatat sebagai dua entri yang merujuk ke satu repository riset visi komputer yang sama; di-clone satu kali dan diaudit secara jujur.

---

## 2. Matriks Audit & Penerapan Nyata per Repository

### 1. `mromidev/claude-animated-shorts` (Sudah terpasang di `.agents/skills/animated-shorts`)
- **Isi & Kompatibilitas:** Pipeline cerita pendek vertikal 1080x1920 30 FPS berbasis `Three.js + Remotion`, lengkap dengan skrip QA per-frame `short_qa.py` dan `sbs_sheet.py`. Sangat kompatibel.
- **Penerapan pada Video 004:**
  - Interpolasi kamera berbasis `smootherStep` (durasi transisi 18-42 frame), *continuous creeping push-in* pada setiap *hold* agar bebas *frozen span* (`>= 12 frame = 0`), dan sedikit *camera roll* (`0.01 - 0.03 rad`) saat orbit/dolly.
  - Aturan *readability traps*: tidak ada properti terlalu dekat lensa yang terpotong menjadi gumpalan di tepi layar; karakter 2D memiliki ritme kedip deterministik 4 frame setiap ~1.8 detik.
  - Menjalankan `short_qa.py` pada output video dengan `shots.json` untuk memverifikasi `0 black frames`, `0 unplanned white flashes`, `0 frozen spans >= 12f`, kontak sheet per 60 frame, dan metrik loudness `ebur128`.

### 2. `haidrrrry/claude-remotion-skill` (`remotion-motion-graphics/SKILL.md`)
- **Isi & Kompatibilitas:** 10 aturan wajib motion graphics Remotion + pola animasi React/TypeScript deterministik. 100% kompatibel.
- **Penerapan pada Video 004:**
  - **Nol interpolasi linear mentah:** seluruh `interpolate()` menggunakan kurva easing atau `smootherStep` dengan `extrapolateLeft/Right: "clamp"`.
  - **Multi-property entrances & faster exits:** setiap label ilmiah dan kartu kesimpulan masuk dengan kombinasi `opacity + translateY + scale` (~16-20 frame) dan keluar lebih cepat (~10 frame).
  - **Staggered choreography:** kemunculan label jaringan otak dan item kesimpulan diberi jeda bertahap 4-6 frame, tidak pernah muncul serentak.
  - **Satu sumber tema terpusat** di `src/timeline.ts` (`PALETTE`, `FONT_FAMILY`, `SHOTS`, `SUBTITLES`).
  - **Mandatory Verify Loop:** render -> ekstrak still frame setiap adegan -> inspeksi visual -> perbaiki -> render ulang.

### 3. `miqdadbadjuber/anti-slop` (Terpasang lokal + diaudit penuh: `antislop`, `antislop-code`, `antislop-copywriting`, `antislop-ui`, `antislop-human`, `antislop-layoutmobile`)
- **Isi & Kompatibilitas:** 40 aturan kualitas (Hard Gate, Purpose-Gate, Quality Locks) + Liveliness Toolkit (3 Dials). 100% kompatibel.
- **Penerapan pada Video 004:**
  - **R-02 & `antislop-copywriting`:** Nol karakter *em dash* (`—`) pada `voiceover.txt`, subtitle, label UI, maupun caption; nol kalimat pembuka klise AI ("Mari kita selami") atau klaim tanpa sumber.
  - **R-25 Contrast:** Seluruh teks label dan subtitle diuji kontras tinggi WCAG AA/AAA terhadap area latar paling terang maupun paling gelap.
  - **R-29 & R-31 Palette + Written Purpose:** Palet dibatasi 3 kelompok warna inti + 1 aksen fungsional, dan setiap keputusan visual ditulis alasan satu barisnya di [[visual-direction]].
  - **`antislop-code`:** Seluruh kode sumber di `src/` dan `remotion.config.ts` bersih dari komentar AI-slop yang merestatement kode.

### 4. `Leonxlnx/taste-skill` (`skills/taste-skill/SKILL.md`)
- **Isi & Kompatibilitas:** Standar kurasi visual anti-template (satu fokus per layar, margin kiri-kanan seimbang, diagram terstruktur dengan hub dan aliran sinyal). Prinsip desainnya kompatibel langsung; hook CLI khusus halaman web statis (`gate.mjs`) tidak dijalankan karena output proyek ini adalah video MP4 Remotion, bukan situs HTML multi-breakpoint.
- **Penerapan pada Video 004:**
  - Margin kiri-kanan simetris (`84px`), satu gagasan ilmiah utama per adegan, tidak ada ruang kosong mati (*never an empty ground*), serta diagram saraf yang menunjukkan aliran kausal jelas (batang otak -> sumsum tulang belakang; korteks visual/amigdala/hipokampus -> dunia mimpi).

### 5. `kurbaitaev/ghost-editor` (Resolusi dari `kurbitaev/ghost-editor`)
- **Isi & Kompatibilitas:** Editor video vertikal 1080x1920 untuk *talking-head reels* (pemotongan jeda, caption yang tidak pernah menutupi wajah, penempatan reaksi tepat pada atau sesudah *punchline*, level SFX terukur terhadap suara). Pipeline pemotongan *raw camera take* tidak dipakai karena Video 004 adalah animasi penuh, tetapi aturan ritme dan caption diterapkan langsung.
- **Penerapan pada Video 004:**
  - Caption tidak pernah menutupi wajah karakter (Arka maupun Saku) atau fokus anatomi utama.
  - Elemen humor visual ringan ("tidak ikut berlari di kasur") muncul tepat menyertai *punch word* narasi, tidak mendahului kalimatnya.
  - Hirarki audio ketat: suara narator selalu memimpin di atas SFX dan musik.

### 6. `agricidaniel/claude-shorts` (`SKILL.md`)
- **Isi & Kompatibilitas:** Pipeline shortform vertikal 9:16 (penyelarasan batas kalimat ke titik potong audio alami, gaya subtitle bersih & kontras tinggi untuk TikTok/Reels/Shorts). Modul ekstraksi klip panjang dengan GPU `faster-whisper` dicatat sebagai referensi tahap integrasi `narration.mp3`.
- **Penerapan pada Video 004:**
  - Pemenggalan 14 segmen subtitle berdasarkan kesatuan frasa makna alami (maksimal 2 baris, rata-rata 7-9 kata per tampilan) dengan *keyword highlight* selektif pada satu istilah ilmiah inti per segmen.

### 7. `CloudAI-X/threejs-skills` (Resolusi dari `claudeai-x/threejs-skills`)
- **Isi & Kompatibilitas:** 13 modul Three.js modern (`threejs-fundamentals`, `threejs-geometry`, `threejs-materials`, `threejs-lighting`, `threejs-shaders`, `threejs-animation`, `threejs-react-three-fiber`, `threejs-performance`, dll.). Catatan kompatibilitas: repo ini menargetkan r186/R3F 9, sehingga fitur khusus r186 (`WebGPURenderer`/TSL) tidak dipakai pada stack stabil kita (`three@0.169.0` + `@react-three/fiber@8.17.10` + `swangle`), sedangkan praktik geometri prosedural, vertex coloring, `InstancedMesh`, pencahayaan multi-titik, dan tone mapping sRGB diterapkan penuh.
- **Penerapan pada Video 004:**
  - Pembuatan geometri korteks otak berlekuk (*gyri & sulci*) melalui deformasi matematis deterministik + *vertex colors* untuk kedalaman celah sulkus.
  - Penggunaan `TubeGeometry` di sepanjang `CatmullRomCurve3` untuk dendrit/akson neuron piramidal dan `InstancedMesh` untuk partikel vesikel sinaptik serta debu cahaya bulan (efisien di CPU/swangle).
  - Setup pencahayaan sinematik 4 lapis: `hemisphereLight` + *moonlight/key* `directionalLight` + *rim* `directionalLight` + *localized* `pointLight` untuk aktivitas saraf.

### 8. `OpenAEC-Foundation/Three.js-Claude-Skill-Package`
- **Isi & Kompatibilitas:** 24 skill struktur scene graph, matematika 3D, optimasi model, dan pencegahan error rendering (`threejs-errors-rendering`, `threejs-errors-performance`, `threejs-core-math`). 100% kompatibel.
- **Penerapan pada Video 004:**
  - Pencegahan *black screen*, *z-fighting*, dan *camera clipping*: rasio `near/far` kamera dijaga ketat (`near: 0.12`, `far: 60`), `camera.updateProjectionMatrix()` selalu dipanggil saat `fov` berubah di dalam `DeterministicCamera`, material transparan memakai `depthWrite={false}` secara tepat agar tidak menimbulkan artefak urutan render pada selubung korteks semi-transparan, dan seluruh geometri statis di-memoisasi dengan `useMemo` agar bebas alokasi ulang per frame.

### 9. `iart-ai/motion-skills`
- **Isi & Kompatibilitas:** Repositori payung (*showcase*) untuk 19 paket motion skills beserta toolkit verifikasi POSIX `tools/verify/` (`contact-sheet.sh`, `probe-mp4.sh`, `seek-shot.sh`). Skrip verifikasi `ffmpeg`/`ffprobe` 100% kompatibel di Linux.
- **Penerapan pada Video 004:**
  - Menerapkan workflow *deliver-and-verify*: ekstraksi frame awal/tengah/akhir tiap adegan, pembuatan *contact sheet* gabungan seluruh scene untuk inspeksi satu pandangan, serta verifikasi kontrak teknis MP4 (`1080x1920`, `30 fps`, `h264 High L4.0`, `yuv420p`, `bt709`).

### 10. `Barty-Bart/motion-graphics` (`explainer-engaging`, `motion-broll`, `sound-effects`)
- **Isi & Kompatibilitas:** Paket 6 skill video pendek termasuk penceritaan satu alur sinambung (`explainer-engaging`: satu fokus visual bergerak mengalir menembus tahapan proses) dan desain efek suara terukur (`sound-effects`: SFX mendahului gerakan 2 frame untuk whoosh halus, prioritas `voiceover > SFX > music`, target `-16 LUFS` dan peak aman).
- **Penerapan pada Video 004:**
  - Merancang perjalanan visual sinambung (*one-thread journey*): kamar tidur -> kepala -> korteks otak -> jaringan neuron -> dunia mimpi -> studio kesimpulan.
  - Menyusun tabel cue SFX presisi berbasis frame dan sintesis audio preview deterministik + skrip mixing final dengan ducking musik di bawah narasi.

### 11. `mattypark/Motion-graphics-skill` (`skills/motion-video-director/SKILL.md`)
- **Isi & Kompatibilitas:** Panduan sutradara motion video: struktur Hook (0-3s) -> Penjelasan -> Bukti Mekanisme -> Penutup, *editing intensity level 3 (Educational)*, batas teks layar `<= 6-8 kata` pada label infografik, dan siklus *fast preview sheet* sebelum render akhir.
- **Penerapan pada Video 004:**
  - Mengatur intensitas penyuntingan pada **Level 3 (Educational Documentary)**: kamera hidup dan diagram jelas tanpa glitch/flash berlebihan yang mengganggu materi sains; setiap badge/label anatomi dibatasi singkat (2-5 kata) agar terbaca instan di ponsel.

### 12 & 13. `LPengYang/MotionClone` (Dua entri merujuk satu repo)
- **Isi & Kompatibilitas:** Repositori riset akademik (*arXiv:2406.05338*) untuk transfer gerak video berbasis model difusi Stable Diffusion v1.5 + Conda + GPU CUDA VRAM besar. **Catatan jujur kompatibilitas:** Eksekusi model difusi MotionClone tidak dapat dijalankan secara langsung pada server CPU headless tanpa GPU CUDA, dan juga tidak cocok untuk animasi anatomi deterministik bebas halusinasi.
- **Penerapan Prinsip Konseptual pada Video 004:**
  - Mengadopsi dekomposisi inti dari paper MotionClone, yaitu pemisahan tegas antara **Global Camera Trajectory** (gerak kamera makro berkesinambungan di `cameraRig.ts`) dan **Local Subject Motion** (napas dada, kedipan/gerakan mata REM, rambatan pulsa sinaptik, serta ayunan objek mimpi) sehingga gerak kamera dan gerak lokal subjek tidak saling bertabrakan atau terasa kaku.

### 14. `heygen-com/hyperframes` (`motion-doctrine`, `seam-craft`, `captions-overlay`, `cut-the-curve`)
- **Isi & Kompatibilitas:** Mesin komposisi HTML tersendiri tidak perlu menggantikan Remotion (karena instruksi utama menetapkan Remotion sebagai sistem utama), tetapi 4 sub-skill doktrin sinematografinya sangat relevan dan 100% dapat diterapkan ke Remotion:
  - **`motion-doctrine` (The Vector Law):** Cara Adegan A keluar menentukan cara Adegan B masuk (sumbu sama, arah sama, tidak membalik arah Z secara mendadak pada sambungan *zoom-through*). Gerak Z maju (*push-in*) dipakai khusus saat menyelam lebih dalam ke pikiran/otak/mimpi; gerak Z mundur (*pull-back*) dipakai untuk merangkum kesimpulan.
  - **`seam-craft`:** Transisi antardunia (kamar -> otak -> mimpi) menggunakan *carrier element* dan *cross-dissolve* terukur di tengah gerak (*cut mid-motion*), bebas *white flash* tak terencana.
  - **`captions-overlay`:** Subtitle diperlakukan sebagai **overlay di atas film penuh (1080x1920)**, BUKAN sabuk kosong yang memotong latar belakang di bagian bawah layar (memperbaiki kelemahan ruang kosong bawah pada Video 003), sambil tetap menempatkan posisi rel subtitle di *lower-middle* (`bottom: 420px`) sesuai `production-guide.md`.

### 15. `zhuyansen/awesome-claude-video-skills`
- **Isi & Kompatibilitas:** Katalog kurasi & tolok ukur pengujian 16+ video skills. Menetapkan 4 pemeriksaan dasar wajib pada setiap film yang dihasilkan kode: file dapat diputar normal, durasi & resolusi tepat sesuai kontrak, seluruh teks pada layar terbaca jelas pada sampel frame berkala, dan gambar bergerak dinamis (bebas tampilan *default* generik).
- **Penerapan pada Video 004:** Digunakan sebagai daftar periksa evaluasi independen pada tahap QA sebelum pengiriman.

### 16. `obsidianmd/obsidian-skills` (`obsidian-markdown`, `obsidian-bases`, `json-canvas`)
- **Isi & Kompatibilitas:** Spesifikasi resmi penulisan *Obsidian Flavored Markdown* (YAML frontmatter properties, `[[wikilinks]]`, `> [!callout]`, blok referensi), `.base` YAML database views, dan `JSON Canvas 1.0` (`.canvas`). 100% kompatibel.
- **Penerapan pada Video 004:**
  - Seluruh dokumentasi riset dan memory Video 004 (`research.md`, `memory.md`, `memory/production-memory.md`, `memory/skill-audit.md`) ditulis mengikuti standar `obsidian-markdown` dengan frontmatter terstruktur, wikilinks antardokumen, dan callouts.
  - Menyediakan peta arsitektur visual `memory/production-map.canvas` (tervalidasi JSON parser sesuai aturan `json-canvas`) dan indeks `memory/deliverables.base` sesuai `obsidian-bases`.

### 17. `elevenlabs/skills` (`text-to-speech`, `sound-effects`) & Dokumentasi Resmi ElevenLabs
- **Isi & Kompatibilitas:** Panduan model `eleven_v4` (90+ bahasa, dukungan *audio tags* ekspresif dalam kurung siku `[...]`, dukungan tanda baca elipsis `...`, larangan SSML `<break>` pada v3/v4, pengaturan *Stability* & *Similarity*) serta perancangan prompt efek suara spesifik (`sound-effects`) dan *Voice Design* (`Native Indonesian... Broadcast/Studio quality...` tanpa kata efek seperti reverb/echo).
- **Penerapan pada Video 004:**
  - Sesuai aturan proyek, **tidak menggunakan API ElevenLabs**; menyiapkan `voiceover.txt` tunggal yang dioptimalkan khusus untuk input manual Web UI **Eleven v4** (5 audio tags kontekstual berbahasa Inggris, penulisan `"non-REM"` agar pelafalan Indonesia mulus, tanda baca ritmis tanpa SSML `<break>`) serta panduan *Voice Design / Voice Settings* dan rancangan SFX di [[audio-guide]].

---

## 3. Sintesis Workflow Terpadu (Bebas Duplikasi)

Agar ke-17 sumber skill tidak tumpang tindih, perannya digabungkan ke dalam satu jalur produksi tunggal:
1. **Riset & Copywriting:** Sumber ilmiah peer-reviewed + filter bahasa `anti-slop` (`antislop-copywriting`).
2. **Penyutradaraan & Transisi:** Struktur `Motion-graphics-skill` + *one-thread journey* `Barty-Bart/motion-graphics` + *Vector Law & Seam Craft* `hyperframes` + dekomposisi kamera/subjek `MotionClone`.
3. **Arsitektur 3D & 2D:** Remotion deterministik (`claude-remotion-skill`) + geometri/material/lighting R3F (`CloudAI-X/threejs-skills` & `OpenAEC-Foundation`) + karakter konsisten `Saku.md` + tata letak bersih `taste-skill` + aturan overlay `captions-overlay` & `claude-shorts` & `ghost-editor`.
4. **Suara:** Prompting manual Eleven v4 (`elevenlabs/skills` + official docs) + hierarki mixing `-16 LUFS` (`Barty-Bart/sound-effects` + `claude-animated-shorts`).
5. **Verifikasi & Dokumentasi:** Inspeksi frame Remotion + `short_qa.py` (`claude-animated-shorts`) + prinsip verifikasi `iart-ai/motion-skills` & `awesome-claude-video-skills` + pencatatan pengetahuan di sistem `obsidian-skills`.
