# Production Memory: Video 003 (Kenapa Kita Bisa Cegukan?)

## 1. Identitas & Tujuan Video
- **Judul:** Kenapa Kita Bisa Cegukan?
- **Kode:** Video 003
- **Durasi Target:** 48.0 detik (1440 frames @ 30 FPS)
- **Format Teknis:** 1080 x 1920 (9:16), 30 FPS, H.264 High, CRF 16, yuv420p, BT.709/sRGB, MP4.
- **Tujuan Edukatif:** Menjelaskan mekanisme fisiologis cegukan (*singultus*) secara akurat dan visual sebagai refleks otomatis terkoordinasi antara sistem saraf, kontraksi mendadak otot pernapasan (diafragma + otot interkostal), dan penutupan cepat glotis/pita suara yang menghasilkan bunyi "HIK!".

## 2. Keputusan Kreatif & Storytelling
- **Cold Open (Retention First):** Langsung dibuka di detik 0 dengan karakter pendukung (Raka) sedang minum air lalu tersentak cegukan dua kali (f30 & f78) lengkap dengan riak air dan percikan, tanpa intro logo panjang.
- **Peran Karakter:** Raka menjadi tokoh pembuka yang relatable; Saku (100% patuh `Saku.md`) hadir sebagai pemandu rasa ingin tahu dan penutup.
- **Alur 8 Adegan Sinematik:** Cold Open -> Rasa Penasaran -> Memasuki Tubuh (2D -> 3D dive) -> Diafragma & Otot Interkostal (Normal vs Cegukan) -> Sistem Saraf & Refleks (Vagus -> Jaringan Batang Otak -> Frenikus) -> Macro Glotis & Pita Suara Menutup ("HIK!") -> Integrasi Sistem Penuh -> Kesimpulan & Penutup singkat SakuSains.

## 3. Arsitektur Teknis 2D + 3D Hybrid
- **Remotion + Three.js (`@remotion/three` + `@react-three/fiber` + `three`):**
  - Seluruh animasi 100% deterministik berbasis `useCurrentFrame()` (tanpa `useFrame` real-time).
  - **Source code 100% tanpa komentar kode** (terverifikasi otomatis via grep).
- **Sistem Kamera 3D (`src/camera/cameraRig.ts`):** Keyframe kamera deterministik (`position`, `target`, `fov`, `roll`, subtle drift agar bebas frozen-frame, serta micro-recoil pada sentakan cegukan & penutupan glotis).
- **Model Anatomi 3D Prosedural (`src/three/`):**
  - `ThoraxModel.tsx`: Tulang belakang, sternum, 8 pasang tulang rusuk melengkung dengan gerak ekspansi, otot interkostal, paru-paru asimetris, diafragma kubah ganda (kanan lebih tinggi + tendon sentral) yang mendatar saat kontraksi, trakea + partikel arus udara.
  - `NervousReflexModel.tsx`: Lambung atas + gelembung soda pemicu, saraf vagus (aferen), batang otak semi-transparan dengan 6 simpul jaringan saraf terdistribusi (bukan tombol tunggal), saraf frenikus & laringeus rekurens (eferen), pulsa refleks terarah.
  - `LarynxGlottisModel.tsx`: Macro laring (tiroid/krikoid/mukosa), pita suara 3D yang membuka membentuk celah V lalu menutup rapat, partikel udara terhenti, dan cincin gelombang akustik "HIK!".
- **Karakter & Overlay 2D (`src/components/`):**
  - `SakuCharacter.tsx`: Konsisten penuh dengan `Saku.md`.
  - `SupportingCharacter.tsx`: Raka dengan lengan tertekuk memegang gelas transparan + simulasi riak air.
  - `AnnotationLayer.tsx`: Label anatomi bersih, status fase, dan keterangan "Ilustrasi konseptual sinyal refleks".
  - `SubtitleOverlay.tsx`: Standar lower-middle `bottom: 400px`, margin `84px`, max 2 baris, kontras tinggi.

## 4. Perbaikan Visual QA (Ronde 1 -> Ronde 2)
1. Memperbaiki lengan Raka menjadi lengan tertekuk dengan tangan menggenggam gelas + menambahkan celana agar tubuh tidak mengambang di atas meja.
2. Menyempurnakan paru-paru 3D (menghapus bilah fisura datar yang menonjol keluar) dan menarik kamera Shots 3-4 agar seluruh rongga dada berada nyaman di atas subtitle.
3. Membuat batang otak semi-transparan dengan kontur serebelum agar 6 simpul jaringan saraf terdistribusi terlihat jelas.
4. Menyempurnakan pita suara 3D macro menjadi sepasang pita anatomis yang menutup rapat di garis tengah.
5. Memperlebar kotak label anatomi & badge status agar seluruh teks memiliki padding lega.

## 5. Status Audio & Langkah Berikutnya
- **Voice-Over ElevenLabs V4:** Naskah ekspresif dengan inline audio tags ElevenLabs V4 (`[cheerfully]`, `[surprised]`, `[chuckles]`, `[curious]`, `[excited]`, `[warmly]`, `[short pause]`) siap salin di `voiceover.txt`. File MP3 asli **belum diunggah** pengguna.
- **Status Render:** Masih **PREVIEW VISUAL** (`output/preview-video-003.mp4`). Belum dinyatakan final sebelum audio MP3 asli masuk, diproses (`highpass=80`, EQ, kompresi, `loudnorm` ~-16 LUFS), disinkronkan ke timeline & SFX, dirender final, dan lulus QA audio+video.
- **GitHub Auth:** `gh auth status` melaporkan token tidak valid; perubahan tersimpan bersih secara lokal menunggu autentikasi/push pemilik proyek.
