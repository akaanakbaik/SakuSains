# QA Report: Video 003 (Kenapa Kita Bisa Cegukan?)

## Status Umum

- **Status Produksi:** **PREVIEW VISUAL & PIPELINE READY (BELUM FINAL)**
- **Alasan Belum Final:** File voice-over MP3 asli dari **ElevenLabs V4 Free Tier** belum diunggah pengguna ke repository. Audio final, sinkronisasi frame terhadap durasi suara asli, mixing SFX/BGM, dan render final 48 detik akan dijalankan segera setelah file MP3 asli tersedia.

---

## Ringkasan Pemeriksaan QA yang Benar-Benar Dilakukan

1. **Source Code & TypeScript (`npx tsc --noEmit`):** **PASS** (0 error).
2. **Audit Bebas Komentar Kode (`grep` pada `src/` & `remotion.config.ts`):** **PASS** (0 komentar `//`, `/* */`, atau `{/* */}`).
3. **Inspeksi Visual 8 Adegan (`qa/stills/frame_*.png` & `qa/contact-sheet.jpg`):** **PASS (setelah 1 ronde perbaikan)**.
   - Frame yang diperiksa secara visual: `f30` (Shot 1 Cold Open HIK!), `f140` (Shot 2 Raka + Saku), `f300` (Shot 3 3D Dada & Diafragma), `f518` (Shot 4 3D Diafragma + Otot Interkostal Kontraksi Mendadak), `f745` (Shot 5 3D Saraf Vagus + Jaringan Batang Otak + Frenikus), `f972` (Shot 6 3D Macro Laring & Glotis Menutup), `f1188` (Shot 7 3D Integrasi Sistem), `f1405` (Shot 8 Penutup + SakuSains Brand Card).
   - **Standar Subtitle (`bottom: 400px`):** Terverifikasi konsisten di area lower-middle (aman dari UI TikTok/Reels/Shorts), maksimal 2 baris, kontras tinggi, tidak menutupi wajah maupun organ utama.
   - **Konsistensi Karakter Saku (`Saku.md`):** Terverifikasi akurat (rambut `#25272B`, kacamata persegi membulat hitam matte, jas lab `#F4F4F2`, kaus navy `#263B59`, celana `#41434A`, sepatu putih `#F5F5F5`, sambungan bahu kapsul membulat).
4. **Uji Render Video 1080p 3D (`output/sample-1080p-3d.mp4`, frame 285-330) + `ffprobe`:** **PASS**.
   - **Codec & Profile:** `h264`, Profile `High`, Level `4.0` (`40`).
   - **Resolusi & FPS:** `1080 x 1920` (9:16), `30/1` FPS (`46` frames, `1.58s`).
   - **Audio Track:** `aac` (`LC`).
   - **Ukuran & Bitrate:** `1,328,124` bytes (`1.3 MB`), `~6.73 Mbps`.
   - **Catatan Teknis untuk Render Final:** `ffprobe` mendeteksi `pix_fmt=yuvj420p` / `color_space=bt470bg` dari input frame JPEG default Remotion. Pada tahap muxing audio final dengan FFmpeg, wajib tambahkan flag `-pix_fmt yuv420p -colorspace bt709 -color_trc iec61966-2-1 -color_primaries bt709` agar 100% sesuai standar BT.709 / sRGB.
   - **Catatan Performa Render 3D:** Pada environment CPU-only dengan software WebGL (`swangle`), 1 frame 3D `1080 x 1920` memakan ~8.5 detik (`concurrency=2`), sehingga render penuh 1440 frame disarankan dijalankan sekali saja saat audio final sudah tersinkronisasi (atau pada mesin dengan GPU akselerasi WebGL).
5. **Audio QA Final:** **BELUM DILAKUKAN** (menunggu file MP3 asli ElevenLabs V4).

---

## Perbaikan QA yang Sudah Diterapkan

1. **Karakter Pendukung Raka (`SupportingCharacter.tsx`):** Memperbaiki lengan kanan menjadi lengan tertekuk dengan tangan menggenggam gelas kaca secara natural, serta menambahkan celana agar karakter tidak mengambang di atas meja.
2. **Anatomi 3D Paru-Paru & Optimasi Geometri (`ThoraxModel.tsx`):** Menghapus bilah fisura datar yang menonjol keluar dari siluet paru-paru dan memindahkan geometri sangkar rusuk + diafragma ke buffer statis dengan transformasi GPU deterministik.
3. **Jaringan Batang Otak 3D (`NervousReflexModel.tsx`):** Mengubah batang otak menjadi semi-transparan dengan kontur serebelum agar 6 simpul jaringan saraf terdistribusi terlihat jelas (menghindari representasi tombol tunggal).
4. **Macro Pita Suara & Glotis (`LarynxGlottisModel.tsx`):** Memahat ulang pita suara menjadi sepasang pita anatomis yang membuka berbentuk V lalu menutup rapat tepat di garis tengah.
5. **Kamera 3D & Padding Label (`cameraRig.ts`, `AnnotationLayer.tsx`):** Menarik kamera Shots 3-4 agar seluruh rongga dada berada nyaman di atas subtitle, serta memperlebar kotak label anatomi dan badge status agar teks tidak menyentuh garis tepi.
