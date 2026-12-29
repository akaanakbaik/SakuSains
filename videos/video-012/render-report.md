---
title: "Render Report (SSH-Proof Systemd Final Render): Video 012"
date: 2026-12-29
tags:
  - sakusains
  - video-012
  - render-report
status: final-render-complete
---

# Laporan Render Final: SakuSains Video 012

## 1. Metode Render Tahan Putus SSH (`systemd-run` PID-1)
- **Unit:** `sakusains-video-012-final.service` (transient system unit di `/system.slice/`, **tanpa `--user`**, sehingga kebal terhadap putus SSH, `SIGHUP`, maupun `Linger=no`).
- **Script:** `scripts/launch_systemd_render.sh` & `scripts/run_final_detached.sh`.
- **Resource Cap VPS Aman:** `CPUQuota=180%`, `MemoryHigh=2000M`, `MemoryMax=3000M`, `Nice=19`, `IOSchedulingClass=idle`, `KillMode=control-group`, `--concurrency=1`, `ffmpeg -threads 2`.
- **Opsi Kualitas & Ketahanan:** `--codec h264 --crf 14 --pixel-format yuv420p --timeout=120000` (ditambah 1x auto-retry per chunk) dengan skip otomatis via `ffprobe nb_frames`.

## 2. Log Durasi per Chunk (Total `2.700 frame` @ `45 FPS` = tepat `60,000s`)

| Chunk | Rentang Frame | Isi Dominan | Waktu Mulai -> Selesai (UTC) | Ukuran | Status |
|---|---|---|---:|---:|---|
| **Chunk 0** | `0–539` | S1 Footage + S2 3D Heating + awal S3 | `2026-12-28 15:20:59 -> 16:00:41` (`39m 42s`) | `20 MB` | OK (`540f`) |
| **Chunk 1** | `540–1079` | S3 Cutaway + Saku + S4 Tekanan | `2026-12-28 16:00:41 -> 18:04:27` (`2j 03m 46s`) | `6.0 MB` | OK (`540f`) |
| **Chunk 2** | `1080–1619` | S4 Tekanan -> S5A Crack/Pop/Jump + Lottie | `2026-12-28 18:04:27 -> 20:15:43` (`2j 11m 16s`) | `13 MB` | OK (`540f`) |
| **Chunk 3** | `1620–2159` | S5A -> S5B Footage -> S6A Akustik -> awal S6B | Retry `2026-12-29 01:31:32 -> 02:47:01` (`1j 15m 29s`) | `13 MB` | OK (`540f`) |
| **Chunk 4** | `2160–2699` | S6B 2D + S7A Footage + S7B Studio Saku | `2026-12-29 02:47:01 -> 02:52:54` (`5m 53s`) | `14 MB` | OK (`540f`) |
| **Concat + Mux** | `0–2699` | `libx264 High L4.0 CRF 16 BT.709` + `final-mix.mp3` | `02:52:54 -> 02:55:29` (`2m 35s`) | **`42 MB`** | **OK (`2700f`, `60.000s`)** |

## 3. Catatan Pemulihan Insiden
- Percobaan pertama Chunk 3 berhenti di frame `1791` (`2026-12-28 20:49Z`) karena timeout default Remotion `28s` saat decode `s5b_popcorn_pop.mp4` di bawah `CPUQuota=180%`.
- Karena desain chunk resumable, Chunks 0–2 (`1.620 / 2.700 frame` = 60%) **tetap utuh** dan otomatis di-`SKIP`. Setelah menambahkan `--timeout=120000` + auto-retry 1x, Chunk 3 dan Chunk 4 selesai mulus tanpa error.

## 4. Status VPS Pasca-Render
- **GPU:** Tidak ada GPU fisik (render CPU SwiftShader `swangle`).
- **Orphan Chrome:** `CLEAN (0)`.
- **RAM tersedia:** `4.8 GiB / 7.8 GiB` (`load average: 2.29`).
- **Disk kosong:** `86G / 157G` (43% terpakai).
- **Layanan Docker:** Seluruh 11 container aktif & sehat.
