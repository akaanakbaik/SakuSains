---
title: "Production Memory Detail: Video 012 (Final)"
date: 2026-12-29
tags:
  - sakusains
  - video-012
  - memory
  - final
status: final-uploaded-owscdn
---

# Catatan Memori & Pelajaran Kunci: Video 012 (Final)

## 1. Keputusan & Hasil Final
- **Durasi Eksak:** `60.000000s` (`2.700 frame @ 45/1 FPS`), dicapai dengan menyisipkan jeda napas sinematik di batas diam antar klausa dari MP3 ElevenLabs V4 asli (`51.331s`) **tanpa** speed/pitch stretch.
- **Audio:** 6-bus Freesound *sidechain-ducked* + 2-pass `loudnorm` -> **`-16.3 LUFS`** (MP4), `LRA 3.8 LU`, Peak **`-1.7 dBFS`**, `SILENCES: none`. Double `lowpass=4600` membersihkan energi `15–19 kHz` `sfx_steam_hiss_415287`.
- **Visual Hybrid:** 3 klip Pixabay berbeda (`2793`, `2792`, `301691` vertical slow-mo glass bowl) + 4 modul Three.js (`DoubleSide` amber pericarp cutaway, crack -> starch leg extrusion -> foam expansion -> launch) + Saku 2D (`Saku.md`, tanpa `flipX`) + Lottie `steam-pop.json`.
- **SSH-Proof Render:** PID-1 transient systemd service (`sakusains-video-012-final.service` di `/system.slice/`, `CPUQuota=180%`, `MemoryHigh=2000M`, `MemoryMax=3000M`) bertahan melewati terputusnya sesi. Tambahan `--timeout=120000` wajib dipakai untuk chunk `OffthreadVideo` di bawah quota CPU agar tidak terkena default timeout `28s`.
- **OwsCDN:** [https://cdn.owens.my.id/ydy2zKgl.mp4](https://cdn.owens.my.id/ydy2zKgl.mp4) (`HTTP/2 200`, `43,548,318 bytes`, `expire=never`). Respons mentah lokal disimpan gitignored (`chmod 600`).
- **QA:** `0` black frames, `0` unplanned white frames, `0` frozen spans `>= 12f`, `ORPHAN CHROME: CLEAN (0)`, `8/45` contact sheets diinspeksi visual.

## 2. Pelajaran Penting untuk Episode 013+
1. **Selalu tambahkan `--timeout=120000` dan 1x auto-retry** pada perintah `remotion render` chunk yang memuat `OffthreadVideo` di bawah `CPUQuota=180%`.
2. **Double `lowpass=4600`** lebih efektif dari single `lowpass=6200` untuk meredam desis frekuensi tinggi di atas 15 kHz pada SFX uap.
3. **`side={THREE.DoubleSide}` + rim cap tersendiri** wajib pada cutaway cangkang organik tipis di Three.js agar tepi kulit tampak tebal dan tidak tembus pandang.
