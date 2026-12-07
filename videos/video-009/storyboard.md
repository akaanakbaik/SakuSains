---
title: "Storyboard & Camera Plan Video 009"
date: 2026-12-07
tags:
  - sakusains
  - video-009
  - storyboard
aliases:
  - Storyboard Video 009
status: ready-for-voice-sync
---

# Storyboard & Koreografi Kamera SakuSains Video 009

- **Judul:** Kenapa Luka Bisa Sembuh Sendiri?
- **Target Durasi:** `52.0 detik` (`1560 frames` @ `30 FPS`, akan disinkronkan presisi saat `narration.mp3` ElevenLabs V4 tersedia).
- **Format:** Vertikal `9:16` (`1080 x 1920`), Hybrid Real Footage x 2D x 3D.

| Scene | Estimasi Waktu (Frame) | Narasi Kunci | Pendekatan Visual | Koreografi Kamera & Transisi |
|---|---|---|---|---|
| **S1 — Hook: Luka Kecil Sehari-hari** | `0.0s - 7.5s` (`f0 - f225`) | *"Pernah sadar nggak? Saat jarimu tergores kecil, darah memang keluar. Tapi tak lama kemudian, perdarahannya berhenti. Bagaimana kulit kita memperbaikinya?"* | Real footage tangan membalik kertas (Pixabay `143683`) -> transisi ke foto plester/luka ringan (`1235337`) dengan indikator fokus mikroskopis 2D bersih. | Slow push-in pada jari/kertas (skala `1.04 -> 1.14`), crossfade halus ke makro plester + zoom-dive halus menembus permukaan kulit (`f210-f225`). |
| **S2 — Hemostasis: Menghentikan Darah** | `7.5s - 18.5s` (`f225 - f555`) | *"Tubuh punya sistem perbaikan alami yang bekerja bertahap. Pertama, pembuluh darah menyempit. Trombosit berkumpul membentuk sumbat awal, lalu jaring fibrin menguncinya menjadi bekuan darah yang kuat."* | 3D Penampang Kulit (Epidermis, Dermis, Hipodermis) + kapiler cedera. Vasokonstriksi nyata -> aliran eritrosit bikonkaf -> agregasi trombosit -> anyaman serat fibrin 3D mengunci bekuan. Label 2D bersih: `Tahap 1: Hemostasis`, `Trombosit`, `Jaring Fibrin`. | Dolly-in menembus kulit -> tracking mengikuti aliran darah menuju celah kapiler -> orbit halus 28 derajat memperlihatkan anyaman fibrin mengunci trombosit. |
| **S3 — Inflamasi & Keropeng Pelindung** | `18.5s - 29.5s` (`f555 - f885`) | *"Selanjutnya, sel imun seperti neutrofil dan makrofag datang membersihkan bakteri serta jaringan rusak. Di permukaan, darah mengering membentuk keropeng sebagai pelindung sementara, bukan kulit baru."* | 3D Area luka & permukaan epidermis: neutrofil berlobus & makrofag bermigrasi membersihkan partikel bakteri/serpihan rusak dan mengirim sinyal perbaikan. Di atas celah luka, keropeng cokelat-merah tua mengeras sebagai perisai sementara (terpisah dari epidermis). Label 2D: `Tahap 2: Inflamasi`, `Neutrofil & Makrofag`, `Keropeng (Pelindung Sementara)`. | Tilt-up dan truck-right dari dermis menuju batas epidermis -> rack-focus konseptual memperlihatkan keropeng di atas sambil aktivitas imun berlangsung di bawahnya. |
| **S4 — Proliferasi & Remodeling (Hero 3D)** | `29.5s - 43.0s` (`f885 - f1290`) | *"Di bawah keropeng, fibroblas memproduksi kolagen, pembuluh darah baru tumbuh, dan sel kulit keratinosit menutup permukaan luka. Jaringan baru ini lalu ditata ulang agar makin kuat, meski kecepatan sembuhnya berbeda tergantung kedalaman luka."* | 3D Hero Sequence: fibroblas gelendong menenun serat kolagen (Tipe III longgar -> Tipe I padat & teratur), cabang kapiler baru tumbuh (angiogenesis), keratinosit merayap dari kiri-kanan menutup celah epidermis di bawah keropeng, lalu keropeng terangkat perlahan. Label 2D: `Tahap 3-4: Proliferasi & Remodeling`, `Fibroblas & Kolagen`, `Keratinosit`. | Fly-through melintasi anyaman kolagen dermis -> push-in ke pertemuan sel keratinosit -> pull-back halus memperlihatkan jaringan kulit baru yang menyatu kokoh. |
| **S5 — Payoff: Kulit Sembuh & Saku** | `43.0s - 52.0s` (`f1290 - f1560`) | *"Pernah punya bekas luka yang ceritanya paling kamu ingat? SakuSains. Kenali Dunia, Pahami Sains!"* | Real foto kulit tangan sehat hangat (Pixabay `10577770`) bertransisi ke studio hangat SakuSains dengan **Saku** (`100% Saku.md`, tanpa `flipX`) berpose ramah bertanya lalu melambai saat tagline wajib terucap, disertai kartu ringkas 4 tahap & teks bersih `SakuSains` / `Kenali Dunia, Pahami Sains!`. | Pull-back elegan dari foto kulit sehat (`1.12 -> 1.04`) -> crossfade halus ke Saku (`scale 1.60 -> 1.54`, creep kontinu, nol static hold). |

## Catatan Transisi & Kontinuitas Ruang
- Setiap perpindahan antar-adegan 3D (S2 -> S3 -> S4) menggunakan `visible` toggling dengan cross-blend kamera yang mempertahankan posisi vertikal lapisan Epidermis-Dermis-Hipodermis agar penonton tidak pernah kehilangan orientasi ruang.
- Tidak ada frame diam (`frozen span >= 12f`): seluruh real media memakai motion dolly/pan halus dan seluruh 3D memakai `cameraCreep` deterministik.
