# SakuSains

Media edukasi sains berbentuk video pendek vertikal (9:16) dalam Bahasa Indonesia.

**Kenali Dunia, Pahami Sains!**

## Dokumentasi Utama

- [Brand.md](Brand.md) - Identitas dan pedoman brand
- [Saku.md](Saku.md) - Spesifikasi desain karakter resmi Saku
- [ALUR.md](ALUR.md) - Alur cerita wajib, kalimat penutup tagline terucap, standar SFX terdengar jelas, dan ciri khas SakuSains (audit Video 001–006)
- [production-guide.md](production-guide.md) - Panduan alur produksi video, standar subtitle, dan publikasi
- [EFFECTSOUND.md](EFFECTSOUND.md) - Standar global sound design dan mixing audio
- [SKILL.md](SKILL.md) - Standar global skill stack dan media sourcing API
- [chac/README.md](chac/README.md) - Referensi visual karakter utama Saku

## Daftar Video Final (CDN)

| Kode | Nama Video | Durasi | Resolusi | URL Video Final (CDN) |
|---|---|---|---|---|
| Video 001 | Perkenalan SakuSains 001 | 47.0 detik | 1080 x 1920 (30 FPS) | https://cdn.owens.my.id/pFFb029x.mp4 |
| Video 002 | Kenapa Jantung Kita Berdetak Tanpa Disuruh? | 52.0 detik | 1080 x 1920 (30 FPS) | https://cdn.owens.my.id/fBUtenaz.mp4 |
| Video 003 | Kenapa Kita Bisa Cegukan? | 62.0 detik | 1080 x 1920 (30 FPS) | https://cdn.owens.my.id/3ozpGyma.mp4 |
| Video 004 | Kenapa Kita Bisa Bermimpi Saat Tidur? | 54.0 detik | 1080 x 1920 (30 FPS) | https://cdn.owens.my.id/xaq9QFet.mp4 |
| Video 005 | Kenapa Kita Ikut Menguap Saat Melihat Orang Menguap? | 54.0 detik | 1080 x 1920 (30 FPS) | https://cdn.owens.my.id/NYgQ1q3D.mp4 |
| Video 006 | Kenapa Kita Bisa Merinding? | 54.0 detik | 1080 x 1920 (30 FPS) | https://cdn.owens.my.id/2GZ7THuY.mp4 |
| Video 007 | Kenapa Makanan Terasa Hambar Saat Hidung Tersumbat? | 52.0 detik | 1080 x 1920 (30 FPS) | https://cdn.owens.my.id/b194a56q.mp4 |
| Video 008 | Kenapa Kita Bersin? | 51.0 detik | 1080 x 1920 (30 FPS) | https://cdn.owens.my.id/KknGh7UV.mp4 |
| Video 009 | Kenapa Luka Bisa Sembuh Sendiri? | 52.5 detik | 1080 x 1920 (30 FPS) | https://cdn.owens.my.id/WoQPfHUE.mp4 |
| Video 010 | Kenapa Mata Kita Berair Saat Memotong Bawang? | 52.0 detik | 1080 x 1920 (45 FPS) | https://cdn.owens.my.id/qScgvCCa.mp4 |
| Video 011 | Kenapa Sabun Bisa Menghilangkan Minyak, Padahal Air dan Minyak Tidak Bisa Bercampur? | 52.0 detik | 1080 x 1920 (45 FPS) | https://cdn.owens.my.id/2klyxLjM.mp4 |
| Video 012 | Kenapa Jagung Bisa Meledak Menjadi Popcorn? | 60.0 detik | 1080 x 1920 (45 FPS) | https://cdn.owens.my.id/ydy2zKgl.mp4 |
| Video 013 | Kenapa Magnet Bisa Menarik Besi Tanpa Menyentuhnya? | 60.0 detik | 1080 x 1920 (45 FPS) | https://cdn.owens.my.id/NOYLzZle.mp4 |
| Video 014 | Kenapa Cicak Bisa Menempel di Dinding, Bahkan Berjalan Terbalik? | 60.0 detik | 1080 x 1920 (45 FPS) | https://cdn.owens.my.id/lcwq8TDU.mp4 |
| Video 015 | Kenapa Gelembung Sabun Punya Banyak Warna? | 105.0 detik | 1080 x 1920 (45 FPS) | [Unduh MP4 dari GitHub](videos/video-015/output/SakuSains_Video_015_Kenapa_Gelembung_Sabun_Punya_Banyak_Warna.mp4) — CDN menunggu OwsCDN tersedia |

## Website (`web/`)

Aplikasi web SakuSains (Next.js + TypeScript + Tailwind CSS + Supabase) berada di direktori [`web/`](web/) agar terisolasi dari proyek produksi video Remotion di `videos/`.

- [web/README.md](web/README.md) - Panduan instalasi, environment, perintah, dan struktur proyek
- [web/docs/ARCHITECTURE.md](web/docs/ARCHITECTURE.md) - Arsitektur, strategi i18n, keamanan, dan catatan diskrepansi dokumen
- [web/docs/SUPABASE_SETUP.md](web/docs/SUPABASE_SETUP.md) - Arsitektur integrasi dan keamanan Supabase
- [web/docs/DEPLOYMENT.md](web/docs/DEPLOYMENT.md) - Panduan deployment Vercel (`sakusains.akaa.dev`)
