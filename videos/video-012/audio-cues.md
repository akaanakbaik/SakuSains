---
title: "Audio Cue Sheet (Gerbang 1 Pre-TTS): Video 012"
date: 2026-12-28
tags:
  - sakusains
  - video-012
  - audio-cues
status: gerbang-1-planned
---

# Audio Cue Sheet (Terencana Pra-TTS): Video 012

> **Status:** Gerbang 1 (Rencana Sound Design). **Belum ada file SFX/musik yang diunduh** dan **belum ada audio TTS** yang diterima. Seluruh timing akhir akan dikunci presisi ke `narration-original.mp3` pada Gerbang 2 mengikuti standar `EFFECTSOUND.md` v2.0.0 dan `ALUR.md`.

---

## 1. Arsitektur 6 Bus Audio (Pemisahan Kontrol)

| Bus | Peran | Level Saat Narasi Bicara (rel. VO) | Level Saat Jeda / Aksi | Catatan Processing |
|---|---|---:|---:|---|
| **1. Narration (`VO`)** | Pusat penyampaian informasi | **`0 dB` (anchor)** | - | `highpass=80`, EQ `-1.5 dB @ 260 Hz`, `+1.8 dB @ 3.2 kHz`, kompresi lembut `2.4:1`, `48 kHz Stereo` |
| **2. Music** | Emosi, rasa ingin tahu, klimaks & resolve | Sidechain-ducked **`-6` s.d. `-9 dB`** lebih rendah | **`-10` s.d. `-13 dB`** | Fade-in `0.5s`, notch `-2.5 dB @ 2.4 kHz` beri ruang vokal, fade-out `1.8s` |
| **3. Ambient** | Kontinuitas ruang panci & ruang internal | **`-20` s.d. `-24 dB`** | **`-16` s.d. `-20 dB`** | Loop bersih, bandpass hangat `110–680 Hz` untuk pad mikroskopis |
| **4. Foley** | Realisme panci, biji, & mangkuk | **`-10` s.d. `-14 dB`** | **`-6` s.d. `-10 dB`** | Terdengar jelas di speaker ponsel (pelajaran V006) |
| **5. Main SFX** | Desis uap, retak kulit, POP resonansi, ekspansi | **`-9` s.d. `-12 dB`** | **`-6` s.d. `-9 dB`** | Pisahkan retakan, pelepasan uap, lompatan, & kontak mangkuk |
| **6. Accent / Transition** | Whoosh lembut, aksen konseptual, impact sub ringan | **`-12` s.d. `-15 dB`** | **`-9` s.d. `-12 dB`** | Prinsip `cinetic`: antisipasi sebelum cut, attack tepat kontak, tail melintas cut |

**Target Master Final (`final-mix.mp3`):** **`-16.0 ± 0.5 LUFS`** integrated stereo, **`LRA 2–6 LU`**, True Peak **`<= -1.0 dBTP`**, `AAC LC 48 kHz Stereo`, **2-pass `loudnorm`**, wajib diperiksa `ebur128`, `silencedetect`, `astats`, dan `showspectrumpic`.

---

## 2. Daftar Cue Sound Design Terencana

| Cue ID | Shot / Waktu Rencana (s) | Bus | Fungsi Suara | Label Diegetik / Non-Literal | Kebutuhan Pencarian Aset Gerbang 2 (CC0 / CC BY) |
|---|---|---|---|---|---|
| **V01** | `00.35–58.00` (dengan jeda SFX) | Narration | Narasi Bahasa Indonesia (`Afri`, ElevenLabs V4) | Utama | Menunggu upload manual pemilik proyek (`assets/audio/source/narration-original.mp3`) |
| **A01** | S1 (`0.00–1.40`) | Foley | Biji jagung kering jatuh & bergesek di dasar panci | Diegetik / Literal | Freesound: *corn kernels drop pot / seeds rattle metal* |
| **A02** | S1–S2 (`0.40–12.00`) | Foley / Ambient | Suara pemanasan minyak/panci ringan (*gentle sizzle / warmth*) | Diegetik / Literal | Freesound: *gentle pan sizzle / oil warming subtle* |
| **A03** | Transisi (`5.40, 11.90, 21.90, 42.90, 52.00`) | Accent / Transition | Airy whoosh halus sebagai jembatan perpindahan skala | Non-diegetik / Stylized | Freesound: *soft airy whoosh* (lowpass `5.0 kHz`) |
| **A04** | S3–S4 (`12.00–32.80`) | Ambient | Ruang mikroskopis hangat selama cutaway kernel | **Non-literal / Stylized** | Freesound: *warm subtle ambient drone* (`highpass=110, lowpass=680 Hz`) |
| **A05** | S3 (`13.80, 17.50, 20.10`) | Accent | Penanda lembut munculnya label anatomi | **Non-literal / Stylized** | Freesound: *soft organic marimba/tap accent* |
| **A06** | S4 (`22.50–33.00`) | Main SFX | Desis uap terkompresi naik perlahan | **Stylized / Konseptual** | Freesound: *steam pressure hiss build* |
| **A07** | S4 (`27.00–33.00`) | Accent / Sub | Low-frequency tension bed tipis (tanpa horor) | **Non-literal / Stylized** | Freesound: *subtle low tension swell* (cut di bawah `45 Hz`) |
| **A08** | S5 (`35.20`) | Main SFX | **Retakan awal kulit keras (crisp dry snap)** | Diegetik / Literal | Freesound: *dry nut/shell crack tiny crisp* |
| **A09** | S5 (`35.21` / pasca-retakan) | Main SFX | **Suara "POP" resonansi uap rongga** (dipisah dari A08!) | Diegetik / Literal | Freesound: *single popcorn pop clean close-up* |
| **A10** | S5 (`35.25–39.50`) | Main SFX / Foley | Ekspansi cepat berpori + putaran/lompatan kecil | Diegetik / Stylized blend | Freesound: *foam puff expansion / light airy pop whoosh* |
| **A11** | S6 (`44.20`) | Main SFX | Replay mini suara "pop" untuk mendukung penjelasan akustik | Diegetik / Edukatif | Potongan pendek `A09` lebih pelan (`-4 dB` dari klimaks) |
| **A12** | S6–S7 (`49.50–55.00`) | Foley | Popcorn ringan jatuh & bergerak di dalam mangkuk | Diegetik / Literal | Freesound: *popcorn falling bowl / light crunch rustle* |
| **A13** | Full (`0.00–60.00`) | Music | Bed musik dokumenter sains modern hangat (tanpa vokal) | Non-diegetik | Freesound: *warm science documentary instrumental* (`CC0`/`CC BY`) |

---

## 3. Catatan Penting Pra-Gerbang 2
- Jangan pernah memakai **satu suara ledakan bom** untuk momen retak, uap, dan popping; pisahkan minimal menjadi `A08` (retak kulit), `A09` (pop resonansi uap), `A10` (ekspansi/lompatan), dan `A12` (kontak wadah).
- Semua proses internal (cutaway, panas, tekanan naik) **tidak menghasilkan suara nyata yang terdengar telinga** di dunia fisik; tandai `A04`, `A05`, `A06`, `A07` sebagai *non-literal / stylized*.
- Pemeriksaan akhir wajib mencakup: (1) uji `ebur128`, `silencedetect`, `astats`, (2) inspeksi visual `qa/audio-spectrogram.png` & `narration-waveform.png`, (3) cek dengar fisik oleh pemilik proyek pada headphone & speaker ponsel (karena VPS headless tanpa speaker fisik).
