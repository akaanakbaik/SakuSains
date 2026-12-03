---
title: "Audit & Penerapan Skill Video 005"
date: 2026-12-03
tags:
  - sakusains
  - video-005
  - skills-audit
aliases:
  - Skill Audit Video 005
status: verified
---

# Audit & Bukti Penerapan Seluruh Skill — Video 005

> [!note] Keterbukaan Audit
> Seluruh 16 entri daftar skill wajib (entri #12 dan #13 merujuk ke satu repository `LPengYang/MotionClone`) ditambah `elevenlabs/skills` dan dokumentasi resmi ElevenLabs V4 telah diaudit dan diterapkan secara jujur sesuai kompatibilitas pipeline `Remotion 4.0.240 + Three.js 0.169.0 + @react-three/fiber 8.17.10` pada Linux headless (`swangle`).

| # | Repository / Skill | Fungsi Utama | Bukti Penerapan Nyata pada Video 005 |
|---|---|---|---|
| 1 | `mromidev/claude-animated-shorts` | Pipeline short vertikal 9:16 3D+2D, gerak kamera `smootherStep`, skrip QA per-frame `short_qa.py` | `src/camera/cameraRig.ts` (continuous motion tanpa static hold), kedipan 4f di `SakuCharacter.tsx`, serta verifikasi `qa:preview` dengan `short_qa.py` & `shots.json`. |
| 2 | `haidrrrry/claude-remotion-skill` | 10 aturan motion graphics Remotion (tanpa linear mentah, staggered entrance, satu tema terpusat, verify loop) | Seluruh animasi memakai `smootherStep` + `clamp`, tema terpusat di `src/timeline.ts`, staggered cards di `RealMediaStage.tsx` & `ScientificHUD.tsx`, serta loop render still -> inspeksi visual -> perbaikan. |
| 3 | `miqdadbadjuber/anti-slop` | Filter 40 aturan (Hard Gate, Purpose-Gate, Quality Locks) + 3 Dials | Mode DURING aktif: nol em dash (`—`) di `voice.txt`/subtitle/HUD (R-02), kontras tinggi WCAG (R-25), palet 3 inti + 1 aksen (R-29), alasan 1 baris tiap keputusan di `visual-direction.md` (R-31, R-37). |
| 4 | `Leonxlnx/taste-skill` | Kurasi visual anti-template, satu fokus per layar, margin seimbang | Margin horizontal seragam `84px`, fokus tunggal tiap adegan, kolase editorial terstruktur di Scene 3, dan diagram 3 simpul kausal bersih di Scene 5. |
| 5 | `kurbaitaev/ghost-editor` (resolusi dari `kurbitaev/ghost-editor`) | Ritme reel vertikal, caption tidak menutupi wajah, penempatan punchline | Posisi wajah karakter Saku/Raka dan foto manusia selalu dijaga di atas rel subtitle (`bottom: 420px`); komedi menahan menguap Saku disinkronkan ke frasa narasi. |
| 6 | `agricidaniel/claude-shorts` | Gaya subtitle shortform bersih, pemenggalan frasa alami | 15 segmen `SUBTITLES` maksimal 2 baris di `src/timeline.ts` dengan highlight kata kunci selektif warna amber (`#FBBF24`). |
| 7 | `CloudAI-X/threejs-skills` (resolusi dari `claudeai-x/threejs-skills`) | Geometri prosedural, material PBR, `InstancedMesh`, pencahayaan multi-titik | `StudyRoom3D.tsx` (tekstur kayu prosedural, debu matahari `InstancedMesh`, lighting 4 titik) dan `SocialBrain3D.tsx` (`SphereGeometry(1, 72, 56)` berindeks + `TubeGeometry` + `InstancedMesh` sinyal). |
| 8 | `OpenAEC-Foundation/Three.js-Claude-Skill-Package` | Scene graph stabil, pencegahan clipping/z-fighting/black screen | Rasio `near: 0.12 / far: 60` terkunci, `camera.updateProjectionMatrix()` per frame di `WorldCanvas3D.tsx`, `depthWrite={false}` pada halo transparan, seluruh geometri di-memoisasi dengan `useMemo`. |
| 9 | `iart-ai/motion-skills` | Workflow *deliver-and-verify*, inspeksi contact sheet & `ffprobe` | Ekstraksi still per adegan, pembuatan contact sheet QA, dan pemeriksaan `ffprobe` (1080x1920, 30 FPS, H.264 High L4.0, yuv420p, BT.709). |
| 10 | `Barty-Bart/motion-graphics` | *One-thread visual journey* dan hierarki sound design | Alur visual sinambung: foto nyata -> ruang belajar Saku -> kolase ilmiah -> profil wajah -> otak 3D -> kembali ke Saku; panduan ducking & `-16 LUFS` di `voice-direction.md`. |
| 11 | `mattypark/Motion-graphics-skill` | *Editing intensity Level 3 (Educational)*, label singkat `<= 6-8 kata`, fast preview | Label singkat & jelas (*Pengamatan Tindakan*, *Perhatian Sosial*, *Respons Emosional*); preview still sebelum full render. |
| 12 & 13 | `LPengYang/MotionClone` (2 entri = 1 repo) | Dekomposisi gerak kamera global vs gerak lokal subjek (model difusi CUDA tidak dijalankan di CPU headless) | Diadaptasi secara konseptual: pemisahan tegas antara *Global Camera Trajectory* (`cameraRig.ts`) dan *Local Subject Motion* (rahang/mata menguap Saku & Raka, pulsa jaringan otak, debu cahaya). |
| 14 | `heygen-com/hyperframes` | *Vector Law*, *Seam Craft*, *Captions Overlay* (tanpa mengganti Remotion) | Subtitle sebagai overlay penuh di atas film `1080x1920` tanpa sabuk kosong bawah; transisi *push-in* masuk ke otak dan *pull-back* keluar ke kesimpulan. |
| 15 | `zhuyansen/awesome-claude-video-skills` | Daftar periksa QA 4 pilar video terprogram | Verifikasi playback, durasi & resolusi kontrak, keterbacaan teks pada sampel frame, dan gerak dinamis bebas tampilan default. |
| 16 | `obsidianmd/obsidian-skills` | `obsidian-markdown`, `obsidian-bases`, `json-canvas` | Seluruh dokumentasi memakai YAML frontmatter, `[[wikilinks]]`, callouts; dilengkapi `memory/deliverables.base` dan `memory/production-map.canvas`. |
| 17 | `elevenlabs/skills` + Docs V4 | Prompting manual ElevenLabs V4 (`[curious]`, `[lighthearted]`, `[thoughtful]`, `[playful]`, tanpa SSML `<break>`) | Diterapkan penuh pada `videos/video-005/voice.txt` (117 kata, 4 audio tags V4 terverifikasi) dan `voice-direction.md` tanpa API berbayar. |
