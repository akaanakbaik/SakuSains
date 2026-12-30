# Asset Manifest: SakuSains Video 014

Seluruh aset visual dan audio berasal dari sumber legal berlisensi jelas (Pixabay Content License, Wikimedia CC BY-SA, Freesound CC0/CC BY). Tidak ada aset berlisensi non-komersial (`CC BY-NC`), watermark, atau unduhan ilegal.

## 1. Visual (Footage & Foto Macro)

| Nama Aset | Sumber | Lisensi | Resolusi | File Lokal | Shot Digunakan | Status Legal & Catatan |
|---|---|---|---|---|---|---|
| `px_50041_gecko_glass_toepad.mp4` (`ChristianBodhi`) | Pixabay Video (`ID 50041`) | Pixabay Content License | `3840×2160` -> `1080×1920` @ `45 FPS` | `public/media/s1_gecko_glass.mp4` | Shot 01 | **APPROVED** — Crop vertikal + colorbalance hangat |
| `wm_sem_4.jpg` (*Gecko foot on glass.JPG*) | Wikimedia Commons | CC BY-SA 3.0 | High-res macro | `public/media/s2_gecko_toepad_macro.jpg` | Shot 02 | **APPROVED** — Atribusi Wikimedia Commons dicatat di caption/kredit |
| `wm_gecko_feet.jpg` (*Gecko feet.jpg*) | Wikimedia Commons | CC BY-SA 4.0 | `1465×1877` | `public/media/s8_gecko_underside.jpg` | Shot 08 | **APPROVED** — Atribusi Wikimedia Commons dicatat |
| `wm_hemidactylus_frenatus_foot.jpg` | Wikimedia Commons | CC BY-SA 4.0 | `2592×1944` | `assets/images/wm_hemidactylus_frenatus_foot.jpg` | Referensi 3D | **APPROVED** — Referensi anatomi V-chevron *H. frenatus* |
| `wm_gecko_secret_power.jpg` | Wikimedia Commons | CC BY-SA 3.0 | `4872×3422` | `assets/images/wm_gecko_secret_power.jpg` | Referensi riset | **REFERENCE ONLY** — Tidak tampil di render |
| `scale-ring.json` | Buatan orisinal SakuSains | Milik proyek | Vector SVG Lottie | `public/lottie/scale-ring.json` | Transisi Shot 02->03, 04->05 | **APPROVED** — Deterministik `goToAndStop` |

*Aset ditolak setelah inspeksi visual:* `px_263302` (bukan cicak), `px_25573` (anole + letterbox), `wm_japanese_gecko_1080p.webm` (buram), `wm_house_gecko_1080p.webm` (kompresi rendah + pillarbox).

## 2. Audio (Freesound API HQ Preview)

| File Lokal | ID Freesound | Pembuat | Lisensi | Durasi | Peran |
|---|---:|---|---|---:|---|
| `amb_evening_room_656629.mp3` | `656629` | Lublb | CC0 1.0 | `57.21s` | Ambience ruangan malam (Shot 01–02, 08) |
| `foley_soft_tap_204605.mp3` | `204605` | pikachu09 | CC0 1.0 | `5.94s` | Foley sentuhan lembut jari cicak |
| `sfx_whoosh_dive_364660.mp3` | `364660` | original_sound | CC BY 3.0 | `2.00s` | Transisi skala masuk & balik (reverse) |
| `amb_micro_world_875154.mp3` | `875154` | bassimat | CC0 1.0 | `108.82s` | Drone ruang mikro (non-literal) |
| `foley_velcro_peel_28547.mp3` | `28547` | HerbertBoland | CC BY 4.0 | `0.25s` | Analogi peel pelepasan >30° (Shot 07) |
| `sfx_keratin_brush_332666.mp3` | `332666` | Reitanna | CC0 1.0 | `1.60s` | Tekstur hutan setae (non-literal, Shot 04) |
| `sfx_rustle_spatulae_22669.mp3` | `22669` | sherlock | CC BY 4.0 | `1.21s` | Tekstur halus spatulae (non-literal, Shot 05) |
| `sfx_vdw_pluck_728668.mp3` | `728668` | ondrosik | CC0 1.0 | `7.17s` | Resonansi organik van der Waals (non-literal, Shot 06) |
| `sfx_soft_pop_878434.mp3` | `878434` | zenosounds | CC BY 4.0 | `2.04s` | Aksen "bukan pengisap" (Shot 02) |
| `sfx_closing_chime_878249.mp3` | `878249` | Qvantor | CC0 1.0 | `0.99s` | Chime penutup SakuSains (Shot 08) |
| `music_science_piano_212938.mp3` | `212938` | waveplaySFX | CC0 1.0 | `59.14s` | Musik latar dokumenter sains minimal |
| `narration-original.mp3` | ElevenLabs V4 (Owner) | SakuSains | Milik proyek | *Pending* | Menunggu unggahan manual dari pemilik proyek |

**Catatan Atribusi CC BY:** Kredensial pembuat untuk SFX CC BY (`original_sound`, `HerbertBoland`, `sherlock`, `zenosounds`) serta foto Wikimedia (`CC BY-SA 3.0 / 4.0`) dicantumkan lengkap pada `captionandtag.md` / `publishing-kit.md`.
