---
title: "QA Report (15-Point Audit) — Video 011 (Stage 1)"
date: 2026-12-28
tags:
  - sakusains
  - video-011
  - qa
status: stage-2-final-rendering-detached
---

# Laporan Quality Assurance (15 Poin) — SakuSains Video 011

> **Status Kejujuran:** Seluruh audit riset, naskah, storyboard, karakter Saku, komposisi 2D/3D/Lottie, footage nyata (`<Sequence>` fix), subtitle (`18 cue` tersinkronisasi 10 ms RMS), **narasi asli ElevenLabs V4 (`50.442s`, `-16.2 LUFS`, `LRA 2.1 LU`, Peak `-1.7 dBFS`, `SILENCES: none`)**, spectrogram + waveform, lisensi aset, dan inspeksi still **v1 -> v2 -> v5 Lottie -> opt -> 540×960 -> sync (`f990`, `f1540`, `f1880`)** telah **LOLOS**.
> **Status Render Final MP4:** Sedang berjalan secara **SSH-proof detached** melalui `systemd-run` unit **`sakusains-v011-final.service`** (`2.340 frame` / `52.000s @ 45 FPS`, cgroup v2 `CPUQuota=180%`, `MemoryHigh=1800M`, `MemoryMax=2600M`, `Nice=19`, `IOSchedulingClass=idle`), menulis log ke `output/final-render.log` dan hasil `ffprobe` + `short_qa.py` ke `output/final-pipeline-result.txt`.

---

## 1. Audit 15 Poin (Blueprint Section 14)

| No | Area Audit | Status | Bukti & Catatan |
|---:|---|---|---|
| 1 | **Riset ilmiah** | PASS | `research.md`: PubChem (962, 2724691, 5497163), OpenStax Chemistry 2e, IUPAC Gold Book, Rosen (2004), Israelachvili (2011), NCBI/PMC *roll-up*. Memisahkan fakta, analogi, & penyederhanaan visual. |
| 2 | **Naskah (`voice.txt`)** | PASS | `118 kata` (di luar tag V4), **0 em-dash**, diakhiri tagline wajib `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`. |
| 3 | **Storyboard & Shotlist** | PASS | `storyboard.md` & `shotlist.md`: 7 shot hybrid (`53.0s`, `2.385 frame @ 45 FPS`), kamera bergerak kontinu di semua shot. |
| 4 | **Konsistensi Saku (`Saku.md`)** | PASS | Diverifikasi di `still_v2_f760.png` & `still_v5_f2260.png`: tanpa `flipX`, palet solid resmi, 5 jari, kacamata hitam matte, lengan artikulasi 2 segmen, sepatu di atas subtitle. |
| 5 | **Komposisi vertikal** | PASS | Margin aman `84px`, semua fokus visual utama di atas `bottom: 420px`. |
| 6 | **Animasi 2D** | PASS | `LeaderCallout` SVG draw-on (`stroke-dashoffset`) ber-backing gelap kontras tinggi, `PolarityDiagram`, `SurfactantNote`, `BeforeAfterComparison`, & `lottie-web` `clean-bubbles.json` terverifikasi di `still_v5_f2260.png`. |
| 7 | **Animasi 3D** | PASS | 4 modul deterministik (`PolarityScene3D`, `SurfactantScene3D`, `MicelleScene3D`, `EmulsionRinseScene3D`), distribusi Fibonacci 3D 18 surfaktan pada droplet emulsi. |
| 8 | **Camera choreography** | PASS | `cameraRig.ts`: GSAP easing + `smootherStep` + creep kontinu; perbaikan framing S4 (`still_v2_f1380.png`) menampilkan droplet *roll-up* + seluruh misel utuh. |
| 9 | **Material & pencahayaan** | PASS | `RoomEnvironment` PMREM IBL, `ACESFilmicToneMapping`, depth fog, tekstur kulit & riak minyak prosedural (`proceduralTextures.ts`). |
| 10 | **Footage nyata** | PASS | Pixabay `34091` & `38115` (`2560×1440`) dibungkus `<Sequence>` per klip agar mulai halus dari frame lokal `0` (diverifikasi di `sync_f1880.png`). |
| 11 | **Subtitle & WCAG** | PASS | `18 cue` tersinkronisasi ke `narration-segments.json` (`+0.30s` lead-in), `bottom: 420px`, `left/right: 84px`, maks 2 baris, kontras > 14:1, 0 em-dash. |
| 12 | **Audio & Spectrogram** | PASS (Stage 2 Final) | ElevenLabs V4 (`Afri`, `50.442s`) + 9 layer Freesound *sidechain-ducked* + 2-pass `loudnorm`: **`-16.2 LUFS`**, **`LRA 2.1 LU`**, **Peak `-1.7 dBFS`**, `SILENCES: none`. Diverifikasi visual `audio-spectrogram.png` & `narration-waveform.png`. Headless VPS: tidak mengklaim listening speaker fisik. |
| 13 | **Lisensi aset** | PASS | `asset-register.md`: hanya Pixabay Content License, CC0 1.0, CC BY 3.0/4.0. Nol CC BY-NC / watermark. |
| 14 | **Performa & optimasi VPS** | PASS | Orphaned SwiftShader Chrome (`353% CPU`) dibersihkan -> CPU kembali **`89.1% idle`**, RAM **`3.0 GiB available`**, Disk **`80 GiB free`**. 3D dioptimalkan ke integer **`540×960` (`2×`)** (`6.45s` cold still) + **systemd cgroup v2 cap** (`CPUQuota=180%`, `MemoryMax=2600M`). |
| 15 | **Hasil MP4 (`ffprobe` & `short_qa.py`)** | IN PROGRESS | Berjalan di `sakusains-v011-final.service`. Output target: `output/kenapa-sabun-hilangkan-minyak-011.mp4`. |

---

## 2. Log Polish Visual Still (`qa/`)
- **Putaran 1 (`still_f*.png`):** Menemukan (1) kontras rendah label kuning di atas minyak amber (`f400`, `f1380`), (2) garis leader menembus teks, (3) `Kepala Hidrofilik` menimpa bola biru & sepatu Saku mepet subtitle (`f760`), (4) misel kanan terpotong tepi layar (`f1380`), (5) cincin droplet 2D datar (`f1600`), (6) gap kosong besar di `BeforeAfterComparison` (`f2050`), dan (7) Lottie belum muncul (`f2260`).
- **Putaran 2 (`still_v2_*.png`):** Semua isu #1–#6 teratasi bersih (backing pill gelap di `LeaderCallout`, framing S4 mundur sehingga droplet + misel utuh, Saku naik ke `y: 1015`, distribusi Fibonacci 3D 18 surfaktan, kartu Before/After lebih tinggi).
- **Putaran 3 (`still_v3` -> `still_v5_f2260.png`):** Menemukan Lottie v5 memerlukan wrapper `ty: "gr"` + `ty: "tr"` + keyframe `e/i/o` serta `useLayoutEffect` + `delayRender`. Diverifikasi `still_v5_f2260.png` (`116K -> 128K`) menampilkan gelembung vektor SVG cyan & gold dengan tajam.
- **Putaran 4 (`still_opt_f1380.png` -> `still_540_f1380.png`):** Menghapus pass shadow map CPU & menyetel integer `540×960` (`2×` scale) demi stabilitas SwiftShader VPS — kualitas PBR/IBL visual tetap identik dan tajam (`925K`, `6.45s` cold still).

---

## 3. Verifikasi Kebersihan Kode & Copywriting
- `npm run typecheck`: **PASS (0 errors)**
- Komentar AI-slop di `src/` & `remotion.config.ts`: **0**
- Em-dash (`—`) di `src/` & `voice.txt`: **0**

---

- **Putaran 5 (Sync Verification `sync_f990`, `sync_f1540`, `sync_f1880`):** Memverifikasi sinkronisasi tepat dengan rekaman ElevenLabs V4 (`52.000s` / `2.340 frame`), termasuk `Kepala Hidrofilik` tepat saat diucapkan (`f990`), droplet + misel utuh saat *"membentuk misel"* (`f1540`), dan klip pembilasan `<Sequence>` berjalan mulus dengan 4 gelembung Lottie (`f1880`).

---

## 4. Cara Memantau / Memverifikasi Render Final Detached
```bash
systemctl status sakusains-v011-final
tail -f /root/sakusains/SakuSains/videos/video-011/output/final-render.log
cat /root/sakusains/SakuSains/videos/video-011/output/final-pipeline-result.txt
```
