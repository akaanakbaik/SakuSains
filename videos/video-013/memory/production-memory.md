---
title: "Production Memory Detail: SakuSains Video 013"
date: 2026-12-29
tags:
  - sakusains
  - video-013
  - lessons-learned
status: final-uploaded-owscdn
---

# Catatan Memori Produksi Detail: Video 013

## Keputusan Kunci
- **Override Durasi:** Mengunci tepat **`60.000s` (`2.700 frame @ 45 FPS`)** sesuai arahan episode Video 013.
- **Narasi:** `ElevenLabs V4` manual (`Afri`, `54.674s` sumber asli, `atempo=1.0`, 9 paragraf, 124 kata lisan, 0 em-dash, 0 SSML `<break>`).
- **Koreksi Audio:** Menambahkan `level=disabled` pada `alimiter` FFmpeg agar tidak menaikkan loudness otomatis di atas `-16 LUFS`, menghasilkan **`-16.4 LUFS`**, **`LRA 2.7 LU`**, **`Peak -1.8 dBFS`**.
- **Ketahanan SSH:** `loginctl enable-linger root` (`Linger=yes`), `/root/sakusains/start-agy-persistent.sh`, dan unit PID-1 `/system.slice/sakusains-video-013-final.service` menjaga render tetap tuntas walau sesi SSH beberapa kali terputus/restart.
- **Resolusi 3D & Framing:** Inspeksi 10 still awal + 5 still `v2` memperbaiki framing `9:16` sehingga seluruh medan dipol, 9 sel domain, kontak paku-magnet, dan perbandingan Fe/Cu/Al tampil utuh.

## Pelajaran untuk Video 014
1. **`ThreeCanvas 720×1280` full-60s di CPU `swangle` (`CPUQuota=180%`) memakan ~10,5 jam.** Untuk memangkas waktu ke ~2,5–3,5 jam di VPS tanpa GPU, gunakan `540×960` (`scale 2×`) dan batasi 3D aktif hanya pada adegan yang membutuhkan kedalaman spasial.
2. **Skema `shots.json` untuk `short_qa.py` wajib memakai kunci `{ "id", "a", "b" }`** ditambah `"xfade"` agar tidak terjadi `KeyError: 'a'`.
3. **Kurasi hasil pencarian Freesound secara manual berdasarkan judul** (berhasil menghindari *squeaking drawer*, *UI beep*, dan *healing spell* pada percobaan pertama).
4. **Kredit wajib CC BY 4.0:** `AstrariumRecords` (`884397`) dan `mokasza` (`810185`) wajib tetap tercantum di `captionandtag.md`.
