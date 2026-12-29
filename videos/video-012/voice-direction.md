---
title: "Voice Direction ElevenLabs V4: Video 012"
date: 2026-12-28
tags:
  - sakusains
  - video-012
  - voice-direction
  - elevenlabs-v4
status: final-tts-integrated
---

# Arahan Narasi ElevenLabs V4: Video 012

> **Workflow:** Manual melalui ElevenLabs Web Interface (`EFFECTSOUND.md` v2.0.0). **Tidak ada** pemanggilan API otomatis.
> **File Naskah Final:** [voice.txt](voice.txt) (**124 kata lisan** di luar Audio Tags, 6 tag inline V4, **0 em-dash**, **0 SSML `<break>`**, **0 instruksi SFX**).
> **Kalibrasi Durasi (Empiris V008–V011, `Afri` ~2.34 kata/detik):** `124 kata` + jeda alami & ellipsis menghasilkan estimasi bicara **`~52.5–55.5 detik`**, menyisakan **`~4.5–7.5 detik`** ruang napas untuk foley panci, jeda ketegangan pra-retak, ledakan POP + lompatan, serta resolve outro tepat di **`60,000 detik` (`2.700 frame @ 45 FPS`)**.

---

## 1. Karakter Suara & Pengaturan Rekomendasi (ElevenLabs V4)

- **Model:** **`Eleven v4` (`eleven_v4`)** (jangan gunakan v2/v3).
- **Suara Narator:** Konsisten dengan Video 008–011 (`Afri - Young Social Media Creator` atau suara Bahasa Indonesia ramah & ekspresif yang sama).
- **Pengaturan V4:**
  - `Stability`: **`0.48–0.52`** (cukup ekspresif mengikuti Audio Tags namun tetap stabil).
  - `Similarity Boost`: **`0.75`** (menjaga warna suara khas SakuSains).
  - *Catatan resmi ElevenLabs V4:* `style`, `speed`, dan SSML `<break>` **tidak didukung** di Eleven v4; seluruh tempo dan jeda dikendalikan oleh tanda baca, ellipsis (`...`), struktur paragraf, dan Audio Tags.
- **Kepribadian Vokal:** Hangat, penasaran, conversational seperti teman yang mengajak penonton mengintip rahasia dapur, **bukan** gaya iklan, berita kaku, atau terlalu teatrikal.

---

## 2. Ringkasan 6 Audio Tags yang Digunakan

| No | Tag di `voice.txt` | Kategori | Posisi & Alasan Penggunaan |
|---:|---|---|---|
| 1 | `[curious, leaning into the mystery]` | Natural-language emotion/delivery | Hook pembuka: memancing rasa penasaran sejak kata pertama tanpa berteriak |
| 2 | `[thoughtful]` | Emotion | Masuk ke struktur internal kernel: tenang, fokus, informatif |
| 3 | `[slow and suspenseful]` | Pacing + mood | Membangun ketegangan bertahap saat suhu mendekati ~180°C dan tekanan naik |
| 4 | `[excited, amazed]` | Emotion | Klimaks retakan kulit, ekspansi busa pati, dan lompatan popcorn |
| 5 | `[warm, conversational]` | Delivery | Menjelaskan fakta unik asal bunyi "pop" dan biji gagal meletup dengan santai |
| 6 | `[cheerfully]` | Emotion (signature) | Tagline wajib penutup SakuSains yang akrab, tegas, dan mudah diingat |

---

## 3. Arahan Performa, Energi, & Ruang SFX per Paragraf

| Paragraf | Energi | Pacing | Penekanan & Catatan Pengarahan | Ruang SFX Terencana (Gerbang 2) |
|---|---|---|---|---|
| **1 (Hook)** | Sedang-naik | Conversational | Kontras lembut pada *"diam"* vs *"meledak"*; nada naik natural di *"Kok bisa?"* | `0.35s` lead-in kernel jatuh ke panci + jeda `0.4s` sesudah *"Kok bisa?"* |
| **2 (Anatomi)** | Tenang | Sedang | Jelas dan teratur saat menyebut *perikarp*, *pati padat*, dan *sedikit air* | Jeda napas transisi cutaway `0.35s` |
| **3 (Tekanan)** | Menegang bertahap | Agak melambat | Suspense terkontrol pada *"panci presto mini"* dan *"gel panas"* | Jeda ketegangan `0.5s` sebelum paragraf klimaks |
| **4 (Popping)** | Tinggi terkontrol | Lebih hidup | Biarkan ellipsis *"kuatnya..."* memberi jeda tipis sebelum *"kulit pun retak!"*; antusias tapi tetap jernih | Ruang `0.5–0.8s` untuk retak + POP resonansi + ekspansi lompatan |
| **5 (Suara & Dud)** | Hangat | Sedang | Tekankan *"bukan sekadar kulit pecah"* secara jelas tanpa menggurui | Replay mini pop lembut & foley mangkuk |
| **6 (Ringkasan)** | Confident | Stabil | Artikulasi tegas satu-satu: *"air, panas, tekanan, dan ekspansi pati"* | Jeda `0.4–0.5s` sebelum tagline |
| **7 (Tagline)** | Ceria & akrab | Sedang-tegas | Beri jeda bersih sebelum mengucapkan **"SakuSains. Kenali Dunia, Pahami Sains!"** | Ekor musik resolve `~1.2–1.8s` hingga tepat `60,000s` |

---

## 4. Panduan Pengucapan (Pronunciation Check)

| Kata di `voice.txt` | Pelafalan Bahasa Indonesia Natural | Catatan QA Pasca-TTS |
|---|---|---|
| **perikarp** | *pe-ri-karp* | Pastikan konsonan `k-a-r-p` terdengar jelas, tidak terpotong |
| **seratus delapan puluh derajat Celsius** | *se-ra-tus de-la-pan pu-luh de-ra-jat sel-si-us* | Ditulis ejaan penuh agar tidak terbaca gaya Inggris |
| **presto** | *pres-to* | Ejaan Indonesia natural |
| **gel** | *jel* atau *gel* (Indonesia umum *jel* / *gel*) | Pastikan tidak terdengar asing/janggal |
| **popcorn** | *pop-korn* | Umum dipahami audiens Indonesia |
| **ekspansi** | *eks-pan-si* | Jelas tanpa tergesa |
| **SakuSains** | *sa-ku-sains* | Konsisten dengan Video 001–011 |

---

## 5. Petunjuk Singkat Membuat & Mengirim TTS

1. Buka [voice.txt](voice.txt), lalu salin **seluruh isinya** apa adanya ke **ElevenLabs Web UI**.
2. Pilih model **`Eleven v4`** dan suara **`Afri`** (sama seperti Video 008–011).
3. Atur `Stability ~50%`, `Similarity ~75%`, lalu klik *Generate*.
4. Dengarkan sebentar: pastikan tidak ada tag `[...]` yang ikut terbaca, *perikarp*/*Celsius*/*SakuSains* jelas, dan tidak terlalu cepat/lambat.
5. Unduh **MP3 asli tanpa diedit**, lalu unggah/simpan ke:
   `videos/video-012/assets/audio/source/narration-original.mp3`
   *(atau unggah langsung di folder `videos/video-012/` lalu beri tahu bahwa TTS sudah selesai).*
