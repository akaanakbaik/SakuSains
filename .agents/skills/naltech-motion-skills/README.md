# Naltech Motion Skills

![Naltech Motion Skills Banner](docs/showcase/00-banner-showcase.png)

Open-source **Agent Skills** (mengikuti standar modular [Agent Skills / `remotion-dev/skills`](https://github.com/remotion-dev/skills)) untuk membuat video animasi langsung dengan kode — **Kartun Podcast 9:16 Lip-Sync**, **Kinetic Motion Graphics**, dan **Explainer 3D Editorial** — lengkap dengan mixing audio **AAC 48kHz** dan export **MP4 lokal via WebCodecs** tanpa server GPU.

Gratis 100% (lisensi MIT) dan kompatibel dengan **Claude Code**, **Cursor**, **Antigravity**, **OpenAI Codex**, serta agent IDE lain yang mendukung format `SKILL.md`.

## Free vs Pro

**Mulai gratis.** Ekstrak ZIP dan buka [demo HTML](examples/demo-motion-starter.html) di browser. Kalau ingin mengubah kode, lanjutkan ke panduan instalasi di bawah.

| Pilihan | Cocok kalau kamu ingin… | Yang kamu dapat |
| --- | --- | --- |
| Motion Skills Free | Belajar atau membuat animasi dengan coding agent | 9 modul (termasuk Anti-AI-Slop, Idea-to-Script & Character Rig V2), demo HTML, 3 contoh JSON dan 4 video referensi. Kode berlisensi MIT. |
| [Studio web gratis](https://animasi.naltech.web.id) | Mencoba editor visual tanpa menyiapkan proyek kode | 3 ekspor untuk mencoba alur kerja di browser. |
| **Studio Pro Lifetime** | Membuat video rutin dengan identitas brand sendiri | Ekspor MP4 Full HD tanpa batas dan tanpa watermark, plus Brand Kit. **Rp29.000 sekali bayar.** |

Batas tiga ekspor hanya berlaku di studio web gratis. Kamu tetap bisa menggunakan dan memodifikasi kode MIT tanpa membeli Pro. Biaya coding agent mengikuti layanan yang kamu pilih.

**Pilih Studio Pro Lifetime** · [Beli di Lynk](https://lynk.id/zainalsalamun/jojlqpok5dyn) · [Beli di Clicky](https://clicky.id/zainalsalamun/animasi-naltech-pro-lifetime-studio-video-kartun-podcast-916-lipsync-motion-pro-3d-di-browser)

---

## Install Cepat (1 Baris)

```bash
npx skills add zainalsalamun/naltech-motion-skills
```

### Install Manual (Claude Code / OpenAI Codex / Antigravity / Cursor)

```bash
# Clone repository
git clone https://github.com/zainalsalamun/naltech-motion-skills.git

# Salin folder skill ke direktori skills agent yang kamu pakai:
# - Claude Code  : cp -r naltech-motion-skills/skills/naltech-motion-skills ~/.claude/skills/
# - OpenAI Codex : cp -r naltech-motion-skills/skills/naltech-motion-skills ~/.codex/skills/
# - Antigravity  : cp -r naltech-motion-skills/skills/naltech-motion-skills ~/.gemini/config/skills/
# - Cursor       : cp -r naltech-motion-skills/skills/naltech-motion-skills ~/.cursor/skills/
# - Per-Project  : cp -r naltech-motion-skills/skills/naltech-motion-skills ./.agents/skills/
```

> Semua agent membaca format standar yang sama (`skills/naltech-motion-skills/SKILL.md` + `rules/*.md`), jadi **1 repository ini langsung jalan di Claude Code, Codex, Antigravity, dan Cursor** tanpa perlu versi terpisah.

---

## Contoh Hasil Render Asli

Semua preview di bawah ini adalah hasil render nyata (`MP4 H.264 + Audio AAC 48kHz`, `30fps`) yang dibuat menggunakan pola & aturan di skill ini.

### Preview Bergerak (GIF dari Output MP4 Asli)

<table>
  <tr>
    <td align="center" width="26%">
      <img src="docs/showcase/preview-kartun-podcast.gif" alt="Preview Kartun Podcast 9:16 Lip-Sync" width="220" /><br />
      <strong>Kartun Podcast 9:16</strong><br />
      <sub>Lip-Sync Suara Asli &amp; Cutaway Komik</sub>
    </td>
    <td align="center" width="26%">
      <img src="docs/showcase/preview-motion-pro.gif" alt="Preview Kinetic Motion Pro 9:16" width="220" /><br />
      <strong>Kinetic Motion Pro 9:16</strong><br />
      <sub>Editorial Type, 3D Terminal &amp; Voiceover</sub>
    </td>
    <td align="center" width="48%">
      <img src="docs/showcase/preview-explainer-3d.gif" alt="Preview Explainer 3D Editorial 16:9" width="440" /><br />
      <strong>Explainer 3D Editorial (16:9)</strong><br />
      <sub>Kamera 3D, Timeline Rail &amp; Lower-Third</sub>
    </td>
  </tr>
</table>

### Storyboard Hasil 01 — Kartun Podcast 9:16 Lip-Sync (Bersuara)

![Storyboard Kartun Podcast 9:16](docs/showcase/01-kartun-podcast-storyboard.png)

### Storyboard Hasil 02 — Kinetic Motion Pro (Editorial Typography + 3D SaaS Chart)

![Storyboard Kinetic Motion Pro](docs/showcase/03-motion-pro-storyboard.png)

### Storyboard Hasil 03 — Explainer 3D Editorial (Koridor 3D Three.js)

![Storyboard Explainer 3D Editorial](docs/showcase/02-explainer-3d-storyboard.png)

### Storyboard Hasil 04 — Showcase 5 Gaya Video Sekaligus (Diorama 3D, Berita Tech 3D, Coding, Podcast & SaaS)

![Storyboard Showcase 5 Gaya Video](docs/showcase/04-showcase-5-styles-storyboard.png)

### Storyboard Hasil 05 — Storybook Editorial Character Rig V2 (v1.3.0)

![Storyboard Storybook Editorial Rig V2](docs/showcase/05-storybook-rig-v2-storyboard.png)

### File Contoh Output `.MP4` (Lengkap Audio / Voiceover + SFX) & Demo Interaktif
- **Rangkuman 5 Gaya Video + Repo Outro (34d · 3D Diorama, Berita Tech 3D, Coding Motion, Kartun Komedi Podcast &amp; SaaS Launch):** [`examples/outputs/showcase-rangkuman-9x16.mp4`](examples/outputs/showcase-rangkuman-9x16.mp4) (`3.0 MB`)
- **Kartun Podcast 9:16 (33d · Suara Podcast Asli + SFX + Lip-Sync):** [`examples/outputs/kartun-podcast-9x16.mp4`](examples/outputs/kartun-podcast-9x16.mp4) (`2.2 MB`)
- **Kinetic Motion Pro 9:16 (12d · Editorial Type, 3D Terminal &amp; Voiceover ID):** [`examples/outputs/motion-pro-9x16.mp4`](examples/outputs/motion-pro-9x16.mp4) (`1.4 MB`)
- **Explainer 3D Editorial 16:9 (29d · Three.js 3D + Bass/Whoosh SFX):** [`examples/outputs/explainer-3d-16x9.mp4`](examples/outputs/explainer-3d-16x9.mp4) (`2.6 MB`)
- **Demo 1-File HTML Canvas Siap Buka di Browser:** [`examples/demo-motion-starter.html`](examples/demo-motion-starter.html) (double-click langsung di Chrome/Safari tanpa install dependency!)

---

## Source Code Terbuka (Siap Dikembangkan dengan Codex / Antigravity)

Ingin menyuruh **OpenAI Codex**, **Claude Code**, **Antigravity**, atau **Cursor** mengembangkan fitur baru, karakter baru, atau template video tambahan? Gunakan daftar source code publik di bawah ini:

| Komponen / Proyek | Source Code & Lokasi | Fungsi Utama |
|---|---|---|
| **Agent Skill & 9 Modul Aturan (MIT)** | [`skills/naltech-motion-skills/`](skills/naltech-motion-skills/) · [Repo Utama](https://github.com/zainalsalamun/naltech-motion-skills) | Router `SKILL.md`, Anti-AI-Slop, Idea-to-Script, Character Rig V2, Audio 48kHz & WebCodecs |
| **Starter HTML Canvas + JSON** | [`examples/demo-motion-starter.html`](examples/demo-motion-starter.html) · [`examples/`](examples/) | Engine 1-file HTML Canvas + WebCodecs MP4 & 3 skema JSON siap modifikasi |
| **Web Studio (`animasi.naltech.web.id`)** | [`zainalsalamun/animasi-naltech`](https://github.com/zainalsalamun/animasi-naltech) | Aplikasi studio animasi Next.js/browser dengan export MP4 lokal |
| **Explainer Berita & Tech 3D** | [`zainalsalamun/nalatoon-motion-3d`](https://github.com/zainalsalamun/nalatoon-motion-3d) | Panggung 3D editorial & video explainer berita teknologi |
| **Kit Produksi Lengkap (Remotion Rig V2 / 3D / Linter)** | [Lihat Kit di Lynk](#kit-untuk-proyek-khusus) | Paket production kit terpisah (Kartun Podcast Rig V2, Kartun 3D Diorama, Remotion Motion Pro) |

### Contoh Prompt untuk Menyuruh Codex Mengembangkan Skill / Source Code Ini
```text
Clone/buka repo https://github.com/zainalsalamun/naltech-motion-skills.
Pelajari skills/naltech-motion-skills/SKILL.md, rules/cartoon-character-rig-v2.md, dan rules/anti-ai-slop.md.
Tambahkan [preset karakter baru / template scene baru / efek transisi baru] tanpa melanggar standar Anti-AI-Slop,
lalu buatkan 1 video contoh MP4 di ./out/test-fitur-baru.mp4 dan update README.md beserta screenshot hasilnya.
```

---

## Struktur Skill Modular (Token-Hemat)

Mengikuti pola router `SKILL.md` + `rules/*.md` seperti `remotion-dev/skills`, agent AI hanya memuat file aturan yang relevan dengan format video yang sedang diminta:

```text
skills/
└── naltech-motion-skills/
    ├── SKILL.md                           # Entry point & router aturan
    └── rules/
        ├── anti-ai-slop.md                # Wajib: palet Swiss Editorial, bebas neon slop & anti-PPT
        ├── idea-to-script.md              # Mode Anti-Puyeng: 1 topik -> 3 ide cerita + JSON anti-gacha
        ├── motion-choreography.md         # Easing, spring physics, 6 template kinetic, anti-slop
        ├── cartoon-podcast-9x16.md        # Safe-zone 9:16, meja studio krem, cutaway full-bleed, lip-sync
        ├── cartoon-character-rig-v2.md    # BARU (v1.3): Rig karakter Storybook Editorial V2 (desk + full-body, tangan 4 jari, silent-mouth lock)
        ├── explainer-3d-editorial.md      # Panggung Monolith, Timeline, Compare & lower-third
        ├── audio-aac-lipsync.md           # Mixing 48kHz stereo, BGM/SFX procedural, RMS envelope, SRT
        ├── browser-webcodecs-mp4.md       # Pipeline export MP4 lokal (WebCodecs + mp4-muxer)
        └── visual-qa-checklist.md         # Audit frame-by-frame, kontras AA & validasi audio
```

| Rule File | Fokus Utama |
|---|---|
| [`anti-ai-slop.md`](skills/naltech-motion-skills/rules/anti-ai-slop.md) | **Wajib di semua format:** larangan gradasi neon cyan/ungu, palet Swiss Editorial, kontras AA, & gaya bahasa natural |
| [`idea-to-script.md`](skills/naltech-motion-skills/rules/idea-to-script.md) | **Saat buntu ide cerita:** ubah 1 kalimat topik mentah jadi 3 opsi cerita, naskah padat, & beat JSON anti-gagal |
| [`motion-choreography.md`](skills/naltech-motion-skills/rules/motion-choreography.md) | Kurva gerak (`easeOutExpo`, `easeOutBack`), stagger hierarchy, dan 6 template promo/edukasi |
| [`cartoon-podcast-9x16.md`](skills/naltech-motion-skills/rules/cartoon-podcast-9x16.md) | Koordinat safe-zone TikTok/Reels, meja studio krem, cutaway full-bleed, Frame-0 cover & lip-sync 30fps |
| [`cartoon-character-rig-v2.md`](skills/naltech-motion-skills/rules/cartoon-character-rig-v2.md) | **BARU (v1.3):** Blueprint karakter **Storybook Editorial V2** — kepala rounded-bean, mata almond + arah lirikan, outfit detail (hoodie/jaket/polo), pose tangan 4 jari (`rubEye`, `giggleCover`, `hipPoint`), full-body cutaway & zero-swap silent-mouth lock |
| [`explainer-3d-editorial.md`](skills/naltech-motion-skills/rules/explainer-3d-editorial.md) | Panggung perspektif 3D editorial, parallax ringan, dan broadcast lower-third |
| [`audio-aac-lipsync.md`](skills/naltech-motion-skills/rules/audio-aac-lipsync.md) | `OfflineAudioContext` 48kHz, chunking `1024`-sample AAC, ekstraksi RMS lip-sync, `.WAV` & `.SRT` |
| [`browser-webcodecs-mp4.md`](skills/naltech-motion-skills/rules/browser-webcodecs-mp4.md) | Encoding H.264 AVC lokal di browser + fallback otomatis WebM `MediaRecorder` |
| [`visual-qa-checklist.md`](skills/naltech-motion-skills/rules/visual-qa-checklist.md) | Checklist inspeksi keyframe (`1s`, `50%`, `85%`) & verifikasi stream video/audio |

---

## Panduan Belajar untuk Pemula (Belum Pernah Ngoding? Mulai di Sini)

Tenang, kamu **tidak harus jago ngoding** untuk belajar dan menghasilkan video dari skill ini. Kamu tidak menulis kode dari nol — yang menulis dan memperbaiki kode adalah **AI Agent**, kamu cukup mengarahkan pakai bahasa Indonesia biasa.

### Pilih Level Belajarmu (Urut dari Paling Santai)

| Level | Target Belajar | Yang Perlu Dilakukan |
|---|---|---|
| **Level 1 · Tanpa Terminal (2 Menit)** | Paham konsep dasar: teks & JSON berubah jadi animasi + audio di browser | Download/clone repo, klik dua kali [`examples/demo-motion-starter.html`](examples/demo-motion-starter.html) di Chrome/Edge, atau langsung coba versi web siap klik di [animasi.naltech.web.id](https://animasi.naltech.web.id). |
| **Level 2 · Latihan Video Pertama (5 Menit)** | Bisa menyuruh AI membuat 1 video `.mp4` utuh dari 1 kalimat topik | Pasang Node.js + FFmpeg, jalankan `npx skills add zainalsalamun/naltech-motion-skills`, lalu pakai **Prompt #0 (Mode Anti-Puyeng)** di bawah. |
| **Level 3 · Paham Dapur & Oprek Desain** | Mengerti aturan anti-AI-slop, timing beat, lip-sync, dan berani ubah-ubah template | Baca 1 file contoh di [`examples/`](examples/) (`.json`), lalu baca aturan singkat di [`rules/anti-ai-slop.md`](skills/naltech-motion-skills/rules/anti-ai-slop.md) dan [`rules/idea-to-script.md`](skills/naltech-motion-skills/rules/idea-to-script.md). |

### Kamus Mini untuk Pemula (Biar Nggak Bingung Istilah)
- **Terminal / Command Prompt:** Aplikasi teks untuk menjalankan perintah install (di Mac bernama *Terminal*, di Windows gunakan *PowerShell* atau *Command Prompt*).
- **Node.js (`npx`):** Mesin kecil agar komputer bisa menjalankan perintah `npx skills add ...` dan tools animasi berbasis JavaScript/Remotion. Download resmi di [nodejs.org](https://nodejs.org) (pilih tombol **LTS**).
- **FFmpeg:** Alat gratis di balik layar yang dipakai AI untuk menggabungkan gambar frame + suara menjadi file `.mp4`.
- **AI Coding Agent:** Asisten AI yang bisa membuka folder dan menjalankan render untukmu (seperti **Antigravity IDE**, **Cursor**, **Claude Code**, atau **OpenAI Codex**).
- **Folder `./out/`:** Folder otomatis di dalam proyekmu tempat file hasil akhir `.mp4` disimpan.

### Tips Pemula Kalau Muncul Error di Terminal
Kalau tiba-tiba muncul tulisan merah (*error*) saat mencoba render, **jangan dihapus atau ngulang dari nol**. Cukup copy pesan error-nya ke chat AI agent dan ketik:
```text
Muncul error ini saat render: "[paste pesan error di sini]".
Tolong cek penyebabnya, perbaiki langsung, dan coba render ulang ke ./out/video-jadi.mp4.
```

---

## Tutorial Lengkap: Dari Nol Sampai Jadi `.MP4`

Ikuti 4 langkah ini kalau baru pertama kali pakai skill ini supaya hasilnya langsung keluar berupa **file `.mp4` bersuara**, bukan sekadar potongan kode.

### Prasyarat Minimal di Komputer
- **Coding AI Agent** yang terpasang (pilih salah satu: Claude Code, OpenAI Codex, Antigravity IDE, atau Cursor).
- **Node.js `>= 18`** (untuk perintah `npx skills` dan/atau Remotion).
- **FFmpeg** di terminal (`brew install ffmpeg` di macOS, atau `winget install Gyan.FFmpeg` di Windows) — dibutuhkan kalau ingin AI agent langsung merender video `.mp4` lokal + audio `48kHz`.
- *(Opsional untuk mode tanpa render terminal)*: Browser Chrome/Edge terbaru jika hanya ingin pakai export `.mp4` langsung dari HTML Canvas (`WebCodecs`).

### Langkah 1 — Buat Folder Proyek & Pasang Skill
```bash
mkdir proyek-video-saya && cd proyek-video-saya
npx skills add zainalsalamun/naltech-motion-skills
```
*(Kalau pakai file audio sendiri seperti potongan rekaman podcast, salin juga file `audio.mp3` / `audio.wav` ke dalam folder `proyek-video-saya/` tersebut.)*

### Langkah 2 — Buka Coding AI Agent di Folder Itu
Buka folder `proyek-video-saya/` lewat salah satu agent favoritmu:
- **Claude Code:** jalankan `claude` di terminal folder tersebut.
- **OpenAI Codex:** jalankan `codex` di terminal folder tersebut.
- **Cursor / Antigravity IDE:** *Open Folder* `proyek-video-saya`, lalu buka panel Chat/Agent.

### Langkah 3 — Copas Salah Satu Prompt Siap Pakai di Bawah
Ganti bagian di dalam tanda `[KURUNG_SIKU]` sesuai kebutuhanmu, lalu kirim ke agent.

Agent akan otomatis:
1. Membaca `SKILL.md` + `rules/anti-ai-slop.md` + rule format video yang dipilih.
2. Menyiapkan audio voiceover/BGM/SFX `48kHz` (atau membaca file `.mp3`/`.wav` milikmu).
3. Membuat kode animasi deterministik (`30fps`) sekaligus **merender hasil akhirnya ke `./out/<nama>.mp4`**.
4. Mengecek 3 frame kunci (awal, tengah, akhir) agar tidak ada teks terpotong sebelum bilang selesai.

### Langkah 4 — Cek Hasil & Minta Revisi Cepat
File videomu ada di folder `./out/`. Kalau ada bagian yang kurang pas, kamu tidak perlu ngoding manual — cukup suruh agent revisi per detik:
```text
Di out/video.mp4 bagian detik 0:06 teks judulnya terlalu panjang dan nabrak badge.
Persingkat jadi maksimal 6 kata, tambah jeda 0.3 detik sebelum pindah scene,
lalu render ulang ke out/video-v2.mp4.
```

---

## Prompt Siap Pakai (Tinggal Copas)

Setiap prompt di bawah sudah dirancang mengikuti standar **Anti-AI-Slop** dan memaksa agent mengeluarkan file `.mp4` siap upload.

### 0. Mode Anti-Puyeng: Buntu Ide Cerita & Prompt? (Cukup 1 Kalimat Topik!)
> Cocok kalau kamu benar-benar belum punya naskah, belum tahu formatnya, dan tidak mau pusing merangkai prompt panjang atau takut gagal.

```text
Pakai skill naltech-motion-skills (wajib baca rules/idea-to-script.md dan rules/anti-ai-slop.md).
Saya belum punya naskah atau konsep. Topik mentah saya cuma ini: "[tulis 1 kalimat topikmu, misal: kenapa gaji freelancer sering cepat habis]".

Tolong kerjakan otomatis dari nol sampai jadi video MP4:
1. Buatkan 3 sudut ide cerita singkat (Hook Kontra, Komedi 2 Host, dan Explainer Metrik), lalu langsung PILIHKAN 1 yang paling kuat dan cocok.
2. Pecah jadi naskah padat maksimal 10 kata per ketukan (bahasa natural, nol kalimat template AI) dan kunci durasi audio voiceover/BGM/SFX 48kHz terlebih dahulu supaya tidak gacha/meleset.
3. Render langsung menjadi "./out/video-jadi.mp4" (9:16, 30fps) dan cek 3 frame kuncinya sebelum selesai.
```
*(Kalau ingin memilih idenya dulu sebelum dirender, ganti langkah 1 menjadi: "Tampilkan 3 ide ceritanya dulu dalam 3 kalimat, tunggu saya pilih nomor 1/2/3 sebelum render ke MP4".)*

### 1. Kartun Podcast 9:16 — Gaya Storybook Editorial V2 (Pakai File Audio Sendiri)
> Cocok kalau kamu sudah punya potongan audio podcast (`podcast.mp3` / `podcast.wav`) di folder proyek dan ingin karakter kartun detail bergaya editorial (duduk di meja studio + cutaway full-body).

```text
Pakai skill naltech-motion-skills (wajib baca rules/cartoon-character-rig-v2.md, rules/cartoon-podcast-9x16.md, dan rules/anti-ai-slop.md).
Buatkan video Kartun Podcast 9:16 (1080x1920, 30fps) dari file audio lokal "./[podcast.mp3]".

Detail karakter & gaya (Rig V2 Storybook Editorial):
- 2–3 karakter kartun di meja podcast krem hangat: Host ([topi krem terbalik, hoodie merah]) dan Tamu ([kacamata kotak, jaket cokelat kerah suede + kaos putih / polo bergaris]).
- Pakai mata almond ekspresif dengan arah lirikan antar pembicara, gesture tangan 4 jari (menunjuk, kucek mata, tutup mulut ketawa), serta efek komik (gloom, sweatdrop, bintang pusing, Zzz).
- Aktifkan Zero-Swap Lip-Sync + Silent-Mouth Lock dari RMS envelope audio asli (hanya pembicara aktif yang mulutnya bergerak; pendengar tetap diam/tersenyum).
- Masuk ke adegan cutaway full-body full-bleed (tanpa kotak border putih, kaki rapi di atas y=1295px) dengan stamp headline miring 1–3 kata di atas dan properti vektor kustom.
- Tambahkan caption kata-per-kata di safe-zone TikTok/Reels (y: 1330-1560), Frame-0 cover thumbnail, dan handle "@[username_kamu]".
- Render sampai selesai menjadi "./out/kartun-podcast.mp4" (H.264 + AAC 48kHz + faststart), cek 0 decode error, lalu periksa frame 0, awal, tengah, dan akhir.
```

### 2. Kartun Podcast 9:16 (Tanpa Rekaman — Auto Voiceover)
> Cocok kalau tidak punya rekaman suara dan ingin agent buatkan naskah + TTS otomatis.

```text
Pakai skill naltech-motion-skills.
Buatkan video edukasi/komedi Kartun Podcast 9:16 berdurasi [15] detik tentang "[kesalahan freelancer pemula saat bikin kontrak]".

Instruksi lengkap:
- Tulis dialog singkat 2 karakter (Host & Tamu, maksimal 10 kata per ketukan, bahasa Indonesia santai & natural tanpa kalimat AI).
- Buat file audio voiceover terlebih dahulu (pakai TTS lokal seperti edge-tts atau audio narasi yang tersedia) + campur BGM tipis (gain 0.14) dan SFX whoosh/pop di tiap pergantian beat (48kHz stereo).
- Sinkronkan gerakan mulut karakter dengan audio voiceover tersebut, tambah 2 ilustrasi properti komik, dan caption sorotan kata.
- Terapkan rules/anti-ai-slop.md, export langsung jadi "./out/podcast-auto.mp4", lalu verifikasi stream video + audio dan cek keyframe visualnya.
```

### 3. Kinetic Motion Promo 9:16 (Swiss Editorial Anti-Slop)
> Cocok untuk promo produk digital, event, atau konten edukasi cepat bergaya majalah modern.

```text
Pakai skill naltech-motion-skills.
Buatkan video promo Kinetic Typography 9:16 berdurasi [12] detik untuk "[Template Keuangan UMKM]".

Spesifikasi desain & gerak:
- Palet Swiss Editorial Paper (#F6F5F0 ivory, kartu #FFFFFF, teks utama #0D1117, aksen cobalt #0A58DE) — dilarang keras pakai gradasi neon cyan/ungu atau tampilan slide PowerPoint.
- Susun 4 beat berirama: Hook headline (masked reveal) -> Counter metrik ([2 jam -> 5 menit]) -> 3 poin fitur berurutan -> Promo Price Plate (harga coret [Rp99.000] jadi [Rp29.000] + CTA "[Link di Bio]").
- Pakai eased motion (easeOutExpo / easeOutBack) + micro-drift agar frame selalu terasa hidup.
- Tambahkan audio voiceover / BGM ritmis + SFX transisi 48kHz, lalu render ke "./out/promo-kinetic.mp4" dan lakukan visual QA checklist.
```

### 4. Explainer 3D Editorial (16:9 YouTube atau 9:16 Reels)
> Cocok untuk berita teknologi, bedah kasus, atau penjelasan konsep kompleks dengan panggung 3D.

```text
Pakai skill naltech-motion-skills.
Buatkan video Explainer 3D Editorial rasio [16:9 / 9:16] berdurasi [20] detik tentang "[Kenapa Render Video Lokal WebCodecs Lebih Hemat dari Cloud GPU]".

Struktur adegan:
- Scene 1 (Monolith 3D): Masalah utama dengan metrik pembuka besar di atas panggung perspektif gelap Obsidian (#0D1117).
- Scene 2 (Timeline 3D): 3 langkah solusi ([01 Audio First], [02 Frame Render], [03 Muxing MP4]) masuk bertahap dengan parallax kamera halus.
- Scene 3 (Compare 2 Sisi): Perbandingan langsung "[Cloud Render: Antre & Berbayar]" vs "[WebCodecs Lokal: Instan & Rp0]".
- Wajib sertakan broadcast lower-third di tiap scene, voiceover + SFX bass/whoosh 48kHz, dan watermark "@[username_kamu]".
- Render final menjadi "./out/explainer-3d.mp4" dan cek 3 keyframe hasil render.
```

### 5. SaaS / App Launch Demo 9:16 (Terminal + Metrik)
> Cocok untuk pamer proyek coding, CLI tool, atau peluncuran aplikasi web.

```text
Pakai skill naltech-motion-skills.
Buatkan video SaaS Product Launch 9:16 berdurasi [14] detik untuk memperkenalkan "[NamaApp — Deskripsi singkat 1 kalimat]".

Alur visual:
- Hook pembuka dengan palet Obsidian Newsroom (#0D1117 + surface #161B22 + aksen #0A58DE), nol neon glow berlebihan.
- Simulasi terminal / kode dengan animasi mengetik perintah "[npx nama-command]" lalu transisi ke UI preview dengan kursor mengeklik tombol aksi utama.
- Tampilkan lonjakan angka metrik tabular ("[Latency 184 ms -> 41 ms]" atau "[Skor 28% -> 92%]") dan tutup dengan kartu CTA domain/GitHub repo.
- Mix dengan BGM modern + SFX click/chime 48kHz, render tuntas ke "./out/launch-demo.mp4", lalu jalankan audit visual QA.
```

> Lihat juga referensi struktur data JSON dan starter HTML di folder [`examples/`](examples/) ([`demo-motion-starter.html`](examples/demo-motion-starter.html), [`kartun-podcast-episode.json`](examples/kartun-podcast-episode.json), [`motion-promo-brief.json`](examples/motion-promo-brief.json), dan [`explainer-3d-storyboard.json`](examples/explainer-3d-storyboard.json)).

---

## Kit untuk proyek khusus

Sudah bekerja dengan coding agent? Pilih sesuai hasil yang kamu butuhkan. Ketiga kit ini dijual terpisah dari Studio Pro dan berisi alat produksi, bukan jasa pembuatan video.

- **AI Podcast Cartoon Animator · Rp39.000** — Ubah audio podcast menjadi kartun vertikal dengan karakter kustom dan lip-sync. [Lynk](https://lynk.id/zainalsalamun/o1050rmp1dmg) · [Clicky](https://clicky.id/zainalsalamun/ai-podcast-cartoon-animator-skill-agent-rig-animasi-916-custom-karakter)
- **Kartun 3D & Berita Tech 3D · Rp55.000** — Buat cerita diorama atau penjelasan teknologi dalam format 3D. [Lynk](https://lynk.id/zainalsalamun/2m7ly0zxyo6g) · [Clicky](https://clicky.id/zainalsalamun/paket-video-3d-explainer-kartun-diorama-threejs-remotion)
- **Remotion Motion Pro · Rp55.000** — Mulai dari empat template TSX, cek proyek dengan linter dan tambahkan efek suara. [Lynk](https://lynk.id/zainalsalamun/j46d6yy5nj0k) · [Clicky](https://clicky.id/zainalsalamun/remotion-motion-pro-agency-skill-linter-4-template-sfx-engine)

Harga mengikuti halaman produk saat checkout.
- **Katalog Kit & Produk Digital Naltech Lainnya (CV ATS, AI Clipper, Source Code):** [https://lynk.id/zainalsalamun](https://lynk.id/zainalsalamun)
- **Butuh Jasa Pembuatan Video Animasi / Custom App untuk Brand?** Hubungi via Instagram/Threads `@zainal.salamun` / `@naltech.ai`.

---

## Lisensi

Dirilis bebas di bawah lisensi [MIT](LICENSE). Silakan pakai, modifikasi, atau jadikan referensi untuk proyek pribadi maupun komersial.
