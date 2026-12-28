---
title: "Production Report — SakuSains Video 011 & Global Upgrade v3.0.0"
date: 2026-12-28
tags:
  - sakusains
  - video-011
  - production-report
status: stage-1-complete
---

# Laporan Produksi — Video 011 & Global Production Upgrade (`v3.0.0`)

## 1. Ringkasan Peningkatan Terukur Dibandingkan Video 001–010

| Aspek | Video 001–010 | Upgrade Global v3.0.0 & Video 011 |
|---|---|---|
| **Skill Stack & Audit** | 16 sumber di `SKILL.md v2.0.0`, belum ada registri SHA/lisensi | Audit **36 repositori GitHub unik** dengan HEAD SHA & verifikasi file `LICENSE` nyata -> `skill-registry.md` + 17 folder aktif di `.agents/skills/` + `SKILL.md v3.0.0` |
| **Resolusi & Lookdev 3D** | Video 010: `540×960` (2x upscale), pencahayaan 3-4 directional standar | Video 011: **`540×960` (2x upscale integer, tajam tanpa blur fraksional; dioptimalkan dari benchmark `720×1280` untuk stabilitas CPU `swangle`)**, **`RoomEnvironment` PMREM IBL**, `ACESFilmicToneMapping`, depth fog, tekstur prosedural kulit & riak minyak (`proceduralTextures.ts`), distribusi **Fibonacci 3D** untuk droplet emulsi |
| **Animasi 2D & Karakter** | Kartu badge statis di atas + lengan 1 segmen | **`LeaderCallout` SVG draw-on (`stroke-dashoffset`)** dengan backing kontras tinggi, diagram polar $\text{H}_2\text{O}$ (`104.5°`, $\delta^-/\delta^+$), catatan sabun vs deterjen, **Before/After animated comparison**, **`lottie-web` SVG deterministik** (`clean-bubbles.json`), serta **Saku dengan lengan artikulasi 2 segmen** (bahu + siku + coat sway) |
| **Choreography & Easing** | `smootherStep` manual saja | Kombinasi `gsap.parseEase` (`power3.out`, `power2.inOut`, `back.out(1.4)`) murni deterministik + `shotlist.md` terpisah |
| **Standar Audio (`EFFECTSOUND.md`)** | `v1.0` single-pass loudnorm, tanpa inspeksi spectrogram wajib | **`v2.0.0`** dengan **2-pass `loudnorm`** (`-16.4 LUFS`, Peak `-1.4 dBFS`), **`qa/audio-spectrogram.png`** (menangkap & memperbaiki harmonik tinggi `amb_micro_pad`), pengungkapan jujur listening QA server headless, & skrip Stage 2 otomatis (`scripts/master_audio.py`) |
| **Riset Ilmiah** | Akurasi baik | Memisahkan eksplisit **Fakta Mapan / Analogi / Penyederhanaan Visual**, menjelaskan **persamaan Young & mekanisme *roll-up***, membedakan **emulsifikasi vs misel (CMC + catatan *Krafft point*)**, serta membedakan **sabun karboksilat vs deterjen sulfonat** |

---

## 2. Keputusan Teknis Penting (Anti-Konflik)
- **Remotion** memegang timeline master & rendering MP4.
- **Three.js** (`@remotion/three`) menangani seluruh 3D ilmiah.
- **GSAP** hanya dipakai sebagai fungsi easing deterministik (tanpa timer/RAF liar).
- **Lottie-web** dipakai khusus untuk aksen gelembung vektor SVG ringan yang di-scrub via `goToAndStop`.
- **`motiondivision/motion`**, **`fframes`**, **`openfilm`**, **`gflow-cli`**, **`academic-research-skills` (CC BY-NC)**, **`kisalora-animation` (wajib watermark pihak ketiga)**, dan **`Motion-graphics-skill` (All Rights Reserved)** tidak dipaksakan ke pipeline produksi dan dicatat jujur di `skill-registry.md` & `skill-audit.md`.

---

## 3. Handoff Stage 2 (Untuk Pemilik Proyek)
1. Buka `videos/video-011/voice.txt`, salin seluruh isinya ke **ElevenLabs V4** Web UI (rekomendasi suara konsisten `Afri` atau suara Bahasa Indonesia ramah yang sama).
2. Unduh MP3 asli dan simpan sebagai:
   `videos/video-011/assets/audio/source/narration-original.mp3`
3. Jalankan `npm run audio:master` lalu `npm run render:final` dan `npm run qa:final`.
4. Lakukan *listening check* fisik pada headphone dan speaker ponsel sebelum upload ke 6 platform (copy siap pakai di `captionandtag.md`).
