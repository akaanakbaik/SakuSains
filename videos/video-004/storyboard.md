---
title: "Storyboard & Camera Plan Video 004"
date: 2026-12-02
tags:
  - sakusains
  - video-004
  - storyboard
  - cinematography
aliases:
  - Storyboard Video 004
status: locked
---

# Storyboard & Rencana Sinematografi: Video 004

- **Format:** Vertical `1080 x 1920` (9:16), `30 FPS`
- **Durasi Preview Terkalibrasi:** `51.0 detik` (`1530 frames`)
- **Hukum Transisi (`HyperFrames Motion Doctrine`):** Perjalanan Z-maju berkesinambungan dari dunia luar (kamar tidur) -> kepala -> korteks otak -> jaringan neuron -> dunia mimpi, lalu Z-mundur halus kembali ke studio kesimpulan bersama Saku.
- **Zona Subtitle Wajib:** `bottom: 420px`, `left/right: 84px`, maksimal 2 baris, di atas latar film penuh 1080x1920.

---

## Ringkasan Pembagian Shot (`shots.json` & `timeline.ts`)

| Shot ID | Rentang Frame | Waktu (detik) | Skala & Lokasi | Gerak Kamera Utama | Fokus Ilmiah |
|---|---|---|---|---|---|
| `s1_bedroom_hook` | `0 - 180` | `0.0 - 6.0s` | 3D Kamar Malam | Wide establishing -> slow dolly-in & slight tilt ke arah kepala Arka | Tubuh terlelap tenang vs paradoks otak aktif |
| `s2_sleep_cycle_brain` | `180 - 480` | `6.0 - 16.0s` | Dive Kranial -> 3D Otak Utuh | Push-in menembus siluet kepala -> orbit lateral kiri-belakang otak | Siklus Non-REM & REM; *posterior sensory hot zone* aktif di keduanya |
| `s3_rem_atonia` | `480 - 810` | `16.0 - 27.0s` | 3D Otak + Batang Otak + Inset Mata/Tubuh | Pull-back medium ke batang otak & korda spinalis + rack focus ke jalur sinyal | Fase REM: mimpi paling hidup, gerak mata cepat, *REM muscle atonia* |
| `s4_neural_network` | `810 - 1050` | `27.0 - 35.0s` | Macro 3D Neuron -> Cutaway Otak | Macro tracking sepanjang akson sinapsis -> orbit serong depan-samping otak | Visual, amigdala, hipokampus aktif kuat vs korteks prefrontal melambat |
| `s5_dreamscape` | `1050 - 1260` | `35.0 - 42.0s` | 3D Dunia Mimpi Surealis | Z-portal menembus celah sinapsis -> crane & tracking mengikuti pesawat kertas di atas awan | Fragmen pengalaman harian dirangkai jadi dunia mimpi nyata namun aneh |
| `s6_science_summary` | `1260 - 1440` | `42.0 - 48.0s` | Studio Malam + Saku 2D + Hologram Otak | Pull-back halus ke medium shot Saku (`explain` -> `curious`) + kartu ringkasan | Hipotesis pengolahan memori & emosi vs fungsi pasti yang masih diteliti |
| `s7_closing` | `1440 - 1530` | `48.0 - 51.0s` | Studio Malam + Saku 2D (`wave`) | Gentle creeping push-in pada Saku & badge resmi SakuSains | Rasa takjub pada otak manusia & identitas penutup SakuSains |

---

## Rincian Visual, Kamera, Subtitle, dan Audio per Adegan

### Shot 1: `s1_bedroom_hook` (`f0 - f180` | `0.0s - 6.0s`)
- **Visual 3D:** Kamar tidur remang pukul `02:14`. Cahaya bulan biru-perak masuk lewat kisi jendela, membentuk garis cahaya lembut di atas kasur dan lantai kayu. **Arka** berbaring miring-telentang di atas bantal dengan lekuk beban nyata; dada dan selimut bergerak naik-turun perlahan (`sin` periodik ~4 detik). Partikel debu halus mengambang di berkas cahaya bulan. Di frame `f95-f180`, pendaran hangat halus mulai tampak samar dari balik siluet kepala sebagai *foreshadowing* aktivitas otak.
- **Kamera:** Mulai di `pos [2.2, 2.05, 5.6]` menatap ranjang `[0.0, 0.45, 0.0]` (`fov 40`), lalu *dolly-in* mulus (`smootherStep`) menuju close-up bahu dan kepala `pos [0.65, 1.15, 2.55]` menatap kepala `[-0.35, 0.72, 0.0]` (`fov 36`, `roll 0.015`).
- **Subtitle:**
  - `f6 - f90`: `"Saat tubuhmu terlelap malam ini..."` (highlight: `terlelap`)
  - `f92 - f176`: `"otakmu justru sibuk menyalakan dunia lain di dalam kepalamu."` (highlight: `sibuk menyalakan`)
- **SFX:** Ambien malam tenang + derik halus kasur/napas lembut + *low warm sub-swell* dimulai di `f156` menyambut transisi masuk kepala.

### Shot 2: `s2_sleep_cycle_brain` (`f180 - f480` | `6.0s - 16.0s`)
- **Visual 3D & 2D:** Cross-dissolve berlapis saat kamera menembus siluet kranial menuju **Model 3D Otak Berlekuk (*Gyri & Sulci*)** lengkap dengan dua hemisfer, serebelum, dan batang otak yang melayang di ruang kranial indigo gelap.
  - `f180 - f310`: Gelombang cincin ritmis beralih dari `FASE NON-REM` (gelombang lambat tenang) ke `FASE REM` (frekuensi aktif).
  - `f310 - f480`: Kamera berputar ke sisi belakang-samping untuk menyorot **Jaringan Sensorik Belakang (*Posterior Hot Zone*: oksipital-parietal-temporal)** yang berpendar emas-amber lembut, membuktikan mimpi dapat muncul baik saat Non-REM maupun REM.
- **HUD 2D:** Grafik mini gelombang EEG `Non-REM` vs `REM` di bagian atas layar (`top: 110px`), diikuti label penunjuk `JARINGAN SENSORIK BELAKANG` (`Aktif saat mimpi Non-REM & REM`).
- **Kamera:** Masuk searah Z ke `pos [0.0, 0.35, 5.2]` -> orbit halus ke lateral-posterior `pos [2.85, 0.55, 3.65]` menatap `[0.0, 0.15, -0.15]` (`fov 36`, `roll -0.018`).
- **Subtitle:**
  - `f184 - f296`: `"Saat tidur, otak berputar melewati fase non-REM dan REM."` (highlight: `non-REM dan REM`)
  - `f300 - f388`: `"Mimpi sebenarnya bisa muncul di kedua fase ini,"` (highlight: `kedua fase ini`)
  - `f390 - f476`: `"ketika jaringan sensorik di belakang otak tetap menyala."` (highlight: `jaringan sensorik`)

### Shot 3: `s3_rem_atonia` (`f480 - f810` | `16.0 - 27.0s`)
- **Visual 3D & 2D:**
  - Otak 3D menyala lebih intens memasuki puncak **Fase REM**. Batang otak (*pons* & *medulla*) dan korda spinalis atas tampak jelas di bawah serebelum, memancarkan pulsa inhibisi berwarna **teal tenang (`#4ECDC4`)** turun ke jalur saraf tulang belakang.
  - Dua panel anatomi 2D terintegrasi muncul bertahap (*stagger 6 frame*) di sisi atas-kiri dan atas-kanan tanpa menutupi otak:
    1. **Inset Mata REM (`f545 - f805`):** Kelopak mata tertutup dengan bola mata di baliknya bergerak konjugat kiri-kanan (*saccadic bursts*) lengkap dengan label `GERAK MATA CEPat (REM)`.
    2. **Inset Penguncian Otot (`f635 - f805`):** Siluet tubuh berbaring dengan ikon kunci motorik teal dari batang otak ke lengan/kaki (`ATONIA OTOT: TUBUH DIKUNCI AMAN`) sehingga bayangan imajinasi "berlari" tertahan aman.
- **Kamera:** Orbit turun sedikit ke `pos [2.15, -0.25, 4.85]` menatap batang otak & pusat otak `[0.0, -0.25, 0.0]` (`fov 38`, `roll 0.012`).
- **Subtitle:**
  - `f484 - f578`: `"Namun, mimpi paling hidup lahir di fase REM!"` (highlight: `paling hidup`)
  - `f582 - f676`: `"Mata bergerak cepat di balik kelopak,"` (highlight: `bergerak cepat`)
  - `f680 - f806`: `"sementara batang otak mengunci otot tubuh agar kamu tidak ikut berlari di kasur."` (highlight: `mengunci otot tubuh`)

### Shot 4: `s4_neural_network` (`f810 - f1050` | `27.0 - 35.0s`)
- **Visual 3D & 2D:**
  - `f810 - f925`: Kamera menyelam ke skala mikroskopik memperlihatkan **Jaringan Neuron Piramidal 3D** (soma bervolume, dendrit apikal & basal bercabang, akson bermielin, dan celah sinapsis tempat paket sinyal cahaya emas melompat antarsel).
  - `f925 - f1050`: Selubung korteks otak menjadi semi-transparan sehingga struktur dalam terlihat jelas: **Korteks Visual** (belakang), **Amigdala** (emosi), dan **Hipokampus** (memori) menyala koral-emas hangat, sedangkan **Korteks Prefrontal** di dahi depan tampak meredup teal-biru gelap (`LOGIKA MELAMBAT`).
- **Kamera:** Macro tracking dari `pos [-1.1, 0.25, 2.65]` melewati neuron -> pull-out & orbit ke tiga-perempat depan `pos [-2.75, 0.48, 4.35]` menatap `[0.0, 0.12, 0.1]` (`fov 37`).
- **Subtitle:**
  - `f814 - f932`: `"Uniknya, pusat penglihatan, emosi, dan ingatan menyala kuat..."` (highlight: `menyala kuat`)
  - `f936 - f1046`: `"sedangkan bagian depan otak pengatur logika justru melambat."` (highlight: `pengatur logika`)

### Shot 5: `s5_dreamscape` (`f1050 - f1260` | `35.0 - 42.0s`)
- **Visual 3D:** Kamera *push-in* menembus satu sinapsis bercahaya (`f1050 - f1068`) yang langsung berubah menjadi langit malam berbintang hangat di **Dunia Mimpi 3D**. Pulau-pulau awan lembut bervolume mengambang di bawah cahaya bulan emas-indigo. Potongan memori harian melayang dengan fisika inersia lembut: buku catatan terbuka yang halamannya berayun, jam saku yang jarumnya berputar perlahan, lengkung tangga arsitektural di kejauhan, dan sebuah **pesawat kertas bercahaya hangat** yang meluncur anggun melintasi lengkung cahaya di tengah layar.
- **HUD 2D:** Badge halus di sudut atas `SIMULASI INTERNAL OTAK: FRAGMEN MEMORI + EMOSI`.
- **Kamera:** Tracking sinematik mengikuti luncuran pesawat kertas dari `pos [-1.8, 0.75, 5.6]` menuju `pos [1.4, 1.15, 3.8]` menatap `[0.15, 0.45, -0.4]` (`fov 41`, `roll 0.026`).
- **Subtitle:**
  - `f1054 - f1162`: `"Itulah sebabnya potongan pengalaman harian bisa menyatu jadi mimpi yang terasa nyata,"` (highlight: `terasa nyata`)
  - `f1166 - f1256`: `"walau ceritanya melompat aneh."` (highlight: `melompat aneh`)

### Shot 6 & 7: `s6_science_summary` & `s7_closing` (`f1260 - f1530` | `42.0 - 51.0s`)
- **Visual 2D + 3D Hybrid:** Latar ruang observasi malam hangat dengan siluet otak 3D berputar tenang di sisi kiri-atas sebagai objek pameran sains. Karakter resmi **Saku** (`Saku.md`: jas lab putih `#F4F4F2`, kaus navy `#263B59`, celana `#41434A`, sneakers `#F5F5F5`, kacamata hitam `#252525`) berdiri proporsional di sisi kanan-tengah dengan kaki menapak lantai studio (di atas rel subtitle utama secara jelas untuk wajah/tubuh utama, sedangkan lantai studio memanjang penuh hingga dasar layar).
  - `f1260 - f1440` (`s6_science_summary`): Saku berpose `explain` (`smile` -> `curious`), ditemani kartu ringkasan ilmiah bersih: `1. Mengolah Memori & Emosi (Hipotesis)` dan `2. Fungsi Pasti Masih Diteliti`.
  - `f1440 - f1530` (`s7_closing`): Saku beralih ke pose `wave` (`excited`), dengan plakat atas **SakuSains - Kenali Dunia, Pahami Sains!**.
- **Subtitle:**
  - `f1264 - f1360`: `"Ilmuwan menduga proses ini membantu mengolah memori dan emosi,"` (highlight: `memori dan emosi`)
  - `f1364 - f1438`: `"meski fungsi pastinya masih terus diteliti."` (highlight: `masih terus diteliti`)
  - `f1442 - f1484`: `"Keren banget ya otak kita?"` (highlight: `otak kita?`)
  - `f1486 - f1528`: `"SakuSains. Kenali Dunia, Pahami Sains!"` (highlight: `SakuSains.`)
