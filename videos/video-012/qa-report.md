---
title: "QA Report (15-Point Audit): Video 012 (Final)"
date: 2026-12-29
tags:
  - sakusains
  - video-012
  - qa
status: final-qa-passed
---

# Laporan Quality Assurance (15 Poin): SakuSains Video 012 (FINAL)

> **Status Akhir:** **FINAL QA PASSED & UPLOADED TO OWSCDN**
> **Master Lokal:** `output/kenapa-jagung-meledak-popcorn-012.mp4` (`43,548,318 bytes` / `42 MB`, **`60.000000s`**, **`2.700 frame @ 45/1 FPS`**, `H.264 High L4.0`, `yuv420p`, **`BT.709`**, `+faststart`, `AAC LC 48 kHz Stereo`).
> **OwsCDN Final:** [https://cdn.owens.my.id/ydy2zKgl.mp4](https://cdn.owens.my.id/ydy2zKgl.mp4) (`HTTP/2 200`, `content-type: video/mp4`, `content-length: 43548318`, `expire=never`).
> **Pengungkapan Jujur Listening QA:** Server VPS headless tanpa speaker fisik; verifikasi audio dilakukan melalui `ffprobe`, `ebur128`, `silencedetect`, `numpy` 10ms RMS VAD, serta inspeksi visual `qa/audio-spectrogram.png` dan `qa/narration-waveform.png`. Disarankan *listening check* akhir di headphone dan speaker ponsel sebelum publikasi.

---

## 1. Audit 15 Poin

| No | Area Audit | Status | Bukti & Catatan |
|---:|---|---|---|
| 1 | **Riset ilmiah** | PASS | `research-notes.md`: *Hoseney et al. (1983)*, *Virot & Ponomarenko (2015)*, *Exploratorium*, *Purdue Extension*. Angka diposisikan jujur sebagai rentang uji lab; visualisasi internal diberi label `Visualisasi konseptual`. |
| 2 | **Naskah (`voice.txt`)** | PASS | `124 kata lisan`, 6 Audio Tags V4, `0` em-dash, `0` SSML `<break>`, `0` instruksi SFX, diakhiri tagline wajib `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`. |
| 3 | **Storyboard & Shotlist** | PASS | `storyboard.md` & `shotlist.md` terkunci 10 segmen (`f0–2700` = `60.000s @ 45 FPS`). |
| 4 | **Konsistensi Saku (`Saku.md`)** | PASS | Diverifikasi pada `still_v2_s3_f660.png`, `sheet_0600.jpg`, `sheet_2580.jpg`: 100% palet resmi, lengan artikulasi 2 segmen, 5 jari, kedipan `6f`, tanpa `flipX`, sepatu di atas subtitle. |
| 5 | **Komposisi vertikal** | PASS | Full-bleed `1080×1920`, margin aman `84px`, semua fokus utama di atas `bottom: 420px`. |
| 6 | **Animasi 2D** | PASS | `AnatomyCallouts` SVG draw-on (`stroke-dashoffset`) ber-backing gelap, `ThermalHudOverlay`, `AcousticWaveOverlay`, `KernelComparison`, dan `LottieAccent` (`steam-pop.json`) terverifikasi di `sheet_1440.jpg` dan `sheet_2580.jpg`. |
| 7 | **Animasi 3D** | PASS | 4 modul Three.js deterministik (`HeatingPressure`, `CutawayAnatomy` `DoubleSide`, `CrackPopJump` 6 tahap + *starch leg* jump, `AcousticInspect`), tekstur prosedural ber-seed, zero z-fighting. |
| 8 | **Camera choreography** | PASS | `cameraRig.ts`: `near: 0.12`, `far: 65`, orbit/dolly/jump tracking kontinu. `frozen spans >=12f []`. |
| 9 | **Material & pencahayaan** | PASS | `RoomEnvironment` PMREM IBL, `ACESFilmicToneMapping`, pencahayaan 4 titik hangat, tekstur organik non-plastik (`pericarp`, `starch`, `foam`, `castIron`). |
| 10 | **Footage nyata** | PASS | 3 klip Pixabay berbeda (`2793`, `2792`, `301691` vertical slow-mo) dibungkus `<Sequence>` per klip; `px_20738` ditolak karena gagang tutup kaca menghalangi tengah. |
| 11 | **Subtitle & WCAG** | PASS | `19 cue` (`bottom: 420px`, `left/right: 84px`, maks 2 baris, kontras > 14:1, `0` em-dash), selaras `https://cdn.owens.my.id/xmhE0imh.jpg`. |
| 12 | **Audio & Spectrogram** | PASS (Headless QA) | ElevenLabs V4 (`Afri`, `51.331s` -> jeda napas sinematik tepat `60.000s`, tanpa stretch) + 6-bus Freesound *sidechain-ducked* + 2-pass `loudnorm`: **`-16.3 LUFS`** di MP4, `LRA 3.8 LU`, **Peak `-1.7 dBFS`**, `SILENCES: none`. Spectrogram catching `15–19 kHz` steam hiss fixed with double `lowpass=4600`. |
| 13 | **Lisensi aset** | PASS | `asset-register.md`: hanya Pixabay, CC0 1.0, CC BY 3.0/4.0. Nol CC BY-NC / watermark. Kredit CC BY lengkap di `captionandtag.md`. |
| 14 | **Performa & optimasi VPS** | PASS | PID-1 `systemd-run` (`/system.slice/`), `CPUQuota=180%`, `MemoryHigh=2000M`, `MemoryMax=3000M`, `oom=0`, `ORPHAN CHROME: CLEAN (0)`, RAM bebas `4.8 GiB`, disk bebas `86G`, 11 Docker sehat. |
| 15 | **Hasil MP4 (`ffprobe` & `short_qa.py`)** | PASS | `1080×1920`, `45/1 fps`, `2700 frames`, **`60.000000s`**, `h264 High L4.0`, `yuv420p`, `bt709`, `aac LC 48000 Hz 2ch`, `black []`, `unplanned white []`, **`frozen spans >=12f []`**, `MOTION mean diff 1.63`, 8/45 contact sheets diinspeksi visual. |

## 2. Catatan `POPS` di `short_qa.py`
- `f38..338`: Letupan nyata biji jagung di dalam footage asli `s1_kernels_pan.mp4`.
- `f1440`: **Tepat momen klimaks `POP_TIMING.popBurst`** (retakan terbuka & busa mengembang).
- `f2294..2333`: Ritme frame-step `setpts=1.3*PTS` dari klip slow-mo mangkuk kaca `s7_popcorn_bowl.mp4` (`23.97/30 fps` -> `45 fps`).

## 3. Log Inspeksi Visual (Stills + Contact Sheets)
- **Stills Putaran 1 (`qa/still_*.png`):** Menemukan (1) polar pinch & cincin keras di S2, (2) sisi luar perikarp cutaway tidak terlihat (`FrontSide`) & callout ke-4 belum muncul di `f660`, (3) kamera S4 terlalu dekat sehingga tepi terpotong, (4) kamera S5 terlalu dekat saat pop, (5) flake S6A agak besar, (6) border subtitle S6B tipis.
- **Stills Putaran 2 (`qa/still_v2_*.png`):** Seluruh 6 temuan teratasi bersih (`DoubleSide` + outer rim perikarp, 4 callout terlihat lengkap, framing S4/S5/S6A luas & utuh, retakan lebih tipis, kontras subtitle lebih tegas).
- **Contact Sheets Final (45 sheet dibuat, 8 representatif diinspeksi):** `sheet_0000.jpg`, `sheet_0420.jpg`, `sheet_0600.jpg`, `sheet_1140.jpg`, `sheet_1440.jpg`, `sheet_1800.jpg`, `sheet_2280.jpg`, `sheet_2580.jpg` — seluruhnya lolos tanpa artefak/clipping/z-fighting; `sheet_1440.jpg` mengonfirmasi urutan retak -> ekstrusi kaki pati -> busa mekar -> Lottie -> lompatan vertikal berjalan mulus.
