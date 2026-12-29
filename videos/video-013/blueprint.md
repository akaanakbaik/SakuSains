---
title: "Production Blueprint: SakuSains Video 013 (The Invisible Force)"
date: 2026-12-29
tags:
  - sakusains
  - video-013
  - blueprint
  - storyboard
status: final-uploaded-owscdn
---

# Blueprint Produksi: SakuSains Video 013 (*The Invisible Force*)

> **Judul Utama:** Kenapa Magnet Bisa Menarik Besi Tanpa Menyentuhnya?
> **Working Title:** *The Invisible Force*
> **Tagline:** SakuSains. Kenali Dunia, Pahami Sains!
> **Status Tahap Ini:** **Tahap 1 Selesai (Riset, Konsep, Storyboard, Arahan Audio, & `voice.txt`).** Belum ada source code Remotion/Three.js, instalasi paket npm, unduhan aset, atau rendering yang dijalankan. Menunggu MP3 ElevenLabs V4 dari pemilik proyek.

---

## 1. Spesifikasi Teknis Wajib (Terkunci)

| Parameter | Ketentuan Video 013 | Catatan Deterministik |
|---|---|---|
| Resolusi | `1080 × 1920` | Full-bleed vertikal tanpa sabuk kosong |
| Aspect Ratio | `9:16` | Standar TikTok, Reels, YouTube Shorts, Facebook Reels |
| Frame Rate | **`45 FPS` native** | Dilarang 30 FPS; blink Saku `6 frame` (`~133 ms`) |
| Durasi | **Tepat `60,0 detik`** (atau `59,9 detik`) | Dilarang dipangkas menjadi 50–55 detik |
| Target Frame | **`2.700 frame`** (`60.0s × 45 FPS`) | Atau `2.696 frame` bila `59.91s` setelah penyesuaian audio final |
| Container & Codec | `MP4`, `H.264 / AVC` (`High`, Level `4.0`, `CRF 16`) | `+faststart` untuk streaming mulus |
| Pixel Format & Warna | `yuv420p`, **`BT.709`** | Tag `color_primaries/trc/colorspace = bt709` eksplisit |
| Audio | `AAC LC`, `48 kHz`, Stereo | Target **`-16.0 ± 0.5 LUFS`**, True Peak **`<= -1.0 dBTP`** |
| Determinisme Animasi | **100% berbasis `useCurrentFrame()`** | Dilarang `Date.now()`, `performance.now()`, `Math.random()` tanpa seed, atau live RAF tween |

---

## 2. Audit Dokumentasi Global & Resolusi Konflik

Seluruh dokumentasi inti di `/root/sakusains/SakuSains` telah dibaca (`README.md`, `Brand.md`, `Saku.md`, `ALUR.md`, `production-guide.md`, `EFFECTSOUND.md`, `SKILL.md`, `skill-registry.md`, `chac/README.md`, serta referensi `video-011` dan `video-012`). Konflik yang ditemukan dan keputusan resminya:

| Konflik | Sumber yang Berbeda | Keputusan Resmi Video 013 | Alasan |
|---|---|---|---|
| **Durasi** | `Brand.md` (`~30s`) & `ALUR.md`/`SKILL.md` (`50–55s`, maks `57s`) vs Master Prompt V013 (`tepat 60 detik / 59,9 detik`) | **Tepat `60,0 detik` (`2.700 frame @ 45 FPS`)** | Arahan eksplisit episode Video 013 (selaras override Video 012 dan klausa fleksibilitas `Brand.md`) |
| **Nama file naskah TTS** | `production-guide.md` Sec 13 (`voiceover.txt`) vs `EFFECTSOUND.md` v2.0.0, V005–V012, & Master Prompt (`voice.txt`) | **`voice.txt`** | Standar terbaru proyek sejak Video 005 |
| **Em-dash (`—`)** | Master Prompt Sec 8.3 menyebut em-dash sebagai opsi jeda vs `antislop` R-02, `ALUR.md`, `SKILL.md` v3.1.0 melarang `—` pada naskah & subtitle | **`0` em-dash di `voice.txt`, teks layar, dan dokumen V013** | Kepatuhan ketat `antislop` R-02 tanpa mengorbankan naturalitas vokal (jeda diganti koma, titik, 1 elipsis, dan 2 `[pause]`) |
| **Tagline penutup** | `ALUR.md`/`EFFECTSOUND.md` mewajibkan `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!` | **Dipakai persis di akhir `voice.txt`** setelah kalimat `[peaceful, warm]` | Menjaga audio signature SakuSains sekaligus transisi emosional hangat |
| **Lokasi Obsidian vault** | Master Prompt meminta cek `/datas/obsidian-vault` | **Tidak ada di VPS** (`/datas` hanya berisi `aio-dl` & `downloads`) | Dicatat jujur; memori Obsidian SakuSains tetap disimpan per-episode di `videos/video-013/memory.md` dan `memory/` pada Tahap 2 |
| **Sumber SFX** | `EFFECTSOUND.md` mengutamakan Freesound CC0/CC BY (hemat kredit) vs Master Prompt Sec 10.3–10.4 meminta `sfx-prompts.md` ElevenLabs SFX | **Dua jalur terpadu:** `sfx-prompts.md` lengkap (<= 450 char) + query fallback Freesound | Pemilik proyek dapat memilih ElevenLabs SFX manual untuk hasil unik, atau Freesound CC0/CC BY tanpa biaya kredit; **0 SFX** dibuat di Tahap 1 |
| **Owens CDN "scraper"** | Master Prompt Sec 17 meminta audit "Owens CDN scraper" | **Tidak ada scraper di repo**; yang tersedia adalah **API Upload OwsCDN** (`https://cdn.owens.my.id/api.php`, `expire=never`) di `SKILL.md` Sec 11 | Dicatat jujur; endpoint upload hanya digunakan di akhir Tahap 2 setelah video final lolos QA |

---

## 3. Konsep Kreatif & Storyline Baru (*The Invisible Force*)

**Premis:** Gaya yang tidak terlihat, tetapi benar-benar menggerakkan benda.
**Benang merah perjalanan visual (*One-Thread Visual Journey*):**
Benda nyata di meja -> ruang kosong yang tampak sepi -> medan magnet tak terlihat -> masuk menembus permukaan besi -> domain magnetik acak -> pergeseran & penyearahan domain -> magnetisasi induksi & tarikan menempel -> perbandingan logam lain -> kembali ke paku di atas meja & identitas SakuSains.

Keputusan kreatif utama:
- **Cold open murni tanpa logo atau intro panjang:** Penonton langsung melihat paku besi bergeser sebelum tersentuh magnet sejak detik pertama.
- **Satu pertanyaan / gagasan per adegan:** Setiap perpindahan kamera membawa informasi baru, bukan sekadar bergerak agar tampak sibuk.
- **Saku tampil selektif dan fungsional:** Hanya muncul pada Adegan 2 (mengundang pertanyaan), Adegan 7 (memandu perbandingan logam), dan Adegan 8 (penutup ramah). Adegan makro dan mikroskopis diberi panggung penuh tanpa distraksi karakter.

---

## 4. Storyboard Lengkap 60 Detik (8 Adegan, `2.700 Frame @ 45 FPS`)

> *Catatan sinkronisasi:* Rentang detik/frame berikut adalah **timeline desain Tahap 1** dan akan diselaraskan ulang secara presisi ke waveform & segmen ucapan aktual MP3 ElevenLabs V4 pada Tahap 2.

| Adegan | Rentang Waktu | Frame (@ 45 FPS) | Beat Narasi (`voice.txt`) | Visual & Komposisi | Koreografi Kamera | Tujuan Edukasi / Emosi |
|---:|---|---|---|---|---|---|
| **S1: Hook** | `00.0–05.5s` | `0–248` | P1 (`[softly, intrigued]`) + `[pause]` | Macro 3D paku besi disikat (*brushed iron*) di atas meja batu/kayu gelap hangat. Magnet batang hitam/ferit dengan aksen kutub masuk dari kanan. Sebelum menyentuh, paku sedikit bergetar lalu bergeser mendekat (jarak celah masih terlihat jelas). | Macro close-up rendah, tracking lembut mengikuti gerak magnet dan respons paku. Tidak ada logo, tidak ada teks ramai. | Menangkap perhatian seketika dengan fenomena nyata tanpa penjelasan panjang. |
| **S2: Pertanyaan** | `05.5–11.0s` | `248–495` | P2 (`[warm, curious]`) | Perspektif samping menyorot **celah udara kosong** di antara ujung paku dan kutub magnet dengan penanda tipis jarak. **Saku** (`Saku.md` 100%, tanpa `flipX`, ekspresi `curious`) masuk halus di sisi kiri-tengah, mencondongkan tubuh penasaran. | Dolly samping ringan untuk mempertegas jarak kosong; fokus tetap ke celah magnet-paku. | Mengubah rasa heran menjadi pertanyaan utama: apa yang mengisi ruang kosong itu? |
| **S3: Medan Magnet** | `11.0–19.0s` | `495–855` | P3 (`[calm, thoughtful]`) | Saku keluar halus. Di ruang sekitar magnet muncul **visualisasi medan magnet**: lintasan partikel lembut dan panah vektor arah yang lebih rapat di dekat kutub (**label kecil:** `Visualisasi konseptual`). Tidak ada garis tali padat. | Orbit lembut 25–35° mengelilingi celah udara agar kedalaman ruang medan terasa 3D. | Menunjukkan bahwa ruang kosong tidak benar-benar kosong; ada medan $\vec{B}$ dengan arah dan intensitas. |
| **S4: Dunia Mikroskopis** | `19.0–29.5s` | `855–1328` | P4 (`[slowly, clear]`) | Transisi mulus menembus permukaan logam paku (match-zoom ke pori/butir besi) menuju cutaway 3D struktur mikroskopis. Terlihat **domain magnetik** sebagai wilayah poligonal kristal dengan kumpulan panah dipol kolektif yang awalnya mengarah acak dan saling meniadakan (tanpa bola planet/elektron literal). | Continuous push-in dari makro ke mikro, lalu melayang lambat di depan potongan domain. | Memperkenalkan konsep domain magnetik dengan tenang dan mudah dicerna. |
| **S5: Interaksi Domain** | `29.5–39.5s` | `1328–1778` | P5 (`[intrigued]`) | Medan magnet eksternal (panah aliran halus dari kanan) menyapu cutaway domain. Batas dinding domain yang sudah hampir searah **membesar** (*domain wall shift*), sedangkan domain lain **bergeser/berputar sejajar** dengan arah medan. Gerakan teratur dan bermakna, tanpa efek laser/kilat. | Lateral glide perlahan searah gelombang medan eksternal, lalu tahan dekat agar perubahan batas domain terbaca jelas. | Memperlihatkan mekanisme nyata bagaimana besi merespons medan eksternal. |
| **S6: Magnetisasi Induksi & Gaya Tarik** | `39.5–48.5s` | `1778–2183` | P6 (`[amazed, warm]`) + `[pause]` | Pull-back mulus kembali ke skala makro. Ujung paku yang paling dekat ke magnet menampilkan indikator halus **kutub induksi berlawanan** serta kerapatan medan yang meningkat di dekat kutub magnet (gradien medan). Paku meluncur cepat melewati sisa celah lalu **menempel mantap** ke magnet pada jeda `[pause]`. | Pull-back kontinu mikro -> makro, lalu whip-settle lembut tepat saat kontak logam (*attack-on-contact*). | Menutup rantai sebab-akibat dengan *payoff* visual dan suara yang memuaskan. |
| **S7: Perbandingan Material** | `48.5–54.5s` | `2183–2453` | P7 (`[playful, conversational]`) | Tampilan meja kerja hibrida 2D/3D yang bersih: 3 kolom visual berjenjang menampilkan **Besi** (`feromagnetik`, domain sejajar, tertarik kuat), **Tembaga** (`diamagnetik lemah`, tanpa domain, diam secara kasatmata), dan **Aluminium** (`paramagnetik lemah`, tanpa domain, diam secara kasatmata). Label ringkas menekankan *reaksi sangat lemah*, bukan *nol reaksi*. **Saku** muncul singkat di kiri atas (`explain`). | Slow push-in ringan dan geser fokus horizontal halus mengikuti urutan disebutnya material. | Memperluas pemahaman dan meluruskan anggapan bahwa semua logam tertarik sama. |
| **S8: Payoff & Closing** | `54.5–60.0s` | `2453–2700` | P8 (`[peaceful, warm]`) + P9 (`[cheerfully]`) | Kembali ke close-up hangat paku besi yang menempel tenang di magnet, lalu transisi lembut ke **Saku** (`smile` + lambaian tangan ringan, 100% `Saku.md`, tanpa `flipX`) bersama lockup teks bersih **SakuSains** dan tagline **Kenali Dunia, Pahami Sains!** hingga frame `2700`. | Pull-back tenang yang memberi ruang napas 1,5–2,0 detik di penutup. | Meninggalkan rasa takjub, kepuasan edukasi, dan ingatan kuat identitas brand. |

---

## 5. Visual Direction, Palet, & Anti-AI-Slop

**Gaya Utama:** *Cinematic Science Exploration: Realistic Macro × Scientific 3D × Crafted 2D.*
**Design Read (`antislop` Part 3):** *Edukasi fisika pendek 9:16 untuk pelajar dan masyarakat umum, gaya eksplorasi makro sinematik yang jernih dan hangat, dial **`ENERGY 2 / RHYTHM 3 / MOTION 3`**.*

### Palet Warna (Kepatuhan `antislop` R-29: 3 Core + 1 Accent + Neutrals)

| Peran | Nama Warna | HEX | Alasan 1 Baris (`R-31`) |
|---|---|---|---|
| **Core 1 (Environment / Base)** | Deep Slate Charcoal | `#181D24` | Memberi kontras tinggi terhadap kilau logam paku, partikel medan, dan subtitle putih tanpa jatuh ke hitam pekat steril |
| **Core 2 (Material Besi & Permukaan)** | Brushed Steel / Warm Walnut | `#9BA3AE` / `#4A372B` | Membedakan paku besi dingin dengan permukaan meja kayu hangat sehingga adegan makro terasa nyata |
| **Core 3 (Brand & Penjelas)** | Saku Navy | `#263B59` | Terikat langsung pada warna baju dalam resmi Saku (`Saku.md`) untuk panel label edukasi dan lockup penutup |
| **Accent (Medan & Sorotan Kunci)** | Soft Magnetic Amber / Cyan-Slate Terukur | `#E09F5A` (kutub hangat/sorotan paku) & `#68B4C4` (indikator medan/kutub lawan) | Memisahkan polaritas induksi Utara/Selatan secara jelas dan nyaman di mata tanpa neon/glow berlebihan |
| **Neutrals** | Warm Off-White / Charcoal Outline | `#F4F4F2` / `#303238` | Konsisten dengan jas lab dan outline resmi `Saku.md` serta keterbacaan subtitle WCAG AA+ |

*(Catatan palet: `#68B4C4` dan `#E09F5A` hanya dipakai terbatas sebagai kode semantik dua polaritas/aliran medan agar penonton langsung membaca kutub berlawanan; latar tidak pernah dipenuhi gradient pelangi atau glow neon.)*

### Alasan Desain Utama (`R-31`)
- **Tipografi:** Satu keluarga sans-serif tegas geometris-humanis (seperti `Plus Jakarta Sans` yang juga dipakai identitas web SakuSains) untuk subtitle dan label singkat karena terbaca cepat di layar ponsel kecil tanpa kesan terminal AI.
- **Subtitle:** Posisi *lower-middle* **`bottom: 420px`**, margin kiri-kanan `84px`, **maksimal 2 baris**, kontras tinggi putih di atas scrim gelap tipis/outline tegas (mengikuti acuan resmi `https://cdn.owens.my.id/xmhE0imh.jpg`) agar aman dari UI TikTok/Reels/Shorts.
- **Karakter Saku:** Konsisten mutlak dengan `Saku.md` (pria fiksi ~19 tahun, kulit `#D9A77F`, rambut side-swept `#25272B`, kacamata hitam matte `#252525`, jas lab putih `#F4F4F2`, kaus navy `#263B59`, celana charcoal `#41434A`, sepatu `#F5F5F5`, 5 jari jelas, bahu kapsul, lengan 2 segmen, blink `6 frame @ 45 FPS`, **dilarang `flipX`**).
- **Material & Cahaya 3D:** Menggunakan PBR prosedural (`CanvasTexture` goresan besi disikat, roughness/bump terkontrol), `RoomEnvironment` PMREM IBL, pencahayaan key/fill/rim/hemisphere hangat-dingin, dan `ACESFilmicToneMapping` agar paku terlihat seperti logam nyata, bukan plastik mengilap.
- **Daftar Larangan Anti-Slop:** Dilarang garis medan berupa tali kaku, bola atom ala tata surya, glow/bloom berlebihan, background grid dekoratif, transisi morph acak, kamera goyang tanpa tujuan, partikel konfeti dekoratif, serta kartu seragam bergaya template presentasi.

---

## 6. Rencana Arsitektur Tahap 2 (BELUM DIBUAT, Menunggu Audio TTS)

> Bagian ini hanya rencana teknis. **Belum ada satu pun file kode atau `package.json` yang dibuat untuk Video 013.**

Setelah pemilik proyek memberikan MP3 TTS dan mengatakan **`sudah`**, Tahap 2 akan mengikuti urutan:
1. **Analisis Audio Aktual:** `ffprobe`, `ebur128`, `astats`, `silencedetect`, serta segmentasi `numpy` 10ms RMS VAD (fallback jujur karena Whisper tidak terpasang di VPS) untuk menghasilkan `narration-segments.json`.
2. **Penyesuaian Timeline:** Mengunci ulang seluruh boundary adegan `S1–S8` dan cue subtitle ke durasi aktual audio TTS agar tepat `60.000s` (`2.700 frame @ 45 FPS`).
3. **Akuisisi & Mastering Audio:** Menggabungkan SFX dari ElevenLabs SFX (bila disediakan pemilik proyek) atau Freesound CC0/CC BY, musik latar, serta ducking dinamis (`audio-design.md`) menuju `-16.0 ± 0.5 LUFS`, `Peak <= -1.0 dBTP`, dan inspeksi spectrogram.
4. **Struktur Modular Remotion (`videos/video-013/src/`):**
   - `compositions/Video013.tsx` (master timeline 2.700f @ 45 FPS)
   - `three/DeskMacroScene.tsx` (paku besi PBR, magnet batang, meja kayu/batu, gradien partikel medan)
   - `three/DomainCutawayScene.tsx` (sel domain poligonal 3D, *domain wall shift*, rotasi dipol kolektif)
   - `three/proceduralTextures.ts` (PRNG ber-seed untuk tekstur logam & roughness)
   - `camera/cameraRig.ts` (jalur kamera deterministik `gsap.parseEase`)
   - `components/SakuCharacter.tsx` (referensi resmi V011/V012 tanpa `flipX`)
   - `components/MaterialComparison.tsx` (overlay 2D/3D Fe vs Cu vs Al)
   - `components/SubtitleLayer.tsx` & `components/ClosingLockup.tsx`
   - `components/LeaderCallout.tsx` (SVG draw-on bersih, tanpa komentar slop di seluruh `src/`)
5. **VPS CPU-Safe Rendering:** Menjalankan benchmark 1 still `<ThreeCanvas>` terlebih dahulu (`swangle`, tanpa asumsi GPU), lalu render chunk resumable melalui `systemd-run` cgroup v2 (`CPUQuota=180%`, `MemoryHigh=1800M`, `MemoryMax=2600M`, `Nice=19`, `IOSchedulingClass=idle`, `--concurrency=1`, `ffmpeg -threads 2`) sehingga layanan Docker/Pterodactyl/Wings tetap aman.
6. **QA & Pengiriman:** `npm run typecheck`, `short_qa.py`, contact sheet visual, `ffprobe` (`BT.709`, `yuv420p`, `45 FPS`, `48 kHz`), pembuatan memori Obsidian lokal (`memory.md` + `memory/`), upload akhir ke **OwsCDN (`https://cdn.owens.my.id/api.php`, `expire=never`)**, dan update `README.md`.
