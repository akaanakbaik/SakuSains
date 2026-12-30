# Voice Direction (ElevenLabs V4 Manual Web UI): Video 014

## 1. Spesifikasi Target Suara
- **Model:** ElevenLabs V4 (Web UI manual; hemat kredit, tanpa API berbayar otomatis)
- **Karakter Narator:** Hangat, bersahabat, penasaran, natural, artikulasi jelas, cocok untuk pelajar SD sampai dewasa.
- **Laju Bicara:** Sekitar ~2,2–2,35 kata/detik alami agar **131 kata** (tanpa tag) mendarat nyaman di sekitar **52–55 detik** bicara, menyisakan napas sinematik untuk total master **60,000 detik (2.700 frame @ 45 FPS)**.
- **Pengaturan Awal Disarankan:** `Stability ~45–55%`, `Similarity ~75%`, `Style Exaggeration` rendah–sedang (jangan berlebihan).
- **Output Lokasi File Pemilik Proyek:**
  `/root/sakusains/SakuSains/videos/video-014/assets/audio/source/narration-original.mp3`

## 2. Perjalanan Emosi per Paragraf

| Segmen | Tag Audio V4 | Nuansa Penyampaian | Perkiraan Waktu |
|---|---|---|---|
| 1. Hook | `[softly, intrigued]` | Pelan, mengajak mengamati cicak di dinding, jeda elipsis sebelum `tanpa jatuh` | `00:00–00:06` |
| 2. Kontras / Mitos | `[warm, curious]` | Hangat penuh rasa ingin tahu; penekanan halus pada `tidak` dan `bukan pula` | `00:06–00:11` |
| 3. Lamellae & Setae | `[calm, clear]` | Terstruktur, jernih, tempo terjaga saat mengenalkan istilah baru | `00:11–00:19` |
| 4. Spatulae | `[amazed, soft]` | Rasa kagum yang lembut dan terukur (tidak heboh seperti iklan) | `00:19–00:28` |
| 5. Van der Waals | `[thoughtful, clear]` | Fokus dan tenang agar analogi satu kontak vs jutaan kontak mudah dicerna; `[pause]` singkat setelahnya | `00:28–00:42` |
| 6. Stick & Release | `[warm, clear]` | Lugas dan menyenangkan saat menjelaskan sudut 30° & lepas tanpa bekas | `00:42–00:51` |
| 7. Penutup Reflektif | `[peaceful, warm]` | Hangat, menyisakan kesan kagum pada sains di sekitar kita | `00:51–00:56` |
| 8. Signature Wajib | `[cheerfully]` | Cerah, ramah, ikonik SakuSains | `00:56–00:59` |

## 3. Larangan
- Jangan menghapus kalimat terakhir: `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`
- Jangan menambahkan instruksi SFX (`[suara cicak]`, dll.) ke dalam `voice.txt`.
- Jangan menggunakan SSML `<break>` tag.
