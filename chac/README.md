# Karakter Utama: Saku (SakuSains Mascot)

Folder ini menyimpan referensi visual JPEG dan ringkasan teknis karakter utama **Saku** agar konsistensi desain selalu terjaga di setiap video SakuSains.

Sumber kebenaran utama tetap mengikuti [../Saku.md](../Saku.md).

## Referensi Visual

- **Gambar Karakter:** [saku.jpg](saku.jpg) (800 x 960 px, JPEG)
- **Komponen Animasi (Remotion SVG):** [SakuCharacter.tsx](../videos/video-001/src/components/SakuCharacter.tsx)

## Ringkasan Identitas Visual (Wajib Konsisten)

- **Profil:** Laki-laki muda (ilmuwan muda usia visual ~19 tahun), postur tegak santai, tubuh ramping proporsional (rasio kartun ~4.5-5 kepala).
- **Wajah & Kulit:** Oval membulat, dagu membulat, tanpa kumis/janggut. Warna kulit warm beige `#D9A77F` (bayangan `#B98260`, highlight `#EBC29E`).
- **Rambut:** Pendek rapi tekstur lembut menyamping ke kanan karakter (*short textured side-swept*), warna `#25272B` dengan highlight `#41434A`.
- **Alis & Mata:** Alis lurus natural `#302923`, mata almond dengan iris cokelat tua `#493125` dan pupil `#171717`.
- **Kacamata (Permanen):** Persegi membulat (*round rectangular*), frame hitam matte `#252525`, lensa transparan.
- **Pakaian Resmi:**
  - Jas laboratorium putih `#F4F4F2` (kerah *notched lapel*, panjang pertengahan paha, 1 saku dada, 2 saku bawah, kancing putih, tanpa logo lain).
  - Baju dalam *crew-neck* biru navy `#263B59` polos.
  - Celana panjang lurus abu-abu arang `#41434A`.
  - Sepatu *sneakers* kasual minimalis putih `#F5F5F5` dengan sol abu-abu muda `#D4D7DD`.
- **Tangan:** 5 jari jelas pada setiap tangan, tanpa sarung tangan.
- **Gaya Ilustrasi:** Kartun 2D vektor minimalis dengan outline konsisten `#303238`, warna solid datar, tanpa gradient, tanpa glow, dan tanpa efek neon.

## Elemen yang Boleh Berubah per Adegan

- **Pose (`pose` prop di `SakuCharacter.tsx`):** `wave`, `explain`, `magnify`, `point`, `welcome`.
- **Ekspresi (`expression` prop):** `smile`, `curious`, `excited`.
- **Animasi Bawaan:** Napas halus, kedipan mata otomatis 4 frame setiap ~1.8 detik, dan gerakan lengan sesuai pose.
