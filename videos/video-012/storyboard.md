---
title: "Storyboard: Kenapa Jagung Bisa Meledak Menjadi Popcorn? (Video 012)"
date: 2026-12-28
tags:
  - sakusains
  - video-012
  - storyboard
status: gate-1-pre-tts
---

# Storyboard: Video 012 (`60,000 detik` / `2.700 frame @ 45 FPS`)

> **Status:** Rencana Gerbang 1 (pra-TTS). Rentang frame dan durasi setiap shot akan diselaraskan secara presisi terhadap timestamp aktual file MP3 ElevenLabs V4 pada Gerbang 2, sementara total akhir dikunci tepat **`60,000 detik` (`2.700 frame`)**.

| Shot | Waktu (s) | Frame (`45 FPS`) | Lapisan Visual | Kamera & Transisi | Lighting & Palet | Narasi Terencana | Cue SFX Terencana |
|---|---:|---:|---|---|---|---|---|
| **S1: Hook** | `00.00–05.50` | `0–248` | Real Footage macro kernel di panci (crop 9:16, `<Sequence>`) + kinetic title singkat | Macro push-in halus (`scale 1.04 -> 1.14`) -> cross-dissolve 14f | Warm golden practical, `#121014` panci gelap, `#D98A2B` kernel | *"Biji jagung keras ini tampak diam di panci panas. Tapi sebentar lagi, ia meledak puluhan kali lebih besar. Kok bisa?"* | `A01` kernel jatuh + `A02` desis panas panci lembut |
| **S2: Pemanasan** | `05.50–12.00` | `248–540` | Match-cut Real Footage -> 3D `HeatingPressureScene3D` (kernel organik di permukaan besi cor) + gauge suhu naik | Dolly-in menuruni tepi panci menuju permukaan kernel | Key warm makin kuat, kontras bayangan kontak tegas | *(Transisi visual panas naik + napas 0.4s sebelum kalimat berikutnya)* | `A02` sizzle halus + `A03` transisi whoosh tipis + awal `A04` ambien mikro |
| **S3: Struktur Internal** | `12.00–22.00` | `540–990` | 3D `CutawayAnatomyScene3D` (perikarp terbelah, pati, kantong air, germ) + `AnatomyCallouts` SVG draw-on + **Saku** 2D (pose `explain`, kiri-bawah, tanpa `flipX`) | Cutaway fly-in menembus kulit -> slow orbit `32°` mengelilingi penampang | Studio mikro netral agar krem pati `#F7F1E1` & air biru-pucat jelas terbaca | *"Rahasianya ada di dalam. Di balik kulit kedap bernama perikarp, tersimpan pati padat dan sedikit air."* | `A04` ambien ruang + `A05` aksen molekuler halus (non-literal) |
| **S4: Tekanan & Uap** | `22.00–33.00` | `990–1485` | 3D cutaway + `InstancedMesh` gelembung uap internal + stress heatmap ember halus pada perikarp + indikator `~177–180°C` & bar tekanan konseptual | Fast-controlled push-in + subtle micro-tremor tegangan di 2s terakhir | Deep amber thermal ramping (`#E85D2A` hemat) | *"Saat dipanaskan mendekati seratus delapan puluh derajat Celsius, air menjadi uap bertekanan tinggi. Kulit keras itu menahannya bagai panci presto mini, sementara pati melunak jadi gel panas."* | `A06` desis uap terkompresi naik + `A07` low tension bed (non-literal) |
| **S5: Popping (Klimaks)** | `33.00–43.00` | `1485–1935` | 3D `CrackPopJumpScene3D` (6 tahap: deformasi -> retak tipis -> pelepasan uap -> busa pati mengembang & mengeras -> **"kaki" pati** melontarkan popcorn) + Lottie `steam-pop` -> match-cut singkat footage slow-mo | High-speed reveal pull-back + upward jump tracking parabola | Highlight terang terkendali pada busa krem `#F7F1E1` & uap tipis transparan | *"Begitu melewati batas kuatnya... kulit pun retak! Tekanan turun drastis, uap mendorong pati mengembang menjadi busa berpori yang seketika mengeras dan melontarkan popcorn."* | `A08` retakan kulit crisp -> (+6ms akustik terinspirasi) `A09` POP resonansi rongga + `A10` ekspansi busa & lepas landas |
| **S6: Suara & Biji Gagal** | `43.00–52.00` | `1935–2340` | 3D slow-rotate popcorn & rongga uap + `AcousticWaveOverlay` (`~6 ms pasca-retakan`) -> 2D `KernelComparison` (*Ideal ~13–14.5% air* vs *Gagal: kering / retak*) | Smooth lateral slide + breathing parallax kartu perbandingan | Netral jernih, kontras tinggi WCAG AAA | *"Uniknya, suara pop lahir dari pelepasan uap di rongga dalam, bukan sekadar kulit pecah. Biji gagal meletup biasanya terlalu kering atau kulitnya sudah retak."* | `A11` soft replay POP pelan edukatif + `A12` klik popcorn jatuh di mangkuk |
| **S7: Penutup & Tagline** | `52.00–60.00` | `2340–2700` | Footage/3D mangkuk popcorn (transisi hangat 2s) -> Studio terang `#EEF4FA` + **Saku** 2D (pose `wave`, senyum ramah, kedipan `6f`, tanpa `flipX`) + ringkasan 4 kata kunci (`Air · Panas · Tekanan · Pati`) + tagline resmi + hold bersih `1.2s` | Pull-back mangkuk -> settle stabil bersih | Warm cozy -> Studio `#EEF4FA` | *"Semua berkat paduan air, panas, tekanan, dan ekspansi pati. SakuSains. Kenali Dunia, Pahami Sains!"* | `A12` mangkuk ringan + `A03` transisi lembut + `A13` musik resolve fade-out `1.8s` |
