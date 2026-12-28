---
title: "Audio Cue Sheet — Video 011"
date: 2026-12-28
tags:
  - sakusains
  - video-011
  - audio-cues
status: stage-1-preview-ready
---

# Audio Cue Sheet — Video 011

- **Judul:** Kenapa Sabun Bisa Menghilangkan Minyak, Padahal Air dan Minyak Tidak Bisa Bercampur?
- **Target Durasi:** `53.0 detik` (`2.385 frame @ 45 FPS`, maksimum ketat `57.0s`)
- **Status Narasi:** Menunggu upload manual ElevenLabs V4 ke `assets/audio/source/narration-original.mp3` (Stage 1 memakai bed SFX + Foley + Ambience + Musik ter-master)
- **Arah Musik:** Hangat, dokumenter sains modern (`ViraMiller` — *Deep Space*, CC BY 4.0), *sidechain-ducked* di Stage 2 saat narasi aktif
- **Karakter Suara:** Bersih, taktil pada adegan cuci tangan nyata, subtil & **explicitly non-literal** pada adegan molekuler mikroskopis

| Cue ID | Shot / Waktu (s) | Layer | Tujuan Suara | Asset Terpilih | Status Lisensi | Catatan Mixing & Label |
|---|---|---|---|---|---|---|
| **A01** | S1A (`0.0–3.6s`) | Foley | Air keran mengalir di tangan (awal) | Freesound `212176` (`OwlStorm` — *Tap Water 2*) | CC0 1.0 | Highpass `120 Hz`, fade in `0.25s`, fade out `0.6s`, **Diegetik / Literal** |
| **A02** | S1B (`2.8–4.4s`) | Foley | Suara pompa sabun cair | Freesound `461958` (`deleted_user_7709760` — *Soap Dispenser - Low Reverb*) | CC BY 3.0 | Sinkron transisi ke busa sabun, **Diegetik / Literal** |
| **A03** | S1B (`3.1–5.8s`) | Foley | Busa sabun & percikan lembut | Freesound `846235` (`Dakenber` — *Washing-Hands-Soap-Lather-Splashing*) | CC BY 4.0 | Fade in `0.15s`, fade out `0.5s`, **Diegetik / Literal** |
| **A04** | Transisi (`5.25s`, `12.8s`, `21.8s`, `41.8s`, `48.8s`) | SFX | Jembatan transisi lembut antar shot | Freesound `810329` (`mokasza` — *Smooth whoosh*) | CC BY 4.0 | Lowpass `5.2 kHz`, penanda transisi visual, **Non-diegetik / Stylized** |
| **A05** | S2–S5A (`5.3–33.2s`) | Ambience | Atmosfer ruang mikroskopis hangat | Freesound `855819` (`kkenny101` — *Chords-Based Triangle Wave*) | CC0 1.0 | `highpass=110 Hz`, `lowpass=680 Hz`, level rendah agar bersih tanpa harmonik kasar, **Non-literal / Stylized** |
| **A06** | S2 (`7.4s`), S3 (`14.5s`), S4 (`25.0s`) | Abstract Accent | Penanda visual polaritas, hero surfaktan, & penutupan misel | Freesound `68328` (`sandome` — *w_c_oo_08.wav*) | CC0 1.0 | Tetes lembut artistik (bukan suara nyata molekul!), **Non-literal / Stylized** |
| **A07** | S5A (`32.3–37.6s`) | Foley | Gesekan tangan menggosok busa | Freesound `832062` (`HOrvi64` — *Washing My Hands*) | CC0 1.0 | Mendukung aksi mekanis *shear force* melepaskan minyak, **Diegetik / Literal** |
| **A08** | S5B (`37.2–42.6s`) | Foley | Pembilasan air mengalir bersih | Freesound `212176` (`OwlStorm` — *Tap Water 2*) | CC0 1.0 | Highpass `120 Hz`, jembatan keluar dari 3D ke footage nyata, **Diegetik / Literal** |
| **A09** | S4 (`27.6s`), S5B (`38.5s`), S7 (`49.2s`) | SFX / Accent | Gelembung sabun pecah lembut | Freesound `788373` (`Burt575` — *bubbles pop sounds*) | CC0 1.0 | Sinkron aksen visual emulsi & gelembung Lottie |
| **A10** | Full (`0.0–53.0s`) | Music | Bed musik dokumenter sains | Freesound `742892` (`ViraMiller` — *Deep Space*) | CC BY 4.0 | Notch `-2.5 dB @ 2.4 kHz`, fade in `0.8s`, fade out `1.8s`, *sidechain-ducked* di Stage 2 |

> **Peringatan Akurasi Audio:** Proses polaritas molekul, adsorpsi surfaktan, dan pembentukan misel **tidak menghasilkan suara nyata**. Cue `A05` dan `A06` diberi status eksplisit **non-literal / stylized design** untuk membantu orientasi penonton.
