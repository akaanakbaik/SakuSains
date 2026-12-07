---
title: "Production Audit Video 009"
date: 2026-12-07
tags:
  - sakusains
  - video-009
  - production-audit
aliases:
  - Production Audit Video 009
status: verified
---

# Audit Dokumentasi & Evaluasi Produksi SakuSains Video 009

## 1. Sinkronisasi GitHub & Inventarisasi Dokumentasi
- **Repository:** `https://github.com/akaanakbaik/SakuSains`
- **Lokasi lokal:** `/root/sakusains/SakuSains`
- **Branch aktif:** `main` (`origin/main` di commit `8b6ee02`)
- **Metode sinkronisasi:** `git status`, `git remote -v`, `git fetch --all --prune` tanpa operasi destruktif. Dua direktori lokal belum dilacak (`videos/video-006/assets/` dan `videos/video-007/output/`) dipertahankan utuh.
- **Dokumentasi Global yang Dibaca Penuh:**
  - `Brand.md` (identitas, misi, prinsip komunikasi, akurasi ilmiah)
  - `Saku.md` (spesifikasi resmi maskot Saku v1.0, palet solid, aturan konsistensi)
  - `production-guide.md` (alur produksi, standar subtitle lower-middle, workflow ElevenLabs V4 manual)
  - `EFFECTSOUND.md` (standar global audio, 7 lapisan suara, Pixabay & Freesound API, target `-16 LUFS` / `-1.0 dBTP`)
  - `ALUR.md` (kalimat penutup wajib terucap, alur 50-55 detik, kalibrasi 115-122 kata, standar level SFX terdengar jelas)
  - `SKILL.md` (stack 16 skill kreatif & produksi wajib + anti-slop gate)
  - `README.md` (indeks dokumentasi global dan daftar CDN Video 001-008)
  - `.agents/skills/animated-shorts/SKILL.md` (pipeline short 9:16 2D+3D, `short_qa.py`)
- **Dokumentasi Episode Sebelumnya & Obsidian Memory yang Dipelajari:**
  - Video 001-004: evolusi subtitle (dari terlalu rendah `54px` di 001 ke `bottom: 400-420px`), perbaikan bahu Saku membulat, larangan `flipX`, kalibrasi durasi 50-55s (~120 kata), dan sistem memori Obsidian terstruktur di `videos/video-XXX/memory.md` + `memory/`.
  - Video 005-006: pelopor hybrid Real Media x 2D x 3D serta integrasi Pixabay + Freesound; evaluasi menemukan dua hal yang sempat terlewat (tagline penutup terucap dan level SFX terlalu pelan `-18` s.d. `-22 dB`).
  - Video 007-008: penerapan penuh `ALUR.md`, 7 lapisan audio Freesound yang terdengar hidup (`-8` s.d. `-11 dB`), arsitektur `<ThreeCanvas>` `540x960` MSAA ter-upscale 2x dengan `visible` toggling, dan QA ketat via `short_qa.py`.

## 2. Standar yang Wajib Dipertahankan
1. **Kalimat Penutup Wajib Terucap (`ALUR.md`):** `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!` di akhir `voice.txt` dengan durasi total 50-55 detik (`115-122 kata`).
2. **Identitas Saku 100% Sesuai `Saku.md`:** Tanpa `flipX`, kulit `#D9A77F`, rambut `#25272B`, kacamata matte `#252525`, jas lab `#F4F4F2`, kaus dalam navy `#263B59`, bahu membulat, 5 jari jelas, kedipan 4 frame.
3. **Subtitle Lower-Middle Aman UI:** `bottom: 420px`, margin horizontal `84px`, maksimal 2 baris, kontras tinggi, sorotan warna selektif hanya pada istilah kunci.
4. **Audio & Mixing Terdengar Jelas:** Narasi dominan di tengah, SFX aksi/foley `-8` s.d. `-12 dB`, ambience `-16` s.d. `-20 dB`, musik *sidechain-ducked*, master `-16.0 LUFS` dan `Peak <= -1.0 dBTP`.
5. **Anti-Slop & Spesifikasi Teknis:** Nol em-dash (`—`), nol komentar AI-slop di `src/`, nol black/white/frozen frames (`short_qa.py`), ekspor `1080x1920`, `30 FPS`, `H.264 High L4.0`, `CRF 16`, `yuv420p`, `BT.709`, `AAC LC 48 kHz Stereo`.

## 3. Kekurangan Sebelumnya & Peningkatan Khusus Video 009
- **Peningkatan Kedalaman 3D Biologis (4 Modul Terintegrasi):** Dibanding Video 007-008 yang memakai 3 modul 3D terpisah, Video 009 membangun rangkaian penampang kulit 3D berlapis nyata (**Epidermis, Dermis, Hipodermis**) yang berkesinambungan dari Fase 1 (Hemostasis: vasokonstriksi + trombosit + anyaman fibrin 3D), Fase 2 (Inflamasi: migrasi neutrofil & makrofag + keropeng pelindung di permukaan), hingga Fase 3-4 (Proliferasi & Remodeling: fibroblas, anyaman kolagen, angiogenesis pembuluh darah baru, dan migrasi keratinosit menutup permukaan).
- **Koreografi Kamera Sinematik Menyelam ke Lapisan Kulit:** Pergerakan kamera menggunakan transisi kontinu dari real footage jari/kertas -> penyelaman makro menembus epidermis ke pembuluh darah -> orbit sekitar sumbat trombosit-fibrin -> tracking sel imun & keropeng -> fly-through pertumbuhan kolagen & angiogenesis -> pull-back ke kulit sembuh dan Saku.
- **Kejelasan Miskonsepsi Ilmiah:** Secara eksplisit membedakan sumbat trombosit awal vs jaring fibrin, menampilkan dua jenis sel imun (neutrofil dan makrofag), serta menegaskan secara visual dan verbal bahwa keropeng adalah lapisan pelindung sementara dari darah mengering, bukan kulit baru.

## 4. Dokumentasi Global yang Perlu Diperbarui Pasca-Produksi
- Evaluasi pembaruan `README.md` (menambahkan Video 009 setelah render final dan unggah CDN selesai) serta catatan standar visualisasi lintas-lapisan jaringan 3D jika menghasilkan pola reusable baru.
