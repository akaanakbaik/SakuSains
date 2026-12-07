---
title: "QA Report Preview Video 009"
date: 2026-12-07
tags:
  - sakusains
  - video-009
  - qa
aliases:
  - QA Report Video 009
status: preview-qa-passed-awaiting-narration
---

# Laporan Quality Assurance (Tahap Pra-Narasi) — SakuSains Video 009

> [!important] Status QA Saat Ini: LOLOS QA VISUAL & TEKNIS PRA-NARASI
> Seluruh komponen riset ilmiah, storyboard, naskah `voice.txt`, aset real media Pixabay, 7 lapisan preview audio bed Freesound (`public/audio/preview-mix.mp3`), komposisi Remotion 2D+3D, dan 6 still lintas seluruh 5 adegan telah diverifikasi. Render video final (`output/kenapa-luka-sembuh-009.mp4`) dan `short_qa.py` final menunggu unggahan manual `narration.mp3` ElevenLabs V4 agar timing audio final tidak dikarang.

## 1. Hasil Verifikasi Kode, Copywriting & Aset
- **TypeScript (`npm run typecheck`):** PASS (`0 errors`).
- **Kebersihan Kode (`antislop-code`):** PASS (`0` komentar AI-slop pada seluruh file di `src/` dan `remotion.config.ts`).
- **Copywriting (`antislop` R-02):** PASS (`0` karakter em-dash `—` pada `voice.txt`, `SUBTITLES`, `ScientificHUD.tsx`, `publishing-kit.md`, dan `captionandtag.md`).
- **Kalibrasi `voice.txt` (`ALUR.md`):** PASS (`118 kata`, 3 tag ElevenLabs V4 selektif, diakhiri kalimat wajib terucap `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`).
- **Lisensi & Keamanan:** PASS (seluruh aset real media berlisensi Pixabay Content License, 7 aset audio berlisensi Freesound `CC0 1.0` & `CC BY 4.0`, nol API key atau secret di repo/log/dokumen).

## 2. Inspeksi Visual 6 Still & Perbaikan (v1 -> v2)
Seluruh 6 still lintas 5 adegan (`qa/still_60.png`, `still_160.png`, `still_480.png`, `still_760.png`, `still_1100.png`, `still_1480.png`) diinspeksi langsung:
1. **Temuan v1 -> Diperbaiki di v2:**
   - Pada `still_1100.png` (Fase 3-4 Proliferasi), blok jaringan granulasi sempat menutupi fibroblas, serat kolagen, dan kapiler baru -> diposisikan mundur ke `z = -0.58` sehingga seluruh anyaman kolagen, fibroblas gelendong, dan kapiler baru terlihat penuh dan berdimensi.
   - Pada `still_760.png` (Fase 2 Inflamasi), subtitle sempat meluber ke 3 baris -> diringkas menjadi 2 baris tegas (`Darah mengering membentuk keropeng / pelindung sementara, bukan kulit baru.`).
   - Posisi callout `Dermis & Kapiler`, `Neutrofil`, dan `Makrofag` dikalibrasi ulang agar menunjuk tepat ke objek 3D tanpa tumpang tindih.
   - Kecerahan footage pembukaan `s1a_hand_paper.mp4` ditingkatkan (`brightness(1.16)`) agar tekstur jari dan kertas terbaca jelas di layar ponsel.
2. **Verifikasi v2:**
   - **Saku (`still_1480.png`):** 100% sesuai `Saku.md` (tanpa `flipX`, 5 jari jelas, bahu membulat, palet resmi).
   - **Subtitle:** Aman di *lower-middle* (`bottom: 420px`, margin `84px`), maksimal 2 baris, kontras tinggi.
   - **Akurasi Ilmiah:** Seluruh tahapan (Hemostasis, Inflamasi & Keropeng, Proliferasi & Remodeling) akurat sesuai StatPearls / NCBI Bookshelf tanpa miskonsepsi.

## 3. Checklist Menunggu File Suara ElevenLabs V4
- [ ] Terima & simpan `assets/audio/source/narration-original.mp3` (tanpa mengubah file asli).
- [ ] Analisis `ffprobe` + `silencedetect` + audit dengar langsung -> hasilkan `narration-clean.wav`, `narration-segments.json`, `narration-edited.wav`.
- [ ] Sinkronkan `SCENES`, `SUBTITLES`, `shots.json`, dan master `public/audio/final-mix.mp3` (`-16.0 LUFS`, `Peak <= -1.0 dBTP`, SFX `-8` s.d. `-12 dB`).
- [ ] Render final `output/kenapa-luka-sembuh-009.mp4` (`1080x1920`, `30 FPS`, `H.264 High L4.0`, `CRF 16`, `yuv420p`, `BT.709`, `AAC LC 48 kHz Stereo`) dan lolos `short_qa.py`.
