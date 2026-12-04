---
title: "Visual Direction & Anti-Slop Design Read Video 006"
date: 2026-12-04
tags:
  - sakusains
  - video-006
  - visual-direction
  - anti-slop
aliases:
  - Visual Direction Video 006
status: finalized
---

# Visual Direction: SakuSains Video 006 (Respons Kecil yang Tersembunyi di Kulit)

> [!info] Anti-Slop Mode & Liveliness Dials (`antislop` R-31, R-37)
> Mode aktif: **DURING** (diterapkan sejak perancangan awal).
> - **ENERGY:** `2 (Balanced)` — hangat, intim, dokumenter sains mikroskopis yang elegan tanpa efek ramai.
> - **RHYTHM:** `3 (Varied)` — komposisi berubah organik mengikuti perjalanan cerita (macro real skin -> vertical real music video -> studio 3D + Saku 2D -> potongan anatomi kulit 3D berlapis -> hero shot kontraksi arrector pili -> footage mamalia berbulu + pembanding 3D -> penutup akrab bersama Saku).
> - **MOTION:** `3 (Choreographed)` — perjalanan kamera satu benang merah (*macro push-in -> match-cut -> dolly-in menembus lapisan kulit -> orbit mekanisme -> pull-back*) dipadukan dengan gerak biologis bertahap (*anticipation -> contraction -> elevation -> skin bump*).

---

## 1. Palet Warna Terkendali (`antislop` R-29: 3 Inti + 1 Aksen)

| Peran | Warna | HEX | Alasan Satu Baris (`R-31`) |
|---|---|---|---|
| Inti 1 (Latar Dokumenter Mikroskopis) | Deep Dermis Slate | `#131A26` | Menjaga kontras tinggi untuk footage makro, penampang kulit 3D, dan label anatomi di layar ponsel. |
| Inti 2 (Kulit & Studio Natural) | Warm Organic Sand | `#E5C1A0` | Merepresentasikan warna epidermis dan studio hangat yang selaras dengan palet kulit Saku (`#D9A77F`) tanpa tampilan plastik. |
| Inti 3 (Otot Polos Arrector Pili) | Deep Terracotta Rose | `#C85A53` | Membedakan berkas otot polos arrector pili secara anatomis jelas dari jaringan dermis di sekelilingnya. |
| Aksen Fungsional | Warm Amber Gold | `#F59E0B` | Menyorot sinyal simpatik konseptual, istilah kunci (*ARRECTOR PILI*, kata kunci subtitle), dan kantong udara hangat pada bulu mamalia. |

---

## 2. Alasan Satu Baris Keputusan Desain (`R-31`)

- **Hybrid Real Media × 2D × 3D:** Foto makro goosebumps nyata (Wikimedia Commons) dan footage vertikal manusia mendengarkan musik serta mamalia berbulu di salju (Pixabay) dipakai untuk tekstur dan emosi nyata; 3D (`Three.js`) dipakai untuk penampang anatomi kulit & kontraksi arrector pili yang tidak terlihat mata telanjang; 2D dipakai untuk karakter resmi Saku (`Saku.md`), label anatomi, dan subtitle.
- **Material Kulit & Otot Non-Plastik:** Variasi `roughness` tinggi (`0.72 - 0.88`), `metalness: 0.0`, tekstur pori prosedural lembut, dan pencahayaan *key/fill/rim/hemisphere* hangat sehingga epidermis dan dermis tampak organik, bukan seperti gel transparan atau plastik mengilap.
- **Sinyal Saraf Konseptual Jujur:** Serabut saraf simpatik digambarkan halus dengan pulsa rambat lembut berwarna amber hangat dan diberi keterangan eksplisit `Visualisasi konseptual`, bukan kilatan listrik sci-fi.
- **Subtitle Safe Area (`bottom: 420px`, margin kiri-kanan `84px`):** Overlay penuh di atas film `1080 x 1920`, maksimal 2 baris, kontras tinggi WCAG AA+, tidak bertumpuk dengan label sumber penelitian di sudut kanan atas.
- **Nol AI Slop:** Nol em dash (`—`) di `voice.txt`, subtitle, HUD, dan caption; nol glow berlapis; nol grid latar dekoratif tanpa fungsi.
