---
title: "Asset Register & License Audit: SakuSains Video 013"
date: 2026-12-29
tags:
  - sakusains
  - video-013
  - assets
  - licensing
status: phase-2-verified
---

# Register Aset & Audit Lisensi: SakuSains Video 013

Seluruh aset audio eksternal diperoleh dari **Freesound API** (HQ MP3 preview) dengan verifikasi lisensi satu per satu. **0 aset CC BY-NC** digunakan. Seluruh visual 3D, tekstur PBR, maskot Saku, dan aksen Lottie dibuat secara prosedural/deterministik di dalam repository tanpa gambar/video stok berwatermark.

---

## 1. Narasi Utama

| Aset | Sumber | Path Lokal | Durasi | Keterangan |
|---|---|---|---|---|
| `narration-original.mp3` | ElevenLabs V4 (manual Web UI oleh pemilik proyek, suara `Afri - Young Social Media Creator`, `s50_sim75_v4`) | `assets/audio/source/narration-original.mp3` (salinan identik file unggahan `ElevenLabs_2026-12-29T04_01_08_Afri - Young Social Media Creator_pvc_s50_sim75_v4.mp3`) | `54.674s` | Dipertahankan utuh tanpa edit; `I=-21.3 LUFS`, `Peak=-1.7 dBFS` |

---

## 2. Aset SFX, Foley, Ambience, & Musik (Freesound)

| Prefix / Peran | Nama Aset (Freesound ID) | Pembuat | URL Sumber | Lisensi | Atribusi Wajib | Tanggal Ambil | Path Lokal | Adegan Pemakaian |
|---|---|---|---|---|---|---|---|---|
| `foley_nail_slide` | Can sliding across wooden desk (`423662`) | `KieranKeegan` | https://freesound.org/people/KieranKeegan/sounds/423662/ | CC0 1.0 | Tidak wajib | 2026-12-29 | `assets/audio/source/foley_nail_slide_423662.mp3` | S1 (hook), S6 (pra-snap) |
| `foley_magnet_glide` | Knife on Jeans.wav (`329358`) | `bassoonrckr` | https://freesound.org/people/bassoonrckr/sounds/329358/ | CC0 1.0 | Tidak wajib | 2026-12-29 | `assets/audio/source/foley_magnet_glide_329358.mp3` | S1 (gerak magnet halus) |
| `sfx_field_shimmer` | Cb harmonics tremolo (`846668`) | `NikoletB` | https://freesound.org/people/NikoletB/sounds/846668/ | CC0 1.0 | Tidak wajib | 2026-12-29 | `assets/audio/source/sfx_field_shimmer_846668.mp3` | S3 (medan, non-literal) |
| `sfx_micro_transition` | light slow swoosh.mp3 (`349698`) | `Mikes-MultiMedia` | https://freesound.org/people/Mikes-MultiMedia/sounds/349698/ | CC0 1.0 | Tidak wajib | 2026-12-29 | `assets/audio/source/sfx_micro_transition_349698.mp3` | S3→S4 & S5→S6 (transisi) |
| `amb_micro_crystal` | Deep Bass Drone.wav (`367480`) | `PRIM_ORDial` | https://freesound.org/people/PRIM_ORDial/sounds/367480/ | CC0 1.0 | Tidak wajib | 2026-12-29 | `assets/audio/source/amb_micro_crystal_367480.mp3` | S4–S5 (ambience mikro, non-literal) |
| `sfx_domain_shift` | Astrarium_Gong_OneShot_020 (`884397`) | `AstrariumRecords` | https://freesound.org/people/AstrariumRecords/sounds/884397/ | **CC BY 4.0** | **Wajib** | 2026-12-29 | `assets/audio/source/sfx_domain_shift_884397.mp3` | S5 (pergeseran domain, non-literal) |
| `foley_magnet_snap` | small metal object fall (`259553`) | `nicktermer` | https://freesound.org/people/nicktermer/sounds/259553/ | CC0 1.0 | Tidak wajib | 2026-12-29 | `assets/audio/source/foley_magnet_snap_259553.mp3` | S6 (payoff kontak logam) |
| `foley_copper_tap` | Single Coin Drop (`810185`) | `mokasza` | https://freesound.org/people/mokasza/sounds/810185/ | **CC BY 4.0** | **Wajib** | 2026-12-29 | `assets/audio/source/foley_copper_tap_810185.mp3` | S7 (perbandingan Cu) |
| `foley_aluminum_tap` | hit - glass - window 01.wav (`406261`) | `Anthousai` | https://freesound.org/people/Anthousai/sounds/406261/ | CC0 1.0 | Tidak wajib | 2026-12-29 | `assets/audio/source/foley_aluminum_tap_406261.mp3` | S7 (perbandingan Al) |
| `sfx_closing_chime` | UI Modal Open Chime (`878249`) | `Qvantor` | https://freesound.org/people/Qvantor/sounds/878249/ | CC0 1.0 | Tidak wajib | 2026-12-29 | `assets/audio/source/sfx_closing_chime_878249.mp3` | S8 (aksen penutup) |
| `music_science` | Curious Ambience.wav (`503244`) | `Reg1n0ld` | https://freesound.org/people/Reg1n0ld/sounds/503244/ | CC0 1.0 | Tidak wajib | 2026-12-29 | `assets/audio/source/music_science_503244.mp3` | S1–S8 (music bed `60.0s`) |

---

## 3. Kredit Atribusi Wajib (CC BY 4.0)

Cantumkan di deskripsi publikasi (`captionandtag.md`):
- `"Astrarium_Gong_OneShot_020"` by `AstrariumRecords` (Freesound `884397`), licensed under CC BY 4.0 (`https://creativecommons.org/licenses/by/4.0/`).
- `"Single Coin Drop"` by `mokasza` (Freesound `810185`), licensed under CC BY 4.0 (`https://creativecommons.org/licenses/by/4.0/`).

---

## 4. Aset Prosedural Internal (100% Orisinal SakuSains)

- Karakter Saku (`src/components/SakuCharacter.tsx`) mengikuti spesifikasi resmi `Saku.md`.
- Tekstur PBR prosedural (`src/three/proceduralTextures.ts`): brushed iron, roughness, copper, aluminum, walnut/slate desk, grain bump.
- Aksen vektor Lottie deterministik (`public/lottie/field-pulse.json`).
