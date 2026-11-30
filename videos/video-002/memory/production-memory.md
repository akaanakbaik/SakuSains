# Production Memory: Video 002

## Keputusan Standar Baru (Berlaku Mulai Video 002)

1. **Standar Subtitle Baru (`bottom: 400px`):** Memperbaiki evaluasi Video 001 (yang terlalu dekat tepi bawah di `bottom: 54px`). Kini subtitle berada di area lower-middle mengikuti referensi pengguna (`https://cdn.owens.my.id/xmhE0imh.jpg`), maksimal 2 baris, kontras tinggi, dengan highlight kuning-emas selektif pada istilah kunci. Standar ini juga telah disimpan permanen di `production-guide.md`.
2. **Standar Visual High Quality 2D Hybrid:**
   - Anatomi jantung menggunakan cutaway 4-ruang akurat (`HeartAnatomy.tsx`) dengan vena kava, aorta, arteri pulmonalis, dan ketebalan miokardium, bukan simbol hati kartun.
   - Kontraksi dua fase biologis: serambi atas berkontraksi dulu -> jeda AV node -> bilik bawah berkontraksi dari apeks ke atas.
   - Jalur listrik (emas elektrik) dipisahkan tegas dari aliran darah.
   - Karakter Saku (`SakuCharacter.tsx`) tetap 100% mengikuti `Saku.md`, dengan penyempurnaan sambungan bahu kapsul membulat agar siluet lengan halus di semua pose.
3. **Pendekatan 3D Selektif:** Video 002 memilih 2D Hybrid penuh tanpa memaksakan 3D karena penampang anatomi 4-ruang, posisi SA node, dan urutan konduksi listrik jauh lebih jelas dan terbaca di layar smartphone dalam format 2D cutaway berlapis.
4. **Spesifikasi Render Baseline Video 001 Dipertahankan:** `1080 x 1920`, `30 FPS`, `H.264 High Level 4.0`, `CRF 16`, `yuv420p`, `BT.709 / sRGB`, `MP4`.
5. **Status Audio Final & CDN:** SELESAI. Menggunakan file MP3 terbesar (`843,242` bytes) dari ElevenLabs V4, diproses (`highpass=80`, EQ lembut, compression, `loudnorm` -> `-16.3 LUFS`, Peak `-4.4 dBFS`, `48 kHz` stereo), disinkronkan ke `1560` frames (`52.000s`), dirender ke `output/jantung-berdetak-002.mp4` (`7.9 MB`), lolos QA, dan diunggah ke OwsCDN (`https://cdn.owens.my.id/fBUtenaz.mp4`).
6. **File Publikasi Wajib (`captionandtag.md`):** Mulai Video 002 dan seterusnya, setiap folder video wajib menyertakan `captionandtag.md` untuk 6 platform (TikTok, YouTube Shorts, Instagram Reels, Facebook Reels, X, Threads). Aturan ini telah dicatat di `production-guide.md`.
