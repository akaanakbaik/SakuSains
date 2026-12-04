---
title: "Voice Direction & Panduan ElevenLabs V4 — Video 006"
date: 2026-12-04
tags:
  - sakusains
  - video-006
  - audio
  - elevenlabs-v4
aliases:
  - Voice Direction Video 006
status: ready-for-manual-generation
---

# Voice Direction: SakuSains Video 006 (Kenapa Kita Bisa Merinding?)

> [!important] Workflow Manual ElevenLabs V4 (Tanpa API)
> Salin isi bersih file `videos/video-006/voice.txt` langsung ke **ElevenLabs Web UI (Model: Eleven v4)**, dengarkan hasil unduhan untuk memastikan pelafalan dan tidak ada tag `[...]` yang terbaca, lalu unggah ke `videos/video-006/public/audio/narration.mp3`.

---

## 1. Profil Suara & Pengaturan ElevenLabs V4

- **Karakter Suara:** Narator laki-laki Indonesia muda yang konsisten dengan Video 001–005 (misalnya *Afri - Young Social Media Creator* atau suara narator dokumenter sains Indonesia yang hangat, akrab, dan jernih).
- **Nuansa Utama:** Hangat, penasaran, cerdas tanpa menggurui, seperti pemandu dokumenter sains mini (*miniature science documentary*). Hindari nada iklan yang berlebihan atau nada membaca buku teks yang datar.
- **Model Wajib:** **Eleven v4** (mendukung *inline audio tags* secara native). Jangan gunakan `Multilingual v2` atau `Flash v2.5` karena teks di dalam `[...]` dapat ikut terbaca.
- **Pengaturan Disarankan:**
  - **Stability:** `46% - 52%` (cukup ekspresif untuk tag V4 tanpa suara menjadi tidak stabil).
  - **Similarity:** `78% - 85%`.
  - **Style Exaggeration:** `0% - 10%`.
  - **Speaker Boost:** Aktif.

---

## 2. Arahan Pembawaan & Emosi per Bagian

1. **Hook Pengalaman Nyata (`[curious]` — ~0–12 detik):**
   - *"Pernah nggak, saat udara dingin menyentuh kulitmu, tiba-tiba muncul bintil-bintil kecil? Lalu saat mendengar musik yang menyentuh, kamu juga merasa merinding. Tapi, apakah keduanya selalu sama?"*
   - **Intonasi:** Penasaran dan akrab, sedikit naik di akhir dua kalimat tanya. Beri jeda napas halus setelah *"bintil-bintil kecil?"* dan *"merinding."*
2. **Klarifikasi Ilmiah Emosi (netral-hangat — ~12–17 detik):**
   - *"Ternyata tidak selalu. Sensasi merinding karena emosi belum tentu membuat kulit benar-benar berbintil."*
   - **Penekanan kata:** Tekankan ringan kata **"tidak selalu"** dan **"belum tentu"**.
3. **Transisi Masuk ke Bawah Kulit (`[thoughtful]` — ~17–22 detik):**
   - *"Nah, saat kulitmu benar-benar merinding, ada mekanisme tersembunyi di bawahnya."*
   - **Intonasi:** Sedikit lebih tenang dan penuh rasa ingin tahu, mengajak penonton menelusuri lapisan kulit.
4. **Mekanisme Anatomi & Arrector Pili (jernih & terstruktur — ~22–38 detik):**
   - *"Di dalam kulit, setiap folikel rambut terhubung dengan otot polos kecil bernama arrector pili. Ketika sistem saraf simpatik mengaktifkan respons ini, otot arrector pili berkontraksi. Tarikannya mengangkat rambut berdiri dan membentuk tonjolan kecil di permukaan kulit."*
   - **Kecepatan:** Sedikit melambat (~10%) saat menyebut istilah **"otot polos kecil bernama arrector pili"** dan **"sistem saraf simpatik"** agar penonton awam mudah menangkap istilah baru.
5. **Penjelasan Evolusi Mamalia vs Manusia (informatif & kontras — ~38–47 detik):**
   - *"Pada mamalia berbulu, rambut yang berdiri membantu menahan lapisan udara hangat, sekaligus membuat tubuh tampak lebih besar. Pada manusia, efek penghangatnya sangat kecil."*
   - **Penekanan kata:** Kontras ringan antara **"mamalia berbulu"** dengan **"Pada manusia"** dan **"sangat kecil"**.
6. **Penutup Berkesan (`[warmly]` — ~47–53 detik):**
   - *"Meski begitu, refleks kecil ini tetap bekerja otomatis di kulitmu, tanpa pernah kamu sadari."*
   - **Intonasi:** Hangat, penuh rasa takjub lembut, mereda rapi di akhir kalimat.

---

## 3. Catatan Pelafalan Istilah Anatomi

- **folikel rambut:** *fo-li-kel ram-but* (pelafalan baku Indonesia, jelas di suku kata *li-kel*).
- **arrector pili:** *a-rek-tor pi-li* (jelas, tidak terlalu cepat; penekanan halus di *rek* dan *pi*).
- **sistem saraf simpatik:** *sis-tem sa-raf sim-pa-tik*.
- **berkontraksi:** *ber-kon-trak-si*.

---

## 4. Verifikasi Kebersihan & Durasi `voice.txt`

- **Jumlah kata terucap:** `122 kata` (estimasi durasi bicara alami Bahasa Indonesia pada `2.30–2.42 kata/detik` = **`50.4 – 53.0 detik`**, aman di dalam target `50–55 detik`).
- **Audio tags ElevenLabs V4:** 3 tag selektif (`[curious]`, `[thoughtful]`, `[warmly]`).
- **Kebersihan teks:** Nol timestamp, nol judul scene, nol catatan produksi, nol SSML `<break>`, nol SFX cues, dan nol em dash (`—`) sesuai `antislop` R-02.
- **Catatan Pengujian:** Setelah MP3 diunduh, dengarkan penuh dari awal sampai akhir untuk memastikan (1) tidak ada tag `[...]` yang terbaca, (2) pelafalan *"arrector pili"* jernih, dan (3) durasi total sesuai rentang 50–55 detik (jika sedikit panjang misal 55–57s, gunakan `atempo` halus `1.03–1.07` saat mastering).
