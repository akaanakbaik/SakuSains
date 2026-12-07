---
title: "Production Audit Video 010"
date: 2026-12-07
tags:
  - sakusains
  - video-010
  - production-audit
aliases:
  - Production Audit Video 010
status: verified
---

# Audit Dokumentasi & Evaluasi Produksi SakuSains Video 010

## 1. Sinkronisasi GitHub & Inventarisasi Dokumentasi
- **Repository:** `https://github.com/akaanakbaik/SakuSains`
- **Lokasi lokal:** `/root/sakusains/SakuSains`
- **Branch aktif:** `main` (tersinkronisasi penuh dengan `origin/main` di commit `90444f3`)
- **Metode sinkronisasi:** `git remote -v`, `git branch -a`, `git status -sb`, `git log -n 10 --oneline`, dan `git fetch origin` tanpa operasi destruktif. Dua direktori untracked lama (`videos/video-006/assets/` dan `videos/video-007/output/`) dipertahankan utuh.
- **Dokumentasi Global yang Dibaca Penuh:**
  - `Brand.md` (identitas, visi-misi, prinsip komunikasi, akurasi ilmiah)
  - `Saku.md` (spesifikasi resmi maskot Saku v1.0, palet solid, aturan konsistensi tanpa `flipX`)
  - `production-guide.md` (alur produksi, standar subtitle lower-middle, workflow ElevenLabs V4 manual)
  - `EFFECTSOUND.md` (standar global audio, 7 lapisan suara, Pixabay & Freesound API, target `-16 LUFS` / `-1.0 dBTP`)
  - `ALUR.md` (kalimat penutup wajib terucap, alur 50-55 detik, kalibrasi 115-122 kata, standar level SFX terdengar jelas)
  - `SKILL.md` (stack 16 skill kreatif & produksi wajib + anti-slop gate)
  - `README.md` (indeks dokumentasi global dan daftar CDN Video 001-009)
  - `.agents/skills/animated-shorts/SKILL.md` (pipeline short 9:16 2D+3D, `short_qa.py`)
- **Dokumentasi Episode Sebelumnya & Memori Obsidian yang Dipelajari:**
  - **Video 001-004:** Evolusi posisi subtitle dari terlalu rendah (`54px`) ke lower-middle (`bottom: 400-420px`), perbaikan bahu Saku membulat, larangan `flipX`, kalibrasi durasi 50-55 detik (~115-122 kata), serta arsitektur memori Obsidian lokal di `videos/video-XXX/memory.md` + `memory/`.
  - **Video 005-006:** Pelopor hybrid Real Media x 2D x 3D dan integrasi Pixabay + Freesound; audit menemukan 2 regresi penting (tagline penutup terucap terlewat, dan level SFX terlalu pelan `-18` s.d. `-22 dB`).
  - **Video 007-008:** Penerapan penuh `ALUR.md`, 7 lapisan audio Freesound yang terdengar jelas (`-8` s.d. `-12 dB`), `<ThreeCanvas>` deterministik dengan `visible` toggling, positive modulo untuk kurva 3D, serta QA ketat via `short_qa.py`.
  - **Video 009:** Integrasi 4 modul 3D biologis berkelanjutan (`SkinLayersBase` + 3 fase penyembuhan luka), 0 komentar AI-slop di `src/`, 0 em-dash pada copy/subtitle, dan lolos penuh `short_qa.py` (`52.500s`, `-16.1 LUFS`, CDN `WoQPfHUE.mp4`).
  - **Obsidian Vault:** SakuSains menyimpan memori Obsidian terstruktur langsung di dalam folder tiap episode (`videos/video-XXX/memory.md` + `memory/`), bukan di vault proyek lain (`/root/botwa/migrasi/vault` tidak disentuh).

## 2. Standar yang Wajib Dipertahankan di Video 010
1. **Kalimat Penutup Wajib Terucap (`ALUR.md`):** `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!` di akhir `voice.txt`, dengan target durasi total 52-55 detik (maksimal ketat 57 detik / 2.565 frame pada 45 FPS).
2. **Identitas Saku 100% Sesuai `Saku.md`:** Tanpa `flipX`, kulit `#D9A77F`, rambut `#25272B` belah samping ke kanan karakter, kacamata hitam matte `#252525`, jas lab putih `#F4F4F2`, kaus dalam navy `#263B59`, bahu kapsul membulat, 5 jari jelas, kedipan deterministik (dikalibrasi ke 6 frame pada 45 FPS agar setara ~133 ms).
3. **Subtitle Lower-Middle Aman UI Platform:** `bottom: 420px`, margin kiri-kanan `84px`, maksimal 2 baris, kontras tinggi, sorotan warna selektif hanya pada kata kunci ilmiah.
4. **Audio 7 Lapisan Terdengar Jelas:** Narasi dominan di tengah, SFX foley/transisi/aksi `-8` s.d. `-12 dB` relatif terhadap narasi, ambience `-16` s.d. `-20 dB`, musik latar *sidechain-ducked*, master `-16.0 LUFS` dan True Peak `<= -1.0 dBTP`.
5. **Anti-Slop & Kualitas Kode:** Nol em-dash (`—`) pada copywriting/subtitle/HUD, nol komentar AI-slop di `src/`, nol black/white/frozen frames (`short_qa.py`).

## 3. Lompatan Peningkatan Kualitas Khusus Video 010
1. **Standar Baru 45 FPS Deterministik:** Meningkatkan frame rate dari 30 FPS (Video 001-009) menjadi **45 FPS native** sejak tahap desain timeline (`timeline.ts`), kurva kamera (`cameraRig.ts`), hingga seluruh animasi 3D Three.js dan 2D Remotion (maksimal 2.565 frame untuk <= 57 detik). Gerakan pisau, difusi molekul, impuls saraf, dan aliran air mata menjadi 50% lebih halus secara temporal.
2. **Arsitektur 3D Ilmiah 4 Babak yang Berkesinambungan (Bawang -> Reaksi Enzim -> Molekul Terbang -> Anatomi Mata & Refleks Saraf):**
   - **Modul 1 (`OnionCell3D.tsx`):** Penampang lapisan bawang merah/bombai (*Allium cepa*) dengan struktur sel tumbuhan poligonal berdinding selulosa, kompartemen vakuola dan sitoplasma terpisah, serta kerusakan mekanis akibat mata pisau yang membebaskan prekursor dan enzim.
   - **Modul 2 (`BiochemReaction3D.tsx`):** Visualisasi 2 langkah reaksi enzimatik nyata: prekursor *1-propenyl-L-cysteine sulfoxide* + enzim **alliinase** -> senyawa antara *1-propenesulfenic acid* -> enzim **lachrymatory factor synthase (LFS)** -> molekul ***syn*-propanethial-*S*-oxide** ($\text{C}_3\text{H}_6\text{OS}$) dengan geometri ball-and-stick akurat (3 karbon propil, ikatan rangkap C=S, atom oksigen posisi *syn*/*Z*) yang terlepas secara volatil ke udara (tanpa penggambaran gas berwarna palsu).
   - **Modul 3 (`EyeAnatomy3D.tsx`):** Bola mata manusia 3D anatomis (sklera, kornea transparan berkubah dengan refleksi spekular, iris bertekstur radial, pupil, konjungtiva, lapisan film air mata lembap, ujung saraf sensorik kornea dengan reseptor **TRPA1**, jalur aferen **saraf trigeminal CN V**, serta relai refleks menuju batang otak).
   - **Modul 4 (`LacrimalReflex3D.tsx`):** Visualisasi jalur parasimpatis **saraf fasialis (CN VII)** menuju **kelenjar lakrimal** di sudut atas-luar orbita, aktivasi sekresi air mata refleks yang mengalir melintasi permukaan kornea untuk mengencerkan dan membilas molekul iritan.
3. **Koreografi Kamera Dokumenter Sains Kontinu:** Transisi dari real footage pisau memotong bawang -> dolly-in makro ke permukaan potongan -> menembus dinding sel tumbuhan -> tracking pelepasan molekul *syn*-propanethial-*S*-oxide -> orbit anatomi kornea & aktivasi TRPA1 -> tracking impuls saraf trigeminal ke kelenjar lakrimal -> pull-back ke footage mata berair dan Saku.
4. **Koreksi Mitos Ilmiah yang Presisi:** Menghindari penyederhanaan keliru ("gas sulfur biasa" atau mitos "asam sulfat membakar mata") dan menampilkan mekanisme akurat aktivasi reseptor sensorik kornea (TRPA1) dan refleks lakrimasi otonom.

## 4. Status Audio & Rencana Eksekusi Dua Tahap
- Mengikuti workflow manual ElevenLabs V4 (`production-guide.md`, `EFFECTSOUND.md`, `ALUR.md`), apabila file MP3 narasi ElevenLabs V4 belum diunggah oleh pemilik proyek, produksi akan menyelesaikan seluruh tahap yang tidak bergantung pada MP3 final (riset, storyboard, `voice.txt`, `voice-direction.md`, sourcing Pixabay + Freesound, bed audio preview 7 lapisan, pembangunan penuh Remotion + Three.js 45 FPS, render preview & inspeksi still QA, `publishing-kit.md`, `captionandtag.md`, dan memori Obsidian), lalu menandai secara eksplisit integrasi MP3 narasi dan render final 45 FPS sebagai tahap menunggu file audio dari pemilik proyek.
