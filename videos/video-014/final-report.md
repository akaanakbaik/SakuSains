# Final Report: SakuSains Video 014

1. **Hasil akhir:** Video dokumenter sains vertikal *Kenapa Cicak Bisa Menempel di Dinding, Bahkan Berjalan Terbalik?* selesai diproduksi, diverifikasi multi-level QA, diunggah ke OwsCDN, dan didaftarkan di root `README.md`.
2. **Durasi:** Tepat `60.000 detik`.
3. **Resolusi:** `1080 × 1920` (`9:16` vertikal).
4. **FPS:** `45/1 FPS` native.
5. **Jumlah frame:** Tepat `2.700 frame`.
6. **Ukuran file:** `53.622.040 bytes` (`51,14 MiB`).
7. **Codec & Color:** `H.264 High L4.0`, `CRF 16`, `yuv420p`, `BT.709`, `+faststart`, `AAC-LC 48.000 Hz Stereo` (`192 kbps`).
8. **Struktur folder:** `/root/sakusains/SakuSains/videos/video-014/` (`src/{camera,components,diagrams,three}`, `scripts/`, `assets/{footage,images,sem,audio/{source,processed}}`, `public/{media,audio,lottie}`, `output/preview/`, `qa/`, `memory/`).
9. **Seluruh adegan:** 8 shot tersinkron presisi ke narasi aktual (`S1: 0–280`, `S2: 280–558`, `S3: 558–810`, `S4: 810–986`, `S5: 986–1360`, `S6: 1360–1925`, `S7: 1925–2330`, `S8: 2330–2700`).
10. **Teknologi utama:** Remotion `4.0.240`, Three.js `0.169.0`, `@remotion/three`, React Three Fiber `8.17.10`, GSAP `3.12.7` (`parseEase`), Lottie-web `5.12.2` (SVG deterministik), FFmpeg `6.1.1`, Python 3.
11. **Fungsi Remotion:** Timeline master deterministik `45 FPS`, `Sequence`, `OffthreadVideo`, `Img`, `Audio`, komposisi 2D/3D, subtitle safe-zone, dan orkestrasi chunk render.
12. **Fungsi Three.js:** 4 adegan rekonstruksi ilmiah 3D (`GeckoFootLamellaeScene3D`, `SetaeForestScene3D`, `SpatulaeVanDerWaalsScene3D`, `PeelingBiomechanicsScene3D`) dengan `RoomEnvironment` PMREM IBL, `ACESFilmicToneMapping`, PBR procedural `CanvasTexture`, `InstancedMesh`, dan conditional mounting (hanya Shot 03–07).
13. **Penggunaan Blender:** Tidak digunakan langsung karena binary `blender` tidak terpasang di VPS; prinsip PBR/lookdev dari `blender-skills` diterapkan pada Three.js.
14. **Aset digunakan:** Footage 4K `px_50041` (Shot 01, graded vertikal), foto macro `Gecko foot on glass.JPG` (Shot 02), foto vertikal `Gecko feet.jpg` (Shot 08), referensi anatomi *Hemidactylus frenatus* (`wm_hemidactylus_frenatus_foot.jpg`), 11 aset audio Freesound, narasi resmi ElevenLabs V4 (`Z89PRqdv.mp3`), Lottie `scale-ring.json`.
15. **Sumber & lisensi:** Pixabay Content License, Wikimedia Commons (`CC BY-SA 3.0 / 4.0`), Freesound (`CC0 1.0`, `CC BY 3.0 / 4.0`). Tidak ada aset `CC BY-NC` atau watermark. Detail lengkap di `asset-manifest.md`.
16. **Skill diaudit:** 39 repositori GitHub unik tercatat di `skill-audit.md` dan `../../skill-registry.md`.
17. **Skill digunakan:** `remotion-skills`, `open-3d-skills`, `blender-skills` (panduan), `gsap-skills`, `lottie-web`, `motion-design-skill`, `naltech-motion-skills`, `motion-graphics`, `animated-shorts`, `anti-slop`, `taste-skill`, `superior-skills`, `elevenlabs-skills`, `obsidian-skills`.
18. **Riset ilmiah:** `research.md` menjawab 20 pertanyaan ilmiah & 7 tingkat anatomi dari literatur primer (Autumn et al. 2000/2002/2006, Hansen & Autumn 2005, Stark et al. 2012/2013, perbandingan *H. frenatus* vs *Gekko gecko*).
19. **Pemeriksaan akurasi:** `scientific-accuracy-checklist.md` terverifikasi; tidak ada klaim lem/pengisap/tali/laser/orbit Bohr/magnet molekuler; seluruh angka kuantitatif diberi atribusi *Gekko gecko*.
20. **Workflow voice:** Naskah final `voice.txt` (`130` kata lisan, `0` em-dash, diakhiri tagline wajib SakuSains) di-generate owner via ElevenLabs V4 (`Z89PRqdv.mp3`, `56.764s`) dan disimpan utuh di `assets/audio/source/narration-original.mp3`.
21. **Workflow SFX:** 11 layer CC0/CC BY Freesound (ambience malam, tap lembut, pop konseptual, dive/return whoosh, drone mikro, brush keratin, rustle spatulae, kalimba vdW, velcro peel analogi, chime penutup).
22. **Audio mastering:** Two-pass `loudnorm`, sidechain ducking (`ratio 4.5:1`), `highpass=80`, EQ kehadiran, kompresi `2.4:1`, hasil akhir **`-16.3 LUFS`**, **`LRA 3.2 LU`**, **`Peak -1.6 dBFS`**.
23. **Hasil render:** 7 chunk resumable PID-1 selesai `5 jam 20 menit` (`0` error, `0` retry) -> `output/SakuSains_Video_014_Kenapa_Cicak_Bisa_Menempel.mp4` (`53.622.040 bytes`).
24. **Hasil QA:** `run_qa_safe.py` + `ffprobe` + 8 contact sheet lulus (`0` black, `0` unplanned white, `0` frozen `>= 12f`, `BT.709`, `yuv420p`, `45 FPS`, `2.700f`). Lihat `qa-report.md`.
25. **Masalah ditemukan:** (a) Salah spesies & letterbox pada beberapa video stok awal (`px_263302`, `px_25573`); (b) kualitas buram/pillarbox pada 2 video Wikimedia; (c) UV pinch, kerucut setae, sambungan spatulae kaku, kotak Shot 07, dan subtitle 3 baris pada preview pass awal; (d) puncak 16 kHz tipis pada `sfx_rustle_spatulae`; (e) `short_qa.py` warisan tertahan swap di dalam cgroup `MemoryMax=2.9G`; (f) `@types/react-dom@18.3.12` tidak tersedia.
26. **Masalah diselesaikan:** Semua 6 masalah diselesaikan tuntas (aset salah spesies ditolak; 3D di-upgrade penuh & diverifikasi ulang 2 putaran stills; subtitle dipendekkan ke 2 baris; lowpass audio disetel `4200 Hz` & chime digeser pasca-tagline; diganti `run_qa_safe.py` streaming `< 20 MB` RAM; versi `@types/react-dom` dikoreksi ke `18.3.1`).
27. **Masalah tersisa:** Headless VPS tidak memiliki speaker fisik, sehingga **listening QA manusia** pada headphone dan speaker ponsel direkomendasikan kepada owner sebelum publikasi.
28. **Perbandingan resource VPS (Before / During / After):**
    - **Before (Baseline 6-sample):** CPU busy `avg 8.0%` (`92%` idle), RAM avail `3,765.5 MiB` (min `3,682 MiB`), Swap `3.5 GiB`, Disk avail `84.6 GiB` (`44%`).
    - **During (248-sample monitor):** CPU busy `avg 34.2%` (`max 77%`), RAM avail `avg 3,115.9 MiB` (`min 1,548 MiB`), Disk avail `84G`.
    - **After (Restored):** CPU busy **`4%` (`96%` idle)**, RAM avail **`3.6 GiB`**, Swap **`3.2 GiB`**, Disk avail **`84G` (`44%`)**, `0` orphan Chrome.
29. **Status pemulihan VPS:** **PULIH PENUH.** Unit monitor dihentikan, seluruh temp/chunk Video 014 dihapus, `11` container Docker aktif sehat, `wings: active`, `docker: active`, sesi `agy` utuh.
30. **Lokasi seluruh hasil final:**
    - **Lokal:** `/root/sakusains/SakuSains/videos/video-014/output/SakuSains_Video_014_Kenapa_Cicak_Bisa_Menempel.mp4`
    - **OwsCDN (`expire=never`):** `https://cdn.owens.my.id/lcwq8TDU.mp4`
    - **Root Registry:** `/root/sakusains/SakuSains/README.md`
