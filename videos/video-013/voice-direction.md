---
title: "Voice Direction ElevenLabs V4: Video 013"
date: 2026-12-29
tags:
  - sakusains
  - video-013
  - voice-direction
  - elevenlabs-v4
status: phase-1-awaiting-tts
---

# Arahan Narasi ElevenLabs V4: Video 013

> **Status Tahap Ini:** Tahap 1 selesai (naskah dan arahan siap digunakan). Audio TTS belum dibuat dan belum diuji; menunggu file MP3 manual dari pemilik proyek.
> **File Naskah Final:** [voice.txt](voice.txt) (**124 kata lisan** di luar Audio Tags, 9 tag ekspresi/delivery + 2 `[pause]`, **0 em-dash**, **0 SSML `<break>`**, **0 instruksi SFX**).
> **Judul Kerja:** *The Invisible Force* (Kenapa Magnet Bisa Menarik Besi Tanpa Menyentuhnya?)

---

## 1. Identitas Karakter Suara

Arah utama: **Warm, inviting, expressive Indonesian science storyteller.**

Bayangkan seorang narator muda yang memahami sains dan sedang bercerita secara akrab kepada teman-temannya. Ia tidak sedang menguji penonton, membacakan buku pelajaran, atau berteriak seperti announcer iklan.

Prinsip penyampaian:
- Percakapan yang natural dengan senyum tipis yang terasa di suara.
- Artikulasi bersih, hangat, dan mudah ditangkap di speaker ponsel.
- Intonasi dan tempo bergerak mengikuti cerita: melambat di konsep baru (*domain magnetik*), sedikit hidup di momen penemuan (*termagnetisasi*), lalu tenang dan memuaskan di penutup.
- Kontras energi sengaja dijaga agar suara tetap nyaman didengar sepanjang 60 detik.
- Hindari volume tinggi terus-menerus, gaya trailer film, atau reaksi berlebihan yang terdengar dibuat-buat.

---

## 2. Pengaturan ElevenLabs V4 (Manual Web UI)

`ELEVENLABS_API_KEY` tidak terpasang di VPS; seluruh proses TTS dilakukan secara manual melalui antarmuka web ElevenLabs.

| Parameter | Rekomendasi | Catatan Penting V4 |
|---|---|---|
| **Model** | `Eleven v4` (`eleven_v4`) | Wajib V4 agar seluruh Audio Tags bahasa alami ditafsirkan dengan tepat |
| **Voice** | `Afri - Young Social Media Creator` | Konsisten dengan identitas suara SakuSains Video 008 sampai 012 |
| **Stability** | `0.48` sampai `0.52` (uji titik awal `0.50`) | Cukup rendah agar tag ekspresi terbaca hidup, namun tetap stabil sepanjang 60 detik |
| **Similarity Boost** | `0.75` | Menjaga warna vokal khas dan konsisten antar episode |
| **Style / Speed** | Tidak tersedia / tidak didukung di V4 | Seluruh tempo dan dinamika diarahkan lewat tanda baca, struktur kalimat, dan Audio Tags |
| **SSML `<break>`** | **Dilarang / tidak digunakan** | Eleven v4 tidak memakai legacy SSML `<break>`; gunakan `[pause]` dan tanda baca |
| **Format Unduhan** | MP3 kualitas tertinggi yang tersedia (mis. 44.1 kHz 128/192 kbps) | Simpan utuh tanpa diedit terlebih dahulu |

> **Catatan Kejujuran:** Perilaku tag bahasa alami di ElevenLabs V4 bergantung pada karakter dasar suara (*voice*). Rekomendasi tag di bawah ini dirancang berdasarkan dokumentasi resmi ElevenLabs V4 dan konsistensi suara `Afri`, tetapi tetap perlu didengarkan dan diverifikasi setelah Anda melakukan generasi pertama.

---

## 3. Perjalanan Emosi & Strategi Audio Tags (9 Beat)

Perhatikan bagaimana energi naik secara bertahap dan tetap memberi ruang tenang agar tidak terasa datar atau melelahkan:

| Beat | Tag di `voice.txt` | Karakter & Energi | Pacing | Penekanan Kata & Jeda SFX |
|---:|---|---|---|---|
| **1 (Hook)** | `[softly, intrigued]` + `[pause]` | Lembut, sedikit misterius, mengajak memperhatikan (energi rendah-sedang) | Sedikit pelan, menggantung | Tekankan lembut *"belum menyentuh"* dan *"sudah bergeser"*; elipsis `...` dan `[pause]` memberi ruang bunyi paku bergeser di atas meja |
| **2 (Pertanyaan)** | `[warm, curious]` | Hangat, penasaran, mengundang ikut berpikir (energi sedang) | Conversational | Nada tanya natural pada *"Kok bisa?"* dan *"tanpa sentuhan ini?"* |
| **3 (Medan magnet)** | `[calm, thoughtful]` | Tenang, jelas, penuh rasa penemuan (energi sedang-rendah) | Stabil, bersih | Beri bobot jernih pada *"medan magnet yang tak terlihat"* |
| **4 (Domain magnetik)** | `[slowly, clear]` | Sabar, jernih, mudah diikuti (energi tenang) | **Sedikit melambat** | Jelas saat memperkenalkan istilah baru *"domain magnetik"*; kontras halus pada *"arahnya acak"* dan *"saling meniadakan"* |
| **5 (Perubahan domain)** | `[intrigued]` | Terpikat, meningkat bertahap (energi sedang-naik) | Mulai mengalir | Ritme sedikit lebih hidup pada *"membesar"* dan *"bergeser sejajar"* |
| **6 (Gaya tarik)** | `[amazed, warm]` + `[pause]` | Kagum yang tulus namun tidak berlebihan (puncak hangat) | Sedikit bertenaga lalu bersih | Tegas hangat pada *"termagnetisasi!"* dan *"kutub berlawanan"*; `[pause]` memberi ruang untuk bunyi paku meluncur dan menempel |
| **7 (Perbandingan)** | `[playful, conversational]` | Santai, ringan, sedikit jenaka (energi sedang-turun) | Conversational ringan | Nada bersahabat saat membandingkan *"Tembaga dan aluminium"* agar informasi terasa ringan |
| **8 (Payoff)** | `[peaceful, warm]` | Tenang, menyimpulkan dengan lega (energi rendah-hangat) | Tenang, lega | Kata *"diam-diam di dalam besi"* diucapkan lembut sebelum transisi identitas brand |
| **9 (Tagline)** | `[cheerfully]` | Ceria, akrab, khas SakuSains (energi hangat-tegas) | Tegas, bersih | Wajib sesuai `ALUR.md`: *"SakuSains. Kenali Dunia, Pahami Sains!"* |

---

## 4. Strategi Tanda Baca & Pacing

| Tanda Baca | Jumlah di `voice.txt` | Fungsi Pengarahan |
|---|---:|---|
| Koma (`,`) | 13 lisan (+7 di tag) | Menjaga ritme napas percakapan Indonesia yang natural |
| Titik (`.`) | 12 (di luar `...`) | Menutup gagasan secara bersih agar narator tidak kehabisan napas |
| Tanda tanya (`?`) | 2 | Memunculkan rasa ingin tahu alami pada hook pertanyaan (*"Kok bisa?"*) |
| Tanda seru (`!`) | 2 | Dibatasi ketat: hanya untuk momen penemuan (*"termagnetisasi!"*) dan tagline penutup |
| Elipsis (`...`) | 1 | Satu titik penasaran di akhir hook sebelum `[pause]` |
| Tag `[pause]` | 2 | Jeda disengaja untuk memberi ruang pada SFX foley (paku bergeser di Beat 1 dan paku menempel di Beat 6) |
| Em-dash (`—`) | **0** | Sengaja ditiadakan untuk mematuhi aturan global `antislop` R-02 dan `ALUR.md` (konflik dengan contoh opsi di prompt didokumentasikan di `blueprint.md`); perpindahan pemikiran dicapai via koma, titik, elipsis, dan `[pause]` |

**Evaluasi Reaksi Manusia (`[laughs]`, `[sighs]`, `[gasps]`):** Tidak dimasukkan dalam naskah ini karena tidak dibutuhkan secara emosional oleh cerita magnet dan berisiko terdengar dibuat-buat untuk topik fisika yang tenang.

---

## 5. Panduan Pengucapan (Pronunciation Check)

Periksa istilah berikut saat mendengarkan hasil generasi pertama di ElevenLabs:

| Kata / Istilah | Pelafalan Bahasa Indonesia yang Diharapkan | Catatan Pemeriksaan |
|---|---|---|
| **paku besi** | *pa-ku be-si* | Bersih, tidak terdengar terburu-buru |
| **medan magnet** | *me-dan mag-net* | Huruf `g` terdengar natural, tidak hilang |
| **domain magnetik** | *do-main mag-ne-tik* atau *do-men mag-ne-tik* | Konsisten dan mudah dikenali audiens Indonesia |
| **termagnetisasi** | *ter-mag-ne-ti-sa-si* | Perhatikan tidak ada suku kata yang tersandung; ini kata terpanjang di naskah |
| **aluminium** | *a-lu-mi-ni-um* | Ejaan Indonesia standar (bukan *aluminum* gaya Inggris AS) |
| **SakuSains** | *sa-ku-sains* | Konsisten dengan episode Video 001 sampai 012 |

Jika `Afri` mengucapkan salah satu tag `[...]` secara literal (misal terdengar kata "pause" atau "softly"), lakukan *regenerate* sekali atau sederhanakan tag tersebut menjadi bentuk paling pendek (mis. `[softly]`, `[slowly]`).

---

## 6. Kalibrasi Durasi Empiris (Data V008 sampai V012)

Pengukuran aktual audio ElevenLabs V4 suara `Afri` pada episode sebelumnya:

| Episode | Kata Lisan (excl. tags) | Tag V4 | Durasi MP3 Aktual | Kecepatan Alami | Durasi Final MP4 |
|---|---:|---|---:|---:|---:|
| Video 008 | 121 | 3 | `49.476s` | `2.45 kata/detik` | `51.000s` (30 FPS) |
| Video 009 | 118 | 3 | `51.409s` | `2.30 kata/detik` | `52.500s` (30 FPS) |
| Video 010 | 112 | 3 | `48.849s` | `2.29 kata/detik` | `52.053s` (45 FPS) |
| Video 011 | 118 | 3 | `50.442s` | `2.34 kata/detik` | `52.000s` (45 FPS) |
| Video 012 | 124 | 6 | `51.331s` | `2.42 kata/detik` | `60.000s` (45 FPS) |
| **Video 013 (Estimasi)** | **124** | **9 + 2 `[pause]`** | **`~52.5–55.5s` (est.)** | **`~2.24–2.36 kata/detik`** | **Tepat `60.000s` (`2.700f @ 45 FPS`)** |

*Catatan:* Penambahan `[slowly, clear]` pada paragraf 4 dan dua tag `[pause]` memberi sedikit lebih banyak ruang napas dibandingkan Video 012 (`51.33s`). Sisa waktu **`~4.5–7.5 detik`** di dalam durasi `60.000s` dialokasikan untuk lead-in geseran paku (`0.4s`), ruang jeda foley hook (`~1.2s`), jeda snap magnet (`~1.3s`), transisi tenang, serta ekor musik penutup (`~1.8–2.2s`). Tidak akan dilakukan *time-stretch* ekstrem pada Tahap 2.

---

## 7. Petunjuk Singkat Menghasilkan Audio MP3 di ElevenLabs V4

1. Buka [voice.txt](voice.txt) dan salin **seluruh isinya** apa adanya ke **ElevenLabs Web Interface** (Text to Speech).
2. Pilih model **`Eleven v4`** dan suara **`Afri - Young Social Media Creator`** (atau suara narator Indonesia hangat pilihan Anda).
3. Atur **`Stability`** sekitar **`50%`**, **`Similarity`** sekitar **`75%`**, lalu tekan *Generate*.
4. Dengarkan hasil utuhnya sekali: pastikan tidak ada tag `[...]` yang ikut terbaca, pengucapan *termagnetisasi*, *domain magnetik*, *aluminium*, dan *SakuSains* jelas, serta ritmenya terasa hangat dan nyaman.
5. Unduh file MP3 asli tanpa diedit, unggah/simpan ke:
   `videos/video-013/assets/audio/source/narration-original.mp3`
   *(atau langsung ke folder `videos/video-013/`)*, lalu balas **`sudah`**.
