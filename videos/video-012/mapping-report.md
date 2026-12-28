---
title: "Mapping Report & Complete Markdown Inventory: SakuSains Video 012"
date: 2026-12-28
tags:
  - sakusains
  - video-012
  - mapping
  - audit
status: gate-1-complete
---

# Laporan Pemetaan Proyek & Inventarisasi Markdown: Video 012

> **Status:** Gerbang 1 (Pemetaan, Audit, Riset, Blueprint, dan `voice.txt`). Tidak ada source code animasi final, instalasi paket, unduhan media/SFX, atau rendering yang dijalankan pada tahap ini.

---

## 1. Identitas Repository, Git State, & Lokasi Obsidian

| Atribut | Nilai Terverifikasi |
|---|---|
| **Path Repository Lokal** | `/root/sakusains/SakuSains` |
| **Remote `origin`** | `https://github.com/akaanakbaik/SakuSains.git` (fetch & push) |
| **Branch Aktif** | `main` |
| **Commit Terakhir (Baseline)** | `f954c908be84f8c9b42f95edb5adde471bd31e43` (`feat(video-011): upload final MP4 to OwsCDN, update README & docs, and add mandatory OwsCDN standard to SKILL.md v3.1.0`) |
| **Sinkronisasi Awal vs `origin/main`** | Sinkron (`HEAD == origin/main`) |
| **Untracked User Paths (Dipertahankan Utuh, Tidak Disentuh/Di-stage)** | `.gitignore`, `videos/video-006/assets/`, `videos/video-007/output/`, `web/` |
| **Obsidian Vault Eksternal** | Tidak ditemukan `.obsidian` vault terpisah di `/home`, `/srv`, `/opt`, `/root/Documents`, atau `/root/Desktop`. Folder `/root/botwa/migrasi/vault` adalah milik proyek lain (`botwa`), bukan SakuSains. Memori Obsidian SakuSains tersimpan langsung di masing-masing folder episode (`videos/video-XXX/memory.md` dan `videos/video-XXX/memory/`). |
| **Total File `.md` di Repository (excl. `node_modules`)** | `797` file `.md` (termasuk seluruh dokumentasi skill di `.agents/skills/`). Dokumentasi inti proyek & episode: 8 root global + 1 karakter (`chac/`) + 10 web (`web/`) + **156 episode Markdown** (`videos/video-001` s.d. `video-011`, termasuk subfolder `memory/` dan `qa/`). |
| **Skill Lokal `.agents/skills/`** | `17` folder (`136` file `SKILL.md`) |
| **Plugin Global `antislop`** | `/root/.gemini/config/plugins/antislop/` (`6` sub-skills) |
| **Workflow Scraper / Upload OwsCDN** | Terdokumentasi resmi di `SKILL.md` Bagian 11 (`https://cdn.owens.my.id/api.php`, `expire=never`, server-side `curl` upload & verifikasi `HEAD` `HTTP 200` + `Content-Length`). Dicadangkan khusus untuk Gerbang 2 setelah master final lolos QA. |
| **Referensi Posisi Subtitle** | `https://cdn.owens.my.id/xmhE0imh.jpg` diverifikasi live (`HTTP/2 200`, `486,327 bytes`). |

---

## 2. Inventarisasi Dokumentasi Global, Karakter, & Website

| Path File | Kategori | Tujuan File | Informasi Penting | Aturan Wajib Dipertahankan | Informasi Usang | Konflik Antar-Dokumen | Perubahan yang Diperlukan |
|---|---|---|---|---|---|---|---|
| `README.md` | global-index | Daftar dokumentasi utama & tabel CDN Video 001 sampai 011 | 11 video final terverifikasi OwsCDN; V010 & V011 pada 45 FPS | Format tabel `Daftar Video Final (CDN)` dan tagline `Kenali Dunia, Pahami Sains!` | Belum memuat Video 012 | Tidak ada | Diperbarui pada Gerbang 2 setelah Video 012 selesai & diunggah ke OwsCDN |
| `Brand.md` | global-brand | Fondasi identitas, audiens, kepribadian, & akurasi SakuSains | 6 kategori sains, komunikasi sederhana, akurasi prioritas utama, klausa durasi fleksibel | Maskot Saku opsional sesuai kebutuhan cerita; edukasi di atas hiburan | Target durasi lama `~30s` dan struktur `0–3 / 3–23 / 23–30` | Berbeda dengan `ALUR.md` (`50–55s`) dan arahan Video 012 (`60,000s`) | Tidak ditimpa; catat override per-episode 60,000s pada dokumen Video 012 |
| `Saku.md` | global-character | Spesifikasi resmi maskot Saku v1.0 | Usia ~19 th, 4.5 sampai 5 kepala, HEX solid kulit `#D9A77F`, rambut `#25272B`, jas `#F4F4F2`, baju `#263B59`, kacamata hitam matte `#252525`, 5 jari | `Identity First, Scene Second`; warna solid tanpa gradient/glow; proporsi permanen | Tidak ada aturan eksplisit `flipX` di dokumen v1.0 (ditambahkan di `ALUR.md` & V004+) | Minor vs V001 `SakuCharacter.tsx` yang dulu mengizinkan `flipX` | Pertahankan `Saku.md` penuh dan wajibkan larangan `flipX` di Gerbang 2 |
| `ALUR.md` | global-storytelling | Alur 7 beat, tagline penutup terucap, standar SFX jelas, & evaluasi V001–006 | Tagline wajib `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!`; SFX `-8` s.d. `-12 dB`; subtitle `bottom: 420px`, `margin 84px`, maks 2 baris | Tagline terucap di akhir `voice.txt`; larangan `flipX`; SFX terdengar jelas di HP | Durasi standar `50–55s` (maks `57s`); tabel rekam jejak berhenti di V010 | Berbeda dengan mandatori **Video 012 tepat `60,000s` (`2.700f @ 45 FPS`)** | Override khusus Video 012 terdokumentasi eksplisit di blueprint ini; `ALUR.md` tidak diubah tanpa izin |
| `EFFECTSOUND.md` | global-audio | Standar audio v2.0.0: struktur folder, V4 manual, VAD, mixing, spectrogram | Target `-16.0 ± 0.5 LUFS`, Peak `<= -1.0 dBTP`, `48 kHz Stereo`, label non-literal eksplisit, kejujuran headless listening QA | Pertahankan `narration-original.mp3`, 2-pass `loudnorm`, `sidechaincompress`, `showspectrumpic`, bebas CC BY-NC | Tidak ada | Tidak ada | Terapkan langsung pada Gerbang 2 Video 012 |
| `production-guide.md` | global-production | Panduan produksi v2.0, subtitle, VPS CPU-safe, & publikasi 6 platform | `nice -n 19 ionice -c 3`, `--concurrency=1`, `systemd-run` cgroup v2 (`CPUQuota=180%`, `MemoryMax=2600M`), `ffmpeg -threads 2`, wajib `captionandtag.md` | Safe area subtitle, CPU-safe render, publikasi 6 platform, verifikasi sumber | Bagian 4 masih menyebut `~30 seconds`; Bagian 13 menyebut `voiceover.txt` | Konflik nama file `voiceover.txt` vs `voice.txt` (`EFFECTSOUND.md` / V005+); `~30s` vs `50–55s` vs `60s` | Video 012 menggunakan `voice.txt` dan tepat `60,000s` sesuai directive |
| `SKILL.md` | global-skill | Standar global skill stack v3.1.0 & wajib upload OwsCDN | Arsitektur anti-konflik (Remotion/Three.js/GSAP/Lottie-web), standar QA 15 poin, Bagian 11 OwsCDN `api.php` | Pembagian 1 tanggung jawab per library; `BT.709`, `yuv420p`, `High L4.0`, `CRF 16`, OwsCDN `expire=never` | Tabel menyebut `50–55s` (maks `57s`) dan merujuk 36 repo | Video 012 memperluas audit menjadi **39 repo** dan durasi `60,000s` | Dokumentasikan di `skill-audit.md` Video 012 & tambahkan 3 repo baru di `skill-registry.md` |
| `skill-registry.md` | global-audit | Registri SHA & lisensi 36 repo skill unik | Verifikasi isi file `LICENSE` asli (`academic-research-skills` CC BY-NC, `kisalora` watermark, `Motion-graphics-skill` ARR, `ghost-editor` & `threejs-skills` 404) | Prinsip kejujuran status Installed/Audit/Blocked | Belum mencantumkan 3 kandidat berkembang (`cinetic`, `blender-anything`, `explainer-video`) | Tidak ada | Diperbarui pada Gerbang 1 menjadi 39 repo unik |
| `chac/README.md` | character-ref | Ringkasan visual `chac/saku.jpg` (800×960) & HEX Saku | Palet solid Saku & pose/ekspresi diperbolehkan | Konsistensi visual Saku | Menautkan ke `videos/video-001/src/components/SakuCharacter.tsx` (bahu tajam, `flipX` masih ada) | Konflik dengan standar `SakuCharacter.tsx` V002–V011 (bahu kapsul, 2-segmen lengan, larangan `flipX`) | Dicatat sebagai utang pembaruan; Video 012 Gerbang 2 wajib memakai pola Saku V011 tanpa `flipX` |
| `web/README.md` | web-docs | Overview aplikasi web Next.js 16 + React 19 + Supabase | Isolasi `web/` dari `videos/` (Remotion + React 18) | Pemisahan dependensi web vs produksi video | Masih menyebut dev lokal "optional Stage 1" & reserved Part 2–5 | Tidak selaras dengan status live Part 6 di `DATABASE.md`/`DEPLOYMENT.md` | Di luar scope Video 012; tidak disentuh |
| `web/docs/ADMIN_BOOTSTRAP.md` | web-docs | Matriks RBAC, bootstrap admin, kebijakan media | Dual auth server + RLS; tolak MP4 & SVG di uploader gambar | Keamanan auth & storage | Banner menyebut belum ada Supabase live (Part 5) | Konflik dengan `DATABASE.md`/`DEPLOYMENT.md` (Part 6 live) | Di luar scope Video 012 |
| `web/docs/ARCHITECTURE.md` | web-docs | Arsitektur web Part 1–5 + audit diskrepansi repo | Mengonfirmasi diskrepansi global (`30s` vs `50–55s`, `30` vs `45 FPS`, `voiceover.txt` vs `voice.txt`, `flipX`) | On-demand `<video>` loading, i18n `id`/`en` | Narasi berhenti di Part 5 | Minor staleness dibanding Part 6 | Di luar scope Video 012 |
| `web/docs/DATABASE.md` | web-docs | Skema 18 tabel PostgreSQL & RLS | Status live Part 6 `ACTIVE_HEALTHY` | Visibilitas independen `id`/`en` | Bagian activation steps bernada masa depan | Minor phrasing | Di luar scope Video 012 |
| `web/docs/DEPLOYMENT.md` | web-docs | Inventaris Vercel + Cloudflare + Supabase & checklist 9 poin | Infrastruktur live terverifikasi | Checklist header keamanan & rute | Tidak ada | Tidak ada | Di luar scope Video 012 |
| `web/docs/DESIGN_REFERENCES.md` | web-docs | Evaluasi 6 skill desain web & standar WCAG 2.2 AA | Kontras 4.5:1 / 3:1, `ENERGY 2 / RHYTHM 2 / MOTION 1` | Alasan tolak glassmorphism/bento preset | Rekam historis Part 2 | Tidak ada | Di luar scope Video 012 |
| `web/docs/DESIGN_SYSTEM.md` | web-docs | Token warna, `Plus Jakarta Sans` + `Fraunces`, motion web | Larangan `flipX` Saku, anti-FOUC tema | Konsistensi token warna & tipografi | Tidak ada | Tidak ada | Di luar scope Video 012 |
| `web/docs/REPOSITORY_SYNC.md` | web-docs | Strategi sinkronisasi dual-repo & workaround proxy `git push` | Catatan `env -u HTTPS_PROXY` jika VPS proxy mengganggu push | Isolasi secret & cache | Tidak ada | Tidak ada | Diperhatikan jika `git push` terkena proxy |
| `web/docs/SEO_AND_AI.md` | web-docs | Konfigurasi `robots.ts`, `sitemap.ts`, JSON-LD, `/llms.txt` | Data terstruktur faktual tanpa rating palsu | `no-store, private` pada rute admin | Tidak ada | Tidak ada | Di luar scope Video 012 |
| `web/docs/SUPABASE_SETUP.md` | web-docs | Pemisahan modul `src/lib/supabase/` & 5 aturan keamanan | RLS, `getUser()`, `sanitizeStoragePath`, Zod | Proteksi kredensial & error sanitization | Intro menyebut belum ada project Supabase live | Konflik dengan `DATABASE.md`/`DEPLOYMENT.md` | Di luar scope Video 012 |

---

## 3. Inventarisasi Dokumentasi Episode (Video 001 sampai Video 011: 156 File `.md`)

| Episode | Jumlah `.md` | File Utama & Subfolder | Topik & Spec Final | Pelajaran & Aturan Wajib Dipertahankan | Informasi Usang & Konflik Antar-Dokumen | Perubahan yang Diperlukan (Arsip vs V012) |
|---|---:|---|---|---|---|---|
| **Video 001** | 8 | `metadata`, `script`, `storyboard`, `qa-report`, `qa/report`, `memory/{README,decisions,production-log}.md` | Perkenalan SakuSains (`47.0s`, 30 FPS, 1410f, `pFFb029x.mp4`) | Tagline wajib hadir; `Config.setChromiumOpenGlRenderer("swangle")` di Remotion 4.0.240 | `voiceover.txt` lama (104 kata lisan, 14 tag); subtitle `bottom: 54px` terlalu rendah; hanya 4 platform; `decisions.md` tulis `swiftshader` vs `swangle`; `qa-report` tak catat `white [1]` | Arsip. V012 gunakan `voice.txt`, `bottom: 420px`, 45 FPS, 6 platform |
| **Video 002** | 11 | `README`, `research`, `script`, `storyboard`, `visual-direction`, `metadata`, `captionandtag`, `qa-report`, `qa/report`, `memory/{production,research}-memory.md` | Jantung Berdetak (`52.0s`, 30 FPS, 1560f, `fBUtenaz.mp4`) | Pelopor subtitle *lower-middle* (`400px`), bahu Saku kapsul membulat, wajib `captionandtag.md` 6 platform, anatomi realistis | `README`/`script`/`storyboard` masih pre-audio (`44s`) & `voiceover.txt`; hashtag CamelCase; `qa-report` tak catat 17 `POPS` | Arsip. V012 terapkan `bottom: 420px` & hashtag huruf kecil |
| **Video 003** | 11 | `research`, `script`, `storyboard`, `visual-direction`, `audio-guide`, `metadata`, `captionandtag`, `qa-report`, `qa/report`, `memory/{production,research}-memory.md` | Cegukan (`62.016s`, 30 FPS, 1860f, `3ozpGyma.mp4`) | Pelopor 2D+3D deterministik berbasis `useCurrentFrame()`, nol komentar kode, anti-slop 3 Dials | Overrun `62.016s` akibat 143 kata lisan + 26 tag; `audio-guide` masih `BELUM TERSEDIA`; `10` vs `8` pasang rusuk; em-dash pada tagline `captionandtag.md` | Arsip. V012 kalibrasi ketat ~124 kata lisan agar pas `60,000s` dengan ruang napas & SFX |
| **Video 004** | 14 | `README`, `research`, `script`, `storyboard`, `visual-direction`, `audio-guide`, `metadata`, `captionandtag`, `qa-report`, `qa/report`, `memory`, `memory/{production,research}-memory.md`, `memory/skill-audit.md` | Bermimpi (`54.0s`, 30 FPS, 1620f, `xaq9QFet.mp4`) | Full-bleed `1080×1920`, `bottom: 420px`, larangan `flipX`, geometri `SphereGeometry` terindeks mulus, waypoint orbit di `cameraRig.ts`, Obsidian memory | `voiceover.txt`; butuh `atempo=1.08` dari 58.04s; `storyboard`/`captionandtag` pakai tanda hubung `-` pada tagline; `audio-guide` masih `awaiting` | Arsip. V012 hindari `atempo` ekstrem dengan mengkalibrasi panjang naskah |
| **Video 005** | 13 | `README`, `research`, `script`, `storyboard`, `visual-direction`, `voice-direction`, `asset-register`, `captionandtag`, `qa-report`, `qa/report`, `memory`, `memory/{production-memory,skill-audit}.md` | Menguap Menular (`54.058s`, 30 FPS, 1620f, `NYgQ1q3D.mp4`) | Pelopor Hybrid Real Media × 2D × 3D, `voice.txt`, `asset-register.md`, hashtag huruf kecil, atribusi CC BY di YT | **Tagline penutup terlewat**; `117` tertulis vs `114` kata aktual; `SphereGeometry 112×84` vs `72×56`; em-dash bocor di `.md`; memuat referensi path cookie lokal VPS | Arsip. V012 wajib tagline terucap, nol em-dash, tanpa path cookie sensitif |
| **Video 006** | 15 | `README`, `research`, `script`, `storyboard`, `visual-direction`, `voice-direction`, `audio-cues`, `asset-register`, `captionandtag`, `documentation-audit`, `skill-audit`, `qa-report`, `qa/report`, `memory`, `memory/production-memory.md` | Merinding (`54.058s`, 30 FPS, 1620f, `2GZ7THuY.mp4`) | Integrasi Pixabay + Freesound API, jarak `>= 0.06` antar layer 3D anti z-fighting, `subtitle 36px maxWidth 912`, `Saku y=965` | **Tagline penutup terlewat**; **SFX terlalu pelan (`-20` s.d. `-26 dB`)**; atribusi CC BY / CC BY-SA hilang di `captionandtag.md`; `audio-cues` kontradiksi status; `15` vs `13` subtitle | Arsip. V012 wajib SFX terdengar jelas (`-8` s.d. `-12 dB`) & atribusi CC BY lengkap |
| **Video 007** | 16 | `README`, `research`, `script`, `storyboard`, `camera-plan`, `visual-direction`, `voice-direction`, `audio-cues`, `asset-register`, `captionandtag`, `documentation-audit`, `skill-audit`, `qa-report`, `qa/report`, `memory`, `memory/production-memory.md` | Makanan Hambar Saat Pilek (`52.0s`, 30 FPS, 1560f, `b194a56q.mp4`) | Pemulihan tagline wajib & SFX terdengar jelas; `visible` toggling cegah recompile shader `swangle`; modulo positif `CatmullRomCurve3`; `<ThreeCanvas> 540×960` 2× upscale | Atribusi CC BY hilang di `captionandtag.md`; `audio-cues` & `production-memory` Sec 3 masih pre-sync; `camera-plan` jarak kamera lama; `documentation-audit` hitung `75` vs `82` & sebut path `botwa` | Arsip. V012 ikuti optimasi `visible` toggling & modulo positif di Gerbang 2 |
| **Video 008** | 18 | `README`, `research`, `visual-research`, `storyboard`, `camera-plan`, `script`, `voice-direction`, `audio-cues`, `audio-mix-report`, `asset-register`, `documentation-audit`, `skill-audit`, `publishing-kit`, `captionandtag`, `qa-report`, `qa/report`, `memory`, `memory/production-memory.md` | Bersin (`51.000s`, 30 FPS, 1530f, `KknGh7UV.mp4`) | `audio-mix-report.md`, `visual-research.md`, `publishing-kit.md`, `InstancedMesh` partikel, `depthWrite={false}` | Pre-sync `52.5s`/`1575f` tersisa di `storyboard`/`camera-plan`/`script`/`audio-cues`; `skill-audit` lama masih cantumkan repo 404/ARR sebagai Applied; klaim dengar langsung di server headless | Arsip. V012 terapkan kejujuran headless listening QA & sinkronisasi seluruh dokumen pasca-TTS |
| **Video 009** | 16 | `README`, `research`, `visual-research`, `storyboard`, `voice-direction`, `audio-cues`, `audio-mix-report`, `asset-register`, `production-audit`, `skill-audit`, `publishing-kit`, `captionandtag`, `qa-report`, `qa/report`, `memory`, `memory/production-memory.md` | Luka Sembuh Sendiri (`52.500s`, 30 FPS, 1575f, `WoQPfHUE.mp4`) | 4 modul 3D kontinu, penolakan foto stok buruk (`1235337`) lewat inspeksi visual, `0` komentar slop | `storyboard` masih rujuk foto tertolak `1235337`; `publishing-kit` kurang Threads; `audio-cues` masih tulis `Outstanding` & `Pending` | Arsip. V012 selalu selaraskan seluruh dokumen saat berpindah Gerbang 1 -> Gerbang 2 |
| **Video 010** | 16 | `README`, `research`, `visual-research`, `storyboard`, `voice-direction`, `audio-cues`, `audio-mix-report`, `asset-register`, `production-audit`, `skill-audit`, `publishing-kit`, `captionandtag`, `qa-report`, `qa/report`, `memory`, `memory/production-memory.md` | Mata Berair Potong Bawang (`52.053s`, **45 FPS**, 2340f, `qScgvCCa.mp4`) | Pelopor **45 FPS native**, kedipan Saku `6f @ 45 FPS`, `z` offset iris/pupil cegah clipping, VPS CPU-safe `--concurrency=1` | `storyboard` & `audio-cues` masih `55s`/`2475f` (preview) & ID cue bertabrakan; `README`/`memory` masih sebut preview report | Arsip. V012 mempertahankan `45 FPS` native & kedipan `6f` |
| **Video 011** | 17 | `README`, `research`, `visual-research`, `storyboard`, `shotlist`, `voice-direction`, `audio-cues`, `audio-mix-report`, `asset-register`, `skill-audit`, `production-report`, `publishing-kit`, `captionandtag`, `qa-report`, `qa/report`, `memory`, `memory/production-memory.md` | Sabun Hilangkan Minyak (`52.000s`, **45 FPS**, 2340f, `2klyxLjM.mp4`) | Upgrade **v3.0.0/v3.1.0**: `RoomEnvironment` PMREM IBL, `ACESFilmicToneMapping`, `LeaderCallout` draw-on SVG, lengan Saku 2 segmen, `gsap.parseEase`, `lottie-web` SVG scrub (`ty:"gr"+ty:"tr"+e/i/o`), Fibonacci 3D, **2-pass `loudnorm`**, **spectrogram QA**, `systemd-run` cgroup v2, **kejujuran headless listening QA**, **OwsCDN wajib** | `asset-register` baris akhir, `audio-cues`, `shotlist`, `production-report`, `publishing-kit`, dan baris 3 `qa-report` masih memuat angka Stage 1 (`53.0s`/`2385f`) atau status awaiting TTS | Standar referensi utama untuk Gerbang 2 Video 012 (termasuk `<Sequence>` untuk tiap klip footage nyata & menjalankan `short_qa.py` di luar `MemoryHigh=1800M`) |

*Catatan: Total file `.md` di `videos/video-001` s.d. `video-011` = `8+11+11+14+13+15+16+18+16+16+17 = 155` file `.md` (termasuk `qa/report.md` otomatis dan subfolder `memory/`), ditambah 8 file root global, 1 `chac/README.md`, 10 file `web/`, dan `643` file `.md` dokumentasi skill di `.agents/skills/` (total repo `797` termasuk `.md` lain).*

---

## 4. Kalibrasi Durasi & Data Empiris ElevenLabs V4 (`Afri`) dari V008 sampai V011

| Episode | Kata Lisan `voice.txt` (excl. tags) | Tag V4 | Durasi MP3 Asli | Kecepatan Alami (kata/detik) | Durasi Final MP4 |
|---|---:|---|---:|---:|---:|
| Video 008 | 121 | 3 (`[curious]`, `[thoughtful]`, `[cheerfully]`) | `49.476s` | `2.45 w/s` | `51.000s` (30 FPS) |
| Video 009 | 118 | 3 (`[curious]`, `[thoughtful]`, `[cheerfully]`) | `51.409s` | `2.30 w/s` | `52.500s` (30 FPS) |
| Video 010 | 112 | 3 (`[curiously]`, `[calmly]`, `[cheerfully]`) | `48.849s` | `2.29 w/s` | `52.053s` (45 FPS) |
| Video 011 | 118 | 3 (`[curiously]`, `[calmly]`, `[cheerfully]`) | `50.442s` | `2.34 w/s` | `52.000s` (45 FPS) |
| **Video 012 (Target)** | **124** | **6 natural/adverbial V4 tags** | **Estimasi `~52.5–55.0s`** | **`~2.29–2.36 w/s` (rata-rata `2.34`)** | **Tepat `60.000s` (`2.700f @ 45 FPS`)** |

*Ruang napas/SFX direncanakan `~5.0–7.5 detik` (lead-in kernel jatuh ke panci, jeda ketegangan pra-retak, momen popping & lompatan, serta resolve musik outro) sehingga tepat `60.000s` tercapai secara alami tanpa mempercepat suara secara ekstrem.*

---

## 5. Resolusi Konflik Antar-Dokumen

| Konflik | Sumber Lama / Pembanding | Sumber Kebenaran Video 012 | Keputusan |
|---|---|---|---|
| **Durasi Video** | `Brand.md`/`production-guide.md`: `~30s`; `ALUR.md`/`SKILL.md`: `50–55s` (maks `57s`) | **Master Production Directive Video 012** (dan klausa fleksibilitas `Brand.md`) | **Tepat `60,000 detik` (`durationInFrames = 2700` pada `45 FPS`)**. Override khusus Video 012 dicatat eksplisit di seluruh dokumen. |
| **Frame Rate** | V001–V009: `30 FPS` | `ALUR.md`, `SKILL.md` v3.1.0, V010, V011, & Directive V012 | **`45 FPS` native** (seluruh easing, blink `6f`, dan kamera dikalibrasi 45 FPS). |
| **Nama File Naskah TTS** | `production-guide.md` & V001–V004: `voiceover.txt` | `EFFECTSOUND.md` v2.0.0, V005–V011, & Directive V012 | **`voice.txt`** (satu naskah bersih final siap salin ke ElevenLabs V4). |
| **Posisi Subtitle** | V001: `bottom: 54px`; V002–003: `400px` | V004–V011 & referensi `https://cdn.owens.my.id/xmhE0imh.jpg` | **`bottom: 420px`**, margin kiri-kanan `84px`, maks 2 baris, kontras WCAG AAA. |
| **Level SFX** | V005–V006: `-18` s.d. `-26 dB` (terlalu pelan) | `ALUR.md` & `EFFECTSOUND.md` v2.0.0 | **Terdengar jelas**: `-8` s.d. `-12 dB` relatif narasi (musik sidechain-ducked `-6` s.d. `-9 dB`). |
| **Tagline Penutup** | V005–V006: terlewat; V003–004: em-dash / hyphen | `ALUR.md` | Wajib diucapkan di akhir `voice.txt`: `[cheerfully] SakuSains. Kenali Dunia, Pahami Sains!` |
| **Maskot Saku `flipX`** | `chac/README.md` merujuk V001 (`flipX` aktif) | `ALUR.md`, V004–V011 | **DILARANG `flipX`**; gunakan lengan artikulasi 2 segmen + bahu kapsul membulat. |
| **Atribusi Lisensi** | V006–V007 `captionandtag.md` melewatkan CC BY | `EFFECTSOUND.md` v2.0.0 & `SKILL.md` v3.1.0 | Wajib catat penuh di `asset-register.md` dan `captionandtag.md` Gerbang 2. |
| **Status Audit Skill** | V008/V009/V010 masih sebut `ghost-editor`, `threejs-skills`, `Motion-graphics-skill` | `skill-registry.md` + Audit Video 012 (**39 repo**) | Tandai jujur `Blocked` (404 / CC BY-NC / watermark / All Rights Reserved) tanpa klaim palsu. |
| **Status Dokumen Pasca-TTS** | V002–V011 kerap menyisakan status Stage 1 di `audio-cues.md`/`shotlist.md` | Prinsip konsistensi Gerbang 2 Video 012 | Di Gerbang 2, seluruh dokumen perencanaan wajib diselaraskan ke durasi aktual audio TTS. |

---

## 6. Audit Hardware VPS, Layanan Aktif, & Kesiapan Tooling

| Komponen | Hasil Pengukuran Aktual (2026-12-28) | Impliasi untuk Gerbang 2 |
|---|---|---|
| **OS & Kernel** | Linux `6.8.0-147-generic`, x86_64 | Stabil untuk `systemd-run` cgroup v2 |
| **CPU** | `4` core (`AMD EPYC 7713`, 1 thread/core) | Batasi render `--concurrency=1`, `nice -n 19`, `ionice -c 3`, `CPUQuota=180%`, `ffmpeg -threads 2` agar minimal ~2 core bebas |
| **RAM** | `7.8 GiB` total (`5.8 GiB` terpakai layanan aktif, **`~1.9 GiB` tersedia**) | Waspada tekanan RAM; gunakan `MemoryHigh=1800M` / `MemoryMax=2600M` untuk render chunk Remotion, lalu jalankan `short_qa.py` di luar `MemoryHigh=1800M` |
| **Swap** | `6.4 GiB` total (`4.5 GiB` kosong) | Tidak diubah |
| **Disk (`/dev/sda`)** | `157G` total, `63G` terpakai, **`87G` kosong (42% terpakai)** | Sangat cukup untuk aset, chunk, dan QA Video 012; tetap bersihkan `/tmp/remotion-*` antar chunk |
| **GPU** | **Tidak ada GPU fisik** (`VGA: Device 1234:1111`, QEMU virtual) | Wajib CPU SwiftShader (`swangle`); **jangan** klaim GPU acceleration atau install driver GPU |
| **Layanan Docker Berjalan** | 11 container aktif (`stalwart`, `zyhuka-api-v2-api/db/redis`, `gofile-dl`, `aio-pg`, `kabox-pg`, `bgutil-pot`, + 3 container panel) | **DILARANG** menghentikan, mengubah jaringan, atau mengganggu layanan ini |
| **Tool Tersedia** | `node`, `npm`, `bun`, `python3` (`PIL`, `numpy`), `ffmpeg`, `ffprobe`, `git`, `gh`, `/usr/bin/google-chrome` | Siap untuk Remotion, Three.js (`swangle`), audio FFmpeg + `numpy` 10ms RMS VAD, & contact-sheet QA |
| **Tool Tidak Tersedia** | `blender`, `cargo`/`rustc`, `whisper`, `faster-whisper`, `webrtcvad`, `cv2`, `scipy` | `blender-skills` & `blender-anything` hanya sebagai prinsip lookdev; transkripsi/segmentasi audio memakai fallback jujur `numpy` 10ms RMS VAD + `ffmpeg silencedetect` |

---

## 7. Rencana Pengamanan & Sumber Daya VPS (Gerbang 2)

1. **Kondisi Awal:** 4 vCPU, RAM tersedia `~1.9 GiB` karena beban Docker stabil, disk kosong `87G`, tanpa GPU.
2. **Alasan:** Mencegah lonjakan CPU/RAM yang berisiko mengganggu layanan produksi lain pada VPS yang sama.
3. **Perubahan Aman Saat Gerbang 2 (Tanpa Mengubah Konfigurasi Sistem):**
   - Benchmark `<ThreeCanvas>` (`540×960` integer 2× upscale vs `720×1280` 1.5×) dengan 1 cold still sebelum render penuh.
   - Satu proses render berat per waktu via `systemd-run --scope -p CPUQuota=180% -p MemoryHigh=1800M -p MemoryMax=2600M -p Nice=19 -p IOSchedulingClass=idle` dan `--concurrency=1`.
   - `ffmpeg -threads 2` untuk encoding & audio mastering.
   - Pembersihan `/tmp/remotion-*` dan `/tmp/puppeteer_dev_chrome_profile-*` antar chunk.
4. **Dampak yang Diharapkan:** Beban render terisolasi ~45% kapasitas host, nol OOM killer pada Docker, nol proses `chrome-headless-shell` tersisa.
5. **Cara Rollback:** Hentikan unit `systemd-run` (`systemctl stop <unit>`) tanpa memengaruhi service sistem mana pun.
6. **Hasil Pengujian:** Akan diukur dan dilaporkan secara faktual di `render-report.md` dan `qa-report.md` saat Gerbang 2.
