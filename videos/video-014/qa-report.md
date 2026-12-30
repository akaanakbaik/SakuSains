# Quality Assurance Report (Final Multi-Level QA): SakuSains Video 014

**File Final:** `output/SakuSains_Video_014_Kenapa_Cicak_Bisa_Menempel.mp4`  
**Tanggal QA Final:** 2026-12-30  
**Hasil Akhir:** **PASS (15/15 gate teknis & visual lulus; catatan jujur listening QA server headless)**

---

## 1. Scientific QA
- [x] Mekanisme dijelaskan akurat sebagai **dry adhesion** (bukan lem cair, bukan alat pengisap udara).
- [x] Hierarki anatomi berurutan: Kaki -> Jari -> **Lamellae** -> **Setae** -> Cabang Seta -> **Spatulae** -> Interaksi **van der Waals**.
- [x] Angka kuantitatif (*~6,5 juta setae*, *~14.400 setae/mm²*, *~10 nN/spatula*, *~30° critical angle*) dilabeli jelas sebagai data penelitian **`Gekko gecko`** (tokek).
- [x] Rekonstruksi CGI diberi label **`Rekonstruksi Ilmiah 3D`** dan sitasi `Autumn et al. (2000, 2002, 2006)`.
- [x] Nol tali/laser/neon/orbit Bohr/magnet molekuler.

## 2. Visual QA (Contact Sheets & High-Res Stills)
- Diperiksa langsung melalui 10 still awal, 7 still perbaikan, 4 still pra-render akhir (`680, 1180, 1640, 2240`), dan 8 contact sheet penuh hasil ekspor (`sheet_0000`, `0540`, `0840`, `1320`, `1620`, `2040`, `2340`, `2640`):
  - Shot 01–02 & 08 menampilkan **100% cicak otentik** (kandidat kadal taman *Calotes* & anole ber-letterbox sudah ditolak di tahap kurasi).
  - Shot 03: Kaki kapsul organik tanpa UV pinch, V-chevron cream lamellae sesuai referensi *Hemidactylus frenatus*.
  - Shot 04: Hutan setae melengkung dengan tuft 4 cabang halus (bukan kerucut panah).
  - Shot 05–06: Batang meruncing + knuckle sendi bulat mulus + spatulae pipih merapat pada permukaan kasar mikro + zona fluktuasi dipol slate-blue lembut.
  - Shot 07: Segmen jari kapsul organik + 5 setae/segmen terkelupas serempak melewati `~30°` dengan badge pill kontras tinggi.
  - Saku konsisten 100% `Saku.md`, tanpa `flipX`.

## 3. Render & Technical QA (`scripts/run_qa_safe.py` + `ffprobe`)
| Metrik | Hasil Aktual | Standar Target | Status |
|---|---|---|---|
| **Resolusi & Rasio** | `1080 × 1920` (`9:16`) | `1080 × 1920` | PASS |
| **Frame Rate** | `45/1 fps` | `45 FPS` native | PASS |
| **Frame Count** | `2.700` frames | `2.700` frames | PASS |
| **Durasi** | `60.000 s` | `60.000 s` | PASS |
| **Ukuran File** | `53.622.040 bytes` (`51,14 MiB`) | CRF 16 optimal | PASS |
| **Video Codec / Color** | `H.264 High L4.0`, `yuv420p`, **`BT.709`** | `High L4.0`, `yuv420p`, `BT.709` | PASS |
| **Audio Codec** | `AAC-LC`, `48.000 Hz`, Stereo (`2ch`) | `AAC-LC 48 kHz Stereo` | PASS |
| **Black Frames** | **`0`** (`[]`) | `0` | PASS |
| **Unplanned White Frames** | **`0`** (`[]`) | `0` | PASS |
| **Frozen Spans (>=12f)** | **`0`** (`[]`) | `0` | PASS |
| **Motion Mean Diff** | `1.65` | Aktif kontinu | PASS |
| **Unplanned Pops** | `[1365]` (transisi lembut Shot 05->06 saat molekul permukaan muncul) | Diperiksa visual `sheet_1320` -> halus | PASS |

## 4. Audio QA (MP4 Final)
- **Integrated Loudness:** **`-16.3 LUFS`** (target `-16.0 ± 0.5 LUFS`) — **PASS**.
- **Loudness Range (LRA):** **`3.2 LU`** (target `2–6 LU`) — **PASS**.
- **True Peak:** **`-1.6 dBFS`** (batas `<= -1.0 dBTP`) — **PASS**.
- **Silence >0.3s (`-45 dB`):** Hanya satu jeda alami `0.327s` di `55.54–55.87s` tepat sebelum tagline penutup *"SakuSains. Kenali Dunia, Pahami Sains!"* (sesuai `ALUR.md`).
- **Kejujuran Listening QA:** Karena server VPS bersifat headless tanpa speaker fisik, verifikasi dilakukan secara objektif melalui `ebur128`, `silencedetect`, `ffprobe`, dan inspeksi visual spectrogram `qa/audio-spectrogram.png`. Pemilik proyek disarankan melakukan listening check akhir pada headphone & speaker HP sebelum publikasi.

## 5. Mobile Safe-Zone & Hygiene QA
- [x] Subtitle lower-middle `bottom: 420px`, `left/right: 84px`, maks **2 baris** di seluruh 10 cue.
- [x] Kontras tinggi WCAG AA di seluruh label/callout (dark backing pill).
- [x] `tsc --noEmit`: `0` error.
- [x] Automated hygiene scan: **`0` komentar kode** di `src/` & `scripts/`, **`0` em-dash (`—`)** di kode, `voice.txt`, dan caption.

## 6. Performa QA Script & Resolusi Masalah
Pada akhir eksekusi unit `systemd`, script warisan `short_qa.py` mencoba mengalokasikan array RGB penuh (`2700` frame × float32) sehingga melebihi batas cgroup `MemoryMax=2.9G` dan tertahan di swap. Unit dihentikan bersih (`RAM` langsung pulih ke `3.6 GiB` bebas) dan QA dijalankan ulang dengan script streaming hemat memori `scripts/run_qa_safe.py` (`< 20 MB` RAM, selesai `36 detik`).
