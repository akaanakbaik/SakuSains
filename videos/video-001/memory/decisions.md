# Keputusan Kreatif dan Teknis: Video 001

## Keputusan Visual & Karakter

1. **Karakter Saku (`src/components/SakuCharacter.tsx`):** Dibangun sebagai komponen SVG vektor 2D modular agar seluruh spesifikasi `Saku.md` (warna solid `#D9A77F`, `#25272B`, `#F4F4F2`, `#263B59`, `#41434A`, `#F5F5F5`, kacamata hitam matte `#252525`, 5 jari per tangan, proporsi 4.5-5 kepala, outline `#303238`) terjaga presisi di setiap frame tanpa distorsi AI image generation.
2. **Penggunaan Three.js (`@remotion/three`):** Digunakan khusus pada Shot 1 Beat 3 (`SolarOrbit3D.tsx`) untuk menampilkan Matahari, Bumi, dan Bulan yang mengorbit secara 3D dengan material toon datar (`meshToonMaterial`) agar selaras dengan gaya ilustrasi bersih SakuSains dan tidak mengganggu identitas 2D Saku.
3. **Anti-Slop Compliance:** Tidak menggunakan gradient dekoratif, glow, neon, atau em dash (`—`). Latar belakang menggunakan warna solid bersih (`#F7F8FA`, `#F2EFE9`, `#1A2538`, `#121A2B`).
4. **Anti-Freeze Motion:** Setiap shot menerapkan `cameraCreep()` berkelanjutan dan animasi karakter (napas, kedip 4 frame tiap 1.8 detik, gerakan tangan/objek) sehingga tidak ada span frame statis >= 12 frame.

## Keputusan Teknis VPS

1. **Headless WebGL:** `remotion.config.ts` menggunakan `Config.setChromiumOpenGlRenderer("swiftshader")` agar Three.js/WebGL dapat dirender stabil di VPS Linux tanpa GPU fisik.
2. **GitHub CLI Proxy:** Lingkungan VPS memiliki `HTTPS_PROXY=socks5h://127.0.0.1:40000` yang menyebabkan `gh` gagal koneksi; menjalankan `gh` dengan `HTTPS_PROXY=""` terverifikasi normal dan terautentikasi.
