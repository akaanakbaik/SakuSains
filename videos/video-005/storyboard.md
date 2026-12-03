---
title: "Storyboard & Camera Plan Video 005"
date: 2026-12-03
tags:
  - sakusains
  - video-005
  - storyboard
aliases:
  - Storyboard Video 005
status: finalized
---

# Storyboard: SakuSains Video 005 (Rantai Menguap)

- **Format:** `1080 x 1920` (9:16), `30 FPS`, `1560 frames` (`52.0 detik`)
- **Perpaduan Media:** Real Human Photography (~28% durasi layar penuh/editorial) + 3D World & Brain (`@remotion/three` / Three.js) + 2D Character (`Saku.md`), Motion Graphics, dan Subtitle Safe Area (`bottom: 420px`).

---

## Rincian 6 Adegan Utama (`shots.json`)

| Shot | Adegan | Frame | Durasi | Jenis Media | Gerakan Kamera & Transisi | Fokus Visual |
|---|---|---|---|---|---|---|
| `S1_hook` | Hook Nyata: Rantai Menguap | `0 - 240` | `8.0s` | Real Photos + 2D HUD | Push-in halus pada `yawn_sueno.jpg` (f0-90) -> match-cut ke `yawn_sleepy_man.jpg` (f90-170) -> pull-back ke `yawn_social_caucus.jpg` (f170-240) dengan kartu rantai halus | Ekspresi manusia asli menguap secara berurutan, membangun pengenalan instan |
| `S2_saku` | Saku di Ruang Belajar | `240 - 465` | `7.5s` | 3D Room + 2D Characters | Medium two-shot 3D `StudyRoom3D` (meja kayu, lampu hangat, jendela sore) + dolly-in halus ke Saku saat berusaha menahan lalu ikut menguap | Raka menguap -> Saku melirik -> menahan (alis & pipi) -> rahang Saku terbuka bertahap secara natural |
| `S3_term` | Nama Fenomena: Menguap Menular | `465 - 720` | `8.5s` | Real Photos Collage + 2D Motion Graphics | Editorial multi-frame parallax collage (5 foto manusia asli) + tipografi **MENGUAP MENULAR** + kartu perbandingan visual *Melihat vs Mendengar* | Label sumber kecil `Sumber: PeerJ, 2026` & `Frontiers in Psychology, 2022` |
| `S4_gaze` | Pengamatan Visual ke Otak | `720 - 945` | `7.5s` | Real Photo -> 3D Brain Zoom-Through | Push-in pada profil samping `yawn_tired_face.jpg` -> lintasan fokus optik 2D -> transisi seam zoom-through masuk ke model otak 3D `SocialBrain3D` | Menunjukkan perjalanan informasi visual dari pengamatan wajah menuju pemrosesan otak |
| `S5_brain` | Misteri di Dalam Otak | `945 - 1275` | `11.0s` | 3D Conceptual Brain + 2D Labels | Orbit kamera melingkar halus mengelilingi `SocialBrain3D` (waypoint kuadran tengah) dengan 3 simpul menyala bergantian & terhubung lembut | 3 label sederhana: **Pengamatan Tindakan**, **Perhatian Sosial**, **Respons Emosional** + `Visualisasi konseptual` & `Sumber: Frontiers in Psychiatry, 2026` |
| `S6_close` | Fakta Empati & Penutup | `1275 - 1560` | `9.5s` | Real Photo -> 3D Room + 2D Saku | Pull-back hangat dari foto sosial ke Saku di ruang belajar 3D dengan kartu fakta *"Tidak ikut menguap ≠ Kurang empati"* -> ekspresi jenaka Saku menoleh ke penonton | Meluruskan mitos empati (`Sumber: Neurosci. Biobehav. Rev., 2017`) + pertanyaan interaktif penutup |
