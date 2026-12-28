# ALUR.md — Alur Cerita, Ciri Khas Wajib & Checklist Permanen SakuSains

> **Status:** Dokumen Global Wajib (diperbarui ke standar `45 FPS native` v3.0.0 bersama `Brand.md`, `Saku.md`, `production-guide.md`, `EFFECTSOUND.md` v2.0.0, `SKILL.md` v3.0.0, dan `skill-registry.md`).
> **Disusun dari audit seluruh episode Video 001 hingga Video 006** agar ciri khas SakuSains tidak pernah terlupakan lagi.

---

## 1. Kalimat Penutup Wajib (Audio & Visual Signature)

Salah satu ciri khas paling kuat SakuSains sejak **Video 001, 002, 003, dan 004** (yang sempat terlewat pada Video 005 dan Video 006) adalah **kalimat penutup terucap** di akhir `voice.txt`:

```text
[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!
```

### Aturan Wajib untuk Video 007 ke Atas
1. **WAJIB ada di `voice.txt`** sebagai kalimat terakhir agar benar-benar **diucapkan oleh narator ElevenLabs V4**, bukan sekadar muncul sebagai teks kartu penutup.
2. **WAJIB tampil selaras secara visual** di layar penutup bersama karakter **Saku** (senyum ramah / lambaian ringan) dan teks bersih **SakuSains — Kenali Dunia, Pahami Sains**.
3. **Jeda sebelum tagline:** Beri jeda napas singkat (`0.3–0.5 detik` atau paragraf baru di `voice.txt`) sebelum mengucapkan tagline agar terasa tegas, hangat, dan mudah diingat.

---

## 2. Alur Cerita Standar SakuSains (50–55 Detik)

Gunakan alur ini sebagai kerangka cerita (boleh divariasikan secara kreatif sesuai topik, tetapi seluruh elemen kunci di bawah ini harus hadir):

1. **Cold Open / Hook Nyata (`0–6 detik`):**
   - Langsung masuk ke fenomena nyata yang akrab dengan kehidupan sehari-hari (tanpa intro logo panjang).
   - Utamakan **foto/video manusia atau alam asli berlisensi** atau aksi fisik yang langsung memicu rasa penasaran (*"Pernah nggak..."*, *"Lho, kok bisa..."*).
2. **Pertanyaan Pemicu / Kontras (`6–13 detik`):**
   - Bangun pertanyaan inti atau kontras menarik yang membuat penonton ingin tahu jawabannya.
3. **Kehadiran Saku sebagai Pemandu (`13–20 detik`):**
   - Tampilkan **Saku** (`100% Saku.md`, tanpa `flipX`) sebagai teman belajar sains yang ramah dan penasaran, bukan menggurui.
   - Boleh berinteraksi dengan karakter pendukung (seperti Raka/Arka) bila cerita membutuhkan adegan sehari-hari atau pakaian non-jas lab.
4. **Perjalanan Visual & Mekanisme Inti (`20–38 detik`):**
   - Bawa penonton masuk ke proses yang tidak terlihat mata telanjang melalui **animasi 3D deterministik (`Three.js` + `Remotion`)** yang menyatu dengan **label 2D bersih** dan **sumber penelitian kecil** (`Sumber: NCBI Bookshelf`, `Sumber: PLoS ONE, 2024`, dll.).
   - Pisahkan dengan tegas antara fakta mapan, visualisasi konseptual (`Visualisasi konseptual`), dan hal yang masih diteliti ilmuwan.
5. **Konteks Nyata / Evolusi / Pelurusan Mitos (`38–47 detik`):**
   - Hubungkan mekanisme ilmiah kembali ke dunia nyata, perbandingan hewan/manusia, atau pelurusan miskonsepsi populer.
6. **Kesimpulan Ringkas + Rasa Takjub (`47–51 detik`):**
   - Satu kalimat kesimpulan yang sederhana, hangat, dan mudah diingat (boleh disertai pertanyaan interaktif ringan untuk memicu komentar).
7. **Outro & Tagline Wajib Terucap (`51–54 detik`):**
   - Kembali ke **Saku** dengan senyum ramah dan kalimat penutup wajib:
   - **`[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`**

---

## 3. Standar Audio & Sound Effects yang Benar-Benar Terdengar

> **Pelajaran Penting dari Evaluasi Video 006:**
> Di Video 006, 4 aset Freesound sudah dimasukkan ke `final-mix.mp3`, tetapi levelnya disetel terlalu kecil (`-18 dB` hingga `-22 dB`) sehingga di speaker ponsel hampir tidak terdengar. Mulai Video 007, **SFX dan sound design harus benar-benar terasa hidup dan terdengar jelas**, tanpa menutupi narasi.

### Panduan Level Mixing Praktis (Acuan Awal Sebelum Audit Dengar)
- **Narasi (`narration.mp3`):** Pusat informasi, jelas di tengah (`highpass=80`, EQ kehadiran `3–4 kHz` +1.5 dB, kompresi ringan `2.4:1`).
- **SFX Transisi & Aksi Visual (Whoosh, Pop, Foley, Aksen Mekanisme):** **`-8 dB` hingga `-12 dB`** relatif terhadap narasi, ditempatkan tepat pada perpindahan adegan, gerakan objek, atau aksi fisiologis (seperti bunyi detak/cegukan/kontraksi/transisi kamera) agar **terdengar jelas di speaker HP**.
- **Ambience (Angin, Ruangan, Alam):** **`-16 dB` hingga `-20 dB`**, terasa membangun suasana terutama pada pembukaan dan jeda kalimat.
- **Musik Latar Dokumenter:** **`-10 dB` hingga `-14 dB`** saat jeda/opening/closing, dan *sidechain-ducked* `6–8 dB` ketika narasi berbicara (bukan dimatikan sampai hilang total).
- **Master Final:** Target **`-16.0 LUFS`** integrated stereo (`±0.5 LU`), True Peak maksimal **`-1.0 dBTP`**, `AAC LC 48 kHz Stereo`.
- **Aturan Wajib Pra-Render:** Sebelum menjalankan render video final, **wajib dengarkan langsung `final-mix.mp3`** untuk memastikan:
  1. Narasi jernih dan tidak ada tag `[...]` yang terbaca.
  2. SFX transisi, foley, dan ambience **benar-benar terdengar jelas**, bukan tenggelam.
  3. Kalimat penutup **`SakuSains. Kenali Dunia, Pahami Sains!`** terucap jelas di akhir.

---

## 4. Ciri Khas Visual & Teknis Permanen (Dari Evaluasi Video 001–006)

- **Identitas Karakter Saku (`Saku.md`):** Usia visual ~19 tahun, kulit `#D9A77F`, rambut `#25272B` belah menyamping ke kanan karakter, kacamata hitam matte `#252525`, jas lab putih `#F4F4F2`, kaus dalam navy `#263B59`, bahu kapsul membulat, 5 jari jelas, kedipan 4 frame, **DILARANG `flipX`**.
- **Format & Durasi:** Vertikal `9:16`, `1080 × 1920`, **`45 FPS` native** (standar mulai Video 010+), durasi ketat **`50–55 detik`** (maksimum `57 detik` / `2.565 frame`; ~`115–124 kata` termasuk tagline penutup di `voice.txt` pada kecepatan alami ElevenLabs V4 `~2.30–2.42 kata/detik`).
- **Film Full-Bleed & Subtitle Safe Area:** Visual 2D/3D/real footage memenuhi seluruh `1080 × 1920` (tanpa sabuk gelap kosong di bawah). Subtitle berada di *lower-middle* **`bottom: 420px`**, margin kiri-kanan `84px`, **maksimal 2 baris**, font tegas kontras tinggi (WCAG AA) dengan sorotan warna selektif hanya pada kata kunci, mengikuti referensi `https://cdn.owens.my.id/xmhE0imh.jpg`.
- **Hybrid Real Media × 2D × 3D:** Gunakan foto/video nyata berlisensi (Wikimedia Commons / Pixabay) untuk realisme manusia & alam, 3D (`Three.js` / `@remotion/three`) untuk mekanisme ilmiah tak kasatmata, dan 2D (SVG leader callouts, diagram animasi, GSAP easing, Lottie-web deterministik) untuk Saku, label ringkas, serta subtitle.
- **Anti-Slop & Kualitas Ekspor:** Nol em-dash (`—`), nol komentar AI-slop di `src/`, nol z-fighting/black/white/frozen frames (`short_qa.py`), ekspor `H.264 High L4.0`, `CRF 16`, `yuv420p`, `BT.709`, `+faststart`, `AAC LC 48 kHz Stereo`, render VPS CPU-safe (`nice -n 19 ionice -c 3 --concurrency=1`).
- **Publikasi & Memori:** Wajib ada `captionandtag.md` (6 platform, **semua hashtag huruf kecil**), `shotlist.md`, `asset-register.md`, `audio-cues.md`, `audio-mix-report.md`, `skill-audit.md`, `qa-report.md`, `production-report.md`, dan catatan Obsidian di `memory.md` + `memory/`.

---

## 5. Rekam Jejak Evolusi Video 001–010

| Video | Topik | Durasi & FPS | Tagline Penutup Terucap | Catatan Evaluasi Kunci |
|---|---|---:|---|---|
| **001** | Perkenalan SakuSains | `47.0s` (30 FPS) | Ada | Fondasi karakter Saku; subtitle awal terlalu rendah (`54px`) -> diperbaiki mulai 002. |
| **002** | Jantung Berdetak | `52.0s` (30 FPS) | Ada | Standar subtitle `bottom: 400px`, bahu Saku membulat, wajib `captionandtag.md`. |
| **003** | Cegukan | `62.0s` (30 FPS) | Ada | Pelopor 2D+3D deterministik & SFX "HIK!" kuat; durasi >60s -> dikalibrasi di 004. |
| **004** | Bermimpi Saat Tidur | `54.0s` (30 FPS) | Ada | Full-bleed `1080×1920`, kalibrasi ~120 kata, memori Obsidian, larangan `flipX`. |
| **005** | Menguap Menular | `54.0s` (30 FPS) | **Terlewat** | Pelopor Hybrid Real Media × 2D × 3D; hashtag huruf kecil; tagline penutup terlewat. |
| **006** | Merinding (Piloereksi) | `54.0s` (30 FPS) | **Terlewat** | Integrasi Pixabay + Wikimedia + Freesound; tagline penutup terlewat & level SFX terlalu pelan (`-18` s.d. `-22 dB`). |
| **007** | Makanan Hambar Saat Pilek | `52.0s` (30 FPS) | Ada | Pemulihan tagline wajib & 7-layer SFX terdengar jelas (`-8` s.d. `-12 dB`). |
| **008** | Kenapa Kita Bersin? | `51.0s` (30 FPS) | Ada | `audio-mix-report.md`, `visual-research.md`, `publishing-kit.md` standar penuh. |
| **009** | Kenapa Luka Bisa Sembuh? | `52.5s` (30 FPS) | Ada | 4 modul 3D biologis berkelanjutan, nol komentar slop di `src/`. |
| **010** | Mata Berair Potong Bawang | `52.0s` (**45 FPS**) | Ada | Pelopor standar **45 FPS native**, 9-layer `-16.2 LUFS` mix, CPU-safe VPS render. |

---

## 6. Checklist Wajib Sebelum Upload `voice.txt` & Render Final (Video 007+)

- [ ] `voice.txt` diakhiri kalimat wajib **`[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`**
- [ ] Total kata `voice.txt` berada di kisaran **`115–122 kata`** (termasuk tagline penutup) agar durasi mendarat di `50–55 detik`.
- [ ] Seluruh SFX transisi, foley, dan ambience berlisensi (Freesound) di-mix pada level yang **benar-benar terdengar jelas** (`-8` s.d. `-12 dB` untuk SFX utama) dan sudah diaudit dengar langsung pada `final-mix.mp3`.
- [ ] Seluruh still adegan sudah diinspeksi visual (subtitle `<= 2 baris`, Saku sesuai `Saku.md` tanpa `flipX`, nol z-fighting).
- [ ] `short_qa.py` lolos (`0` black, `0` white, `0` frozen `>= 12f`), `BT.709`, `yuv420p`, `-16 LUFS`, `Peak <= -1.0 dBTP`.
