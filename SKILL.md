---
name: sakusains-global-production-audio-media
version: 3.1.0
description: Mandatory global SakuSains production skill v3.1.0. Unifies the audited old and new skill stack (see skill-registry.md), scientific research discipline, storytelling, upgraded 2D/3D/hybrid cinematography, deterministic Remotion + Three.js + GSAP + Lottie-web architecture, licensed real media & Freesound audio workflows, ElevenLabs V4 manual narration, 45 FPS VPS CPU-safe rendering, QA gates, Obsidian episode memory, and mandatory final video upload to OwsCDN with README registration.
---

# SakuSains Global Production Skill (v3.1.0)

> **Status:** Standar Global Aktif (ditingkatkan dari `2.0.0` berdasarkan evaluasi Video 001–010 dan audit 36 repositori GitHub unik).
> **Registri Skill Lengkap:** Lihat [skill-registry.md](skill-registry.md).
> **Dokumen Pendamping Wajib:** [Brand.md](Brand.md), [Saku.md](Saku.md), [ALUR.md](ALUR.md), [production-guide.md](production-guide.md), dan [EFFECTSOUND.md](EFFECTSOUND.md) (`v2.0.0`).

---

## 1. Aktivasi & Pembacaan Wajib Sebelum Setiap Episode

Sebelum melakukan riset, naskah, storyboard, kode animasi, sourcing media/audio, mixing, atau rendering episode apa pun, agent wajib membaca:
1. `Brand.md` (identitas & nilai komunikasi SakuSains)
2. `Saku.md` (spesifikasi permanen maskot Saku; *Identity First, Scene Second*, dilarang `flipX`)
3. `ALUR.md` (7-beat storytelling, tagline penutup wajib terucap, standar SFX terdengar jelas)
4. `production-guide.md` (pipeline, subtitle lower-middle, publikasi 6 platform, CPU-safe VPS render)
5. `EFFECTSOUND.md` v2.0.0 (segmentasi audio, ducking, automation, spectrogram/loudness QA, atribusi)
6. `SKILL.md` v3.1.0 (dokumen ini) dan `skill-registry.md`
7. Seluruh catatan relevan dari episode sebelumnya (Obsidian memory di `videos/video-XXX/memory.md` + `memory/`).

Dilarang mengklaim suatu skill, API, aset, atau tool telah dipakai jika belum benar-benar digunakan dan dibuktikan pada artefak episode.

---

## 2. Arsitektur Tool & Pembagian Tanggung Jawab (Anti-Konflik)

Setiap teknologi memiliki **satu tanggung jawab jelas**. Jangan menumpuk dua library untuk mengerjakan animasi yang sama pada satu elemen.

| Teknologi | Tanggung Jawab Utama | Aturan Deterministik |
|---|---|---|
| **Remotion (`4.0.240`)** | Timeline master, frame timing (`45 FPS`), komposisi, audio track, rendering MP4 | Semua state visual adalah fungsi murni dari `useCurrentFrame()` |
| **Three.js (`@remotion/three`)** | Visual 3D ilmiah, PBR material, IBL (`RoomEnvironment`), shadow, depth fog, particles, `InstancedMesh` | Kamera, shader/uniform, dan gerak dikunci ke frame Remotion; `near/far` ketat; anti z-fighting |
| **GSAP (`gsap`)** | Easing curves (`gsap.parseEase`) & choreography helper untuk diagram/typography 2D | **Tanpa** timer/RAF bebas; hanya dipanggil sebagai fungsi interpolasi murni `ease(t)` |
| **Lottie-web (`lottie-web`)** | Aksen vektor JSON ringan (mis. gelembung, ring transisi) | Renderer SVG, `autoplay: false`, `loop: false`, di-scrub via `goToAndStop(localFrame, true)` dengan import JSON statis |
| **Motion (`motiondivision/motion`)** | Evaluasi UI web / overlay interaktif di luar render pipeline utama | Tidak dicampur dengan GSAP pada elemen render yang sama |
| **p5.js / Algorithmic Art** | Referensi pola partikel & flow-field ber-seed (`anthropics-algorithmic-art`) | Diaplikasikan bila benar-benar menambah kejelasan visual |
| **Blender** | Standar lookdev, PBR, topology, dan baking aset 3D (`blender-skills`) | Binary `blender` tidak terpasang di VPS; digunakan sebagai standar lookdev Three.js atau pra-produksi lokal |
| **FFmpeg / FFprobe (`6.1+`)** | Pengolahan audio, `silencedetect`, mixing, `ebur128`, `showspectrumpic`, remux BT.709, QA | Selalu batasi `-threads 2` pada VPS 4-core agar layanan lain tetap stabil |
| **OpenFilm / fframes / gflow-cli** | Evaluasi masa depan (tidak menggantikan Remotion saat ini) | Gunakan `gflow-cli` hanya jika akun, autentikasi, kuota, dan biaya disetujui pemilik proyek |

---

## 3. Standar Riset Ilmiah & Verifikasi Fakta

Karena `Imbad0202/academic-research-skills` berlisensi **CC BY-NC 4.0**, SakuSains menerapkan praktik riset akademik independen:
1. Prioritaskan sumber primer/akademik: PubChem/NCBI/PubMed, IUPAC Gold Book, OpenStax/LibreTexts, buku teks kimia/fisika/biologi standar (dengan DOI/ISBN/URL).
2. Verifikasi setiap klaim kunci melalui minimal dua sumber kredibel.
3. Catat di `videos/video-XXX/research.md`: judul, penulis/organisasi, DOI/URL, **tanggal akses**, dan klaim spesifik yang didukung.
4. **Pisahkan dengan tegas** antara: (a) Fakta Ilmiah Mapan, (b) Analogi Edukatif, dan (c) Penyederhanaan Visual.
5. Jangan menulis angka, statistik, atau mekanisme yang tidak didukung sumber (`anti-slop` R-17, R-36).

---

## 4. Standar Storytelling & Struktur Episode

Mengikuti `ALUR.md` dan `claude-animated-shorts` / `claude-shorts`:
1. **Hook Nyata (0–5/6 detik):** Langsung tampilkan masalah sehari-hari yang akrab lewat footage/aksi fisik nyata, tanpa intro logo.
2. **Pertanyaan Pemicu / Kontras:** Munculkan rasa ingin tahu yang spesifik.
3. **Kehadiran Saku yang Bermakna:** Saku tampil hanya ketika membantu menjelaskan cerita (tidak wajib di semua adegan), tanpa `flipX`.
4. **Penjelasan Bertahap (Makro -> Mikro -> Mekanisme):** Satu ide utama per shot, mudah diikuti orang awam.
5. **Visual yang Membantu Memahami:** Setiap transisi menjaga kontinuitas ruang (*one-thread visual journey*, `motion-graphics`).
6. **Payoff & Koreksi Mitos:** Jawab pertanyaan awal secara memuaskan dan luruskan miskonsepsi populer.
7. **Penutup & Tagline Wajib Terucap:** `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!` di akhir `voice.txt` (~115–124 kata total untuk target `50–55s`, maksimal ketat `57.0s` / `2.565 frame @ 45 FPS`).

---

## 5. Standar Animasi 2D (Upgrade v3.0.0)

Menggabungkan `motion-design-skill`, `naltech-motion-skills`, `claude-animation-skills`, `gsap-skills`, `taste-skill`, dan `anthropics-canvas-design`:
- **3 Pilar Motion:** Setiap animasi harus punya *Emotional Intent*, *Visual Narrative* (Setup -> Action -> Resolution), dan *Motion Craft* (Primary + Secondary + Ambient layers).
- **Character Animation Saku:** Sendi bahu + siku artikulasi 2 segmen, anticipation & follow-through, secondary coat motion, kedipan deterministik **6 frame pada 45 FPS (~133 ms)**, ekspresi wajah variatif (`smile`, `curious`, `explain`, `amazed`), **5 jari jelas**, palet solid 100% sesuai `Saku.md`, **dilarang `flipX`**.
- **Motion Graphics & Diagram Ilmiah:** Gantikan kotak statis monoton dengan:
  - Animated SVG leader callouts (`stroke-dashoffset` draw-on).
  - Diagram ilmiah bergerak (mis. dipol polar/nonpolar, anatomi molekul, perbandingan sebelum-sesudah).
  - Kinetic typography dengan easing GSAP yang konsisten (Signature Easing).
  - Aksen partikel / Lottie SVG deterministik yang mendukung narasi.
- **Anti-Slop Gate:** Dilarang `Fade Up + Scale + Bounce + Glow` serentak tanpa tujuan; dilarang em-dash (`—`) pada teks/subtitle; setiap keputusan warna/layout/tipografi memiliki alasan 1 baris (`R-31`).

---

## 6. Standar Animasi 3D, Material, & Pencahayaan (Upgrade v3.0.0)

Menggabungkan `open-3d-skills`, `blender-skills` (lookdev principles), dan `OpenAEC-Foundation`:
- **Resolusi 3D Tinggi (Benchmark First):** Prioritaskan `<ThreeCanvas width={1080} height={1920} dpr={1}>` native; jika VPS `swangle` melebihi budget waktu/RAM, gunakan `720×1280` scaled `1.5×` (tetap jauh lebih tajam daripada `540×960` Video 010) dan catat benchmark jujur di `qa-report.md`.
- **Pencahayaan & Refleksi PBR:** Gunakan `RoomEnvironment` PMREM (IBL prosedural yang di-memoize sekali) + key/fill/rim/hemisphere lighting + `ACESFilmicToneMapping` + depth fog senada background.
- **Tekstur Prosedural & Geometri:** Gunakan `CanvasTexture` deterministik untuk roughness/bump/normal (kulit mikro, riak minyak, kaustik air), geometri molekul berlandaskan struktur nyata (bukan bola acak dekoratif), dan `InstancedMesh` untuk swarm partikel/molekul.
- **Stabilitas Scene Graph:** `near: 0.12`, `far: 65`, `depthWrite={false}` pada lapisan transparan yang sesuai, jarak aman antar permukaan coplanar untuk mencegah z-fighting.
- **Fisika Gerak:** Gerakan mempertimbangkan massa, inersia, perlambatan fluida, shear aliran air, dan interaksi kontak yang masuk akal.

---

## 7. Standar Cinematography & Integrasi Hybrid (2D + 3D + Footage)

- Wajib menyusun **`shotlist.md`** sebelum implementasi animasi, berisi: rentang frame, posisi awal/akhir kamera, look-at, FOV, tipe gerakan (dolly in/out, orbit, tracking, push-in, pull-back, match cut), fokus, objek bergerak, transisi, dan sinkronisasi audio.
- **Hindari kamera statis** (`>= 12 frame` diam = *frozen span* di `short_qa.py`): gunakan creeping push-in halus (`>= 0.15%/frame` atau orbit lembut) yang termotivasi narasi.
- **Integrasi Footage Nyata Bermakna:** Footage dari sumber berlisensi (Pixabay/Wikimedia) dipakai sebagai jangkar dunia nyata (bukan dekorasi tempel) dengan **jembatan transisi** menuju visual 3D mikroskopis lalu kembali ke dunia nyata.

---

## 8. Standar Teknis Video, VPS CPU-Safe & Subtitle

| Spesifikasi | Standar Global SakuSains v3.0.0 |
|---|---|
| Resolusi & Rasio | `1080 × 1920` (vertikal `9:16`) |
| Frame Rate | **`45 FPS` native** (seluruh easing, blink, motion, dan kamera dikalibrasi 45 FPS) |
| Durasi Target / Maksimum | `50–55 detik` (maksimum ketat `57 detik` / `2.565 frame`) |
| Format & Video Codec | `MP4`, `H.264 / AVC`, Profile `High`, Level `4.0`, `CRF 16`, `yuv420p`, **`BT.709`**, `+faststart` |
| Audio Codec | `AAC LC`, `48 kHz`, `Stereo` (`2ch`), target **`-16.0 ± 0.5 LUFS`**, True Peak **`<= -1.0 dBTP`** |
| Subtitle Safe Zone | Lower-middle `bottom: 420px`, margin kiri-kanan `84px`, maks `2 baris`, kontras WCAG AA, acuan `https://cdn.owens.my.id/xmhE0imh.jpg` |
| Render VPS CPU-Safe | `systemd-run` cgroup v2 (`CPUQuota=180%`, `MemoryHigh=1800M`, `MemoryMax=2600M`, `Nice=19`, `IOSchedulingClass=idle`, `KillMode=control-group`), `--concurrency=1`, chunk resumable, `ffmpeg -threads 2`, nol `chrome-headless-shell` tersisa |

---

## 9. Standar Audio, Lisensi Aset & Keamanan

- Ikuti [EFFECTSOUND.md](EFFECTSOUND.md) (`v2.0.0`) sepenuhnya.
- Narasi memakai workflow **ElevenLabs V4 manual** (`voice.txt` + `voice-direction.md`). Apabila MP3 final belum diunggah, selesaikan Tahap 1 (preview bed Freesound multi-layer ter-master) dan tandai secara eksplisit Tahap 2 menunggu file MP3 pemilik proyek.
- **Lisensi Aset Ketat:** Hanya CC0, CC BY (dengan atribusi lengkap), atau Pixabay Content License. **Dilarang** CC BY-NC, watermark, branding pihak ketiga, atau secret/API key di Git/log/Markdown.
- Seluruh API key (`.env` di luar repository Git) hanya dibaca server-side saat pencarian aset dan tidak pernah dicetak ke stdout/dokumen.

---

## 10. Standar QA, Dokumentasi Output & Memori Obsidian

### Wajib di Setiap Folder `videos/video-XXX/`
1. `research.md` & `visual-research.md`
2. `storyboard.md` & `shotlist.md`
3. `voice.txt` & `voice-direction.md`
4. `audio-cues.md` & `audio-mix-report.md`
5. `asset-register.md`
6. `skill-audit.md` (matriks jujur setiap skill + bukti penerapan)
7. `qa-report.md` (15 poin audit + hasil inspeksi still + contact sheet + `ffprobe` + `short_qa.py`)
8. `production-report.md`
9. `publishing-kit.md` & `captionandtag.md` (6 platform, hashtag huruf kecil, nol em-dash)
10. `README.md`, `shots.json`, serta Obsidian memory (`memory.md`, `memory/production-memory.md`, `memory/deliverables.base`, `memory/production-map.canvas`).

### Quality Gate Wajib Sebelum Final Delivery
1. `npm run typecheck` (`0 errors`) & audit komentar `src/` (`0` AI-slop comments).
2. Audit em-dash (`—` = `0` pada `voice.txt`, `src/`, `publishing-kit.md`, `captionandtag.md`).
3. Render & **inspeksi visual langsung** still lintas seluruh shot + transisi (cek Saku, subtitle, clipping, z-fighting, material, framing).
4. Render MP4 (`preview` terlebih dahulu, baru `final` setelah audio ElevenLabs V4 terintegrasi), verifikasi `short_qa.py` (`0` black, `0` white, `0` frozen `>= 12f`), inspeksi `qa/sheet_*.jpg`, verifikasi `ffprobe` (`BT.709`, `yuv420p`, `High L4.0`, `45 FPS`, `48 kHz`), dan inspeksi spectrogram audio.
5. Update Obsidian memory & commit Git terpisah yang bersih (tanpa `git reset --hard`, `git clean -fd`, atau force push).
6. **Upload Video Final ke OwsCDN & Registrasi README (WAJIB):** Upload file MP4 final yang sudah lolos QA ke OwsCDN (`https://cdn.owens.my.id/api.php`, `expire=never`), verifikasi `HTTP 200` + `Content-Length` cocok byte-per-byte dengan `curl -fsSI`, lalu catat URL terverifikasi di root `README.md` (`## Daftar Video Final (CDN)`), `videos/video-XXX/README.md`, `qa-report.md`, dan Obsidian `memory.md` sebelum episode dinyatakan selesai.

---

## 11. Standar Wajib Upload Video Final ke OwsCDN & Registrasi README

> **Aturan Permanen (Wajib di Akhir Setiap Produksi Video Final):**
> Setiap episode SakuSains yang telah lolos final QA **wajib diunggah ke OwsCDN (`https://cdn.owens.my.id/api.php`)** dengan `expire=never` pada tahap akhir produksi. URL CDN yang telah diverifikasi (`HTTP 200` dan `Content-Length` cocok) wajib dicatat di:
> 1. Root `README.md` pada tabel `## Daftar Video Final (CDN)`
> 2. `videos/video-XXX/README.md`
> 3. `videos/video-XXX/qa-report.md`
> 4. Obsidian memory `videos/video-XXX/memory.md` (dan `memory/production-memory.md`)

### Aturan Keamanan OwsCDN
- Simpan respons JSON mentah hasil upload (yang memuat `deleteToken` per-file) **hanya secara lokal** di dalam folder ter-gitignore `videos/video-XXX/output/owscdn-upload.json` dengan izin `chmod 600`.
- Simpan cookie identitas lokal (jika dipakai) di luar repository Git (mis. `/root/.owscdn-cookies`, `chmod 600`).
- **DILARANG** mencetak `deleteToken` atau isi cookie ke log/stdout, dan **DILARANG** melakukan commit `deleteToken`, cookie, atau secret apa pun ke Git maupun Markdown.
- Jangan pernah mengklaim upload berhasil sebelum memverifikasi respons JSON API dan menjalankan pengecekan `HEAD` (`HTTP 200` + `Content-Length` sesuai ukuran file lokal).

### Referensi API OwsCDN (JavaScript)

```javascript
const OWSCDN_API = 'https://cdn.owens.my.id/api.php';
// Catatan: credentials:'include' di bawah hanya relevan kalau script ini dijalankan dari
// halaman di domain YANG SAMA dengan OWSCDN_API (endpoint tidak mengirim header CORS).
// Untuk integrasi dari website lain, panggil fungsi-fungsi ini dari backend kamu sendiri.

// Upload satu atau beberapa file privat. expire: 'never' | '1h' | '6h' | '1d' | '3d' | '7d' | '30d'
// Endpoint ini hanya untuk upload privat. Upload file publik tidak didukung lewat
// integrasi luar — hanya tersedia dari halaman OwsCDN ini sendiri.
async function uploadFile(files, { expire = 'never' } = {}) {
  const fd = new FormData();
  fd.append('action', 'upload');
  fd.append('expire', expire);
  for (const file of files) fd.append('files[]', file);

  const res = await fetch(OWSCDN_API, {
    method: 'POST',
    credentials: 'include',
    body: fd
  });
  return res.json();
}

// Ambil daftar semua file milik identitas browser ini
async function listFiles() {
  const res = await fetch(`${OWSCDN_API}?action=list`, {
    credentials: 'include'
  });
  return res.json();
}

// Hapus file: cukup key + deleteToken, TIDAK butuh cookie/session sama sekali.
// deleteToken adalah rahasia per-file (dikembalikan hanya ke pengunggah lewat respons
// uploadFile()/listFiles(), tidak pernah muncul di ?action=public_list). Karena tidak
// bergantung cookie, fungsi ini aman dipanggil dari BACKEND kamu sendiri kalau OwsCDN
// diintegrasikan ke website lain — tinggal simpan key+deleteToken tiap upload di database
// kamu. Catatan: panggilan langsung dari browser di domain lain akan ditolak (403) sebagai
// proteksi CSRF; untuk integrasi lintas-domain, panggil endpoint ini dari server kamu.
async function deleteFile(key, deleteToken) {
  const res = await fetch(`${OWSCDN_API}?action=delete`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'key=' + encodeURIComponent(key) + '&token=' + encodeURIComponent(deleteToken)
  });
  return res.json();
}

// Cek info penggunaan ruang penyimpanan
async function getStorageInfo() {
  const res = await fetch(`${OWSCDN_API}?action=storage`, {
    credentials: 'include'
  });
  return res.json();
}

// --- Contoh pemakaian ---
// const input = document.querySelector('input[type=file]');
// uploadFile(input.files, { expire: '7d' })
//   .then(res => console.log(res.uploaded)); // tiap item punya { key, deleteToken, url, ... }
// listFiles().then(res => console.log(res.files)); // file milik sendiri juga menyertakan deleteToken
// deleteFile('nama_key_file.jpg', 'deleteToken_dari_respons_upload_atau_list').then(res => console.log(res));
```

### Perintah Server-Side (`curl`) & Verifikasi Live

```bash
# 1. Upload video final MP4 dari VPS/backend (simpan respons berisi deleteToken di output/ yang ter-gitignore)
umask 077
curl -fsSL -X POST "https://cdn.owens.my.id/api.php" \
  -b /root/.owscdn-cookies -c /root/.owscdn-cookies \
  -F "action=upload" \
  -F "expire=never" \
  -F "files[]=@videos/video-XXX/output/<nama-video-final>.mp4" \
  -o videos/video-XXX/output/owscdn-upload.json
chmod 600 videos/video-XXX/output/owscdn-upload.json

# 2. Verifikasi URL CDN publik (harus HTTP 200 dan Content-Length sama persis dengan ukuran file lokal)
curl -fsSI "<VERIFIED_CDN_URL>"
```

### Format Baris Wajib di Root `README.md` (`## Daftar Video Final (CDN)`)

```markdown
| Video XXX | <Judul Episode> | <Durasi> detik | 1080 x 1920 (45 FPS) | <VERIFIED_CDN_URL> |
```
