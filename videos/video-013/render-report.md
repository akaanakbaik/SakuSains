---
title: "Render Report (SSH-Proof PID-1 Systemd): Video 013"
date: 2026-12-29
tags:
  - sakusains
  - video-013
  - render-report
status: final-render-complete
---

# Laporan Render Final: SakuSains Video 013

## 1. Metode Render Tahan Putus SSH (`systemd-run` PID-1)
- **Unit:** `sakusains-video-013-final.service` (transient system unit di `/system.slice/`, kebal putus SSH maupun restart sesi terminal).
- **Script:** `scripts/launch_systemd_render.sh` & `scripts/run_final_detached.sh`.
- **Resource Cap VPS Aman:** `CPUQuota=180%`, `MemoryHigh=2000M`, `MemoryMax=3000M`, `Nice=19`, `IOSchedulingClass=idle`, `KillMode=control-group`, `--concurrency=1`, `ffmpeg -threads 2`.
- **Resolusi 3D & Kualitas:** `ThreeCanvas 720×1280` (`scale(1.5)` -> `1080×1920`), `RoomEnvironment` PMREM IBL, `ACESFilmicToneMapping`, chunk H.264 `CRF 14`, concat + mux akhir **`libx264 High L4.0 CRF 16 yuv420p BT.709`**.
- **Ketahanan VPS:** `loginctl enable-linger root` aktif (`Linger=yes`) dan helper sesi permanen dibuat di `/root/sakusains/start-agy-persistent.sh`.

## 2. Log Durasi Aktual per Chunk (`2.700 frame` @ `45 FPS` = `60.000s`)

| Chunk | Rentang Frame | Mulai -> Selesai (UTC) | Status |
|---|---|---:|---|
| **Chunk 0** | `0–539` | `04:16:13Z -> 05:38:00Z` (`1j 21m 47s`) | OK (`540f`) |
| **Chunk 1** | `540–1079` | `05:38:00Z -> 08:21:02Z` (`2j 43m 02s`) | OK (`540f`) |
| **Chunk 2** | `1080–1619` | `08:21:02Z -> 11:41:41Z` (`3j 20m 39s`) | OK (`540f`) |
| **Chunk 3** | `1620–2159` | `11:41:41Z -> 13:13:36Z` (`1j 31m 55s`) | OK (`540f`) |
| **Chunk 4** | `2160–2699` | `13:13:36Z -> 14:48:34Z` (`1j 34m 58s`) | OK (`540f`) |
| **Concat + Mux** | `0–2699` | `14:48:34Z -> 14:51:00Z` (`2m 26s`) | **OK (`2.700f`, `60.000s`, `33.806.574 bytes`)** |

Total waktu eksekusi render penuh: **`10 jam 34 menit 47 detik`** (0 error, 0 retry).

## 3. Kondisi VPS Pasca-Render
- **GPU:** Tidak ada GPU fisik (CPU SwiftShader `swangle`).
- **Orphan Chrome:** `CLEAN (0)`.
- **RAM tersedia:** `4.5 GiB / 7.8 GiB` (`load average: 2.49, 1.41, 1.46`).
- **Disk kosong:** `85G / 157G` (`44%` terpakai).
- **Layanan Docker:** Seluruh `11` container tetap berjalan sehat.

## 4. Evaluasi Optimasi untuk Video 014+
Penggunaan `ThreeCanvas 720×1280` secara penuh di seluruh 60 detik menghasilkan ketajaman visual tinggi tetapi memakan ~10,5 jam di CPU `swangle` dengan `CPUQuota=180%`. Untuk episode berikutnya yang mengutamakan efisiensi waktu di VPS ini, gunakan `540×960` (`scale 2×`) atau kombinasikan footage/2D pada segmen non-3D agar waktu render turun ke kisaran ~2,5–3,5 jam.
