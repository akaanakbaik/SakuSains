# Visual Research & Cinematography Analysis: Video 014

**Tanggal Inspeksi Visual Langsung:** 2026-12-29  
**Standar:** Anti-AI-Slop — setiap kandidat footage & gambar diinspeksi langsung frame-demi-frame sebelum dipilih.

## 1. Evaluasi Kandidat Footage Video

| Aset | Sumber & Resolusi | Hasil Inspeksi Visual | Keputusan |
|---|---|---|---|
| `px_50041_gecko_glass_toepad.mp4` | Pixabay Video (`3840×2160`, 23.96s) | **Otentik cicak/gecko** menempel pada kaca vertikal dilihat dari bawah; kelima bantalan jari perekat sangat jelas. Warna biru awal agak pekat sehingga di-grade halus (`colorbalance` + kontras) agar terasa dokumenter alami. | **DIPILIH (Shot 01)** — crop vertikal `1080×1920`, `45 FPS` |
| `px_263302_gecko_closeup.mp4` | Pixabay Video (`3840×2160`) | **BUKAN CICAK!** Kadal taman biru (*Calotes*, agamid berduri dengan cakar panjang tanpa bantalan perekat). | **DITOLAK** (kesalahan spesies) |
| `px_25573_gecko_climbing.mp4` | Pixabay Video (`1920×1080`) | **Anole cokelat** dengan black letterbox bars tebal atas-bawah. | **DITOLAK** (bukan gekko & letterbox) |
| `wm_japanese_gecko_1080p.webm` | Wikimedia (`1920×1080`) | Buram/goyang tertutup jaring hitam. | **DITOLAK** (kualitas kurang) |
| `wm_house_gecko_1080p.webm` | Wikimedia (`1920×1080`) | Resolusi efektif lembut, kompresi rendah, black side pillars lebar. | **DITOLAK** (kualitas kurang) |

## 2. Analisis Foto Macro & Referensi Anatomi

| Aset | Sumber & Lisensi | Analisis Anatomi & Pencahayaan | Peran |
|---|---|---|---|
| `wm_sem_4.jpg` (*Gecko foot on glass.JPG*) | Wikimedia Commons (`CC BY-SA 3.0`) | Macro tajam menunjukkan **lamellae berbaris rapat** langsung menempel pada kaca dengan *shallow depth of field* hangat. Referensi ideal untuk *lighting* & transisi ke 3D! | **DIPILIH (Shot 02)** + referensi lookdev |
| `wm_hemidactylus_frenatus_foot.jpg` | Wikimedia Commons (`CC BY-SA 4.0`, `2592×1944`) | Macro **spesies asli *Hemidactylus frenatus*** (cicak rumah Indonesia). Memperlihatkan **lamellae terbelah (V-chevron berpasangan)**, sisik granular, dan cakar kecil di ujung jari! | **Referensi utama geometri 3D `GeckoFootLamellaeScene3D`** |
| `wm_gecko_feet.jpg` | Wikimedia Commons (`CC BY-SA 4.0`, `1465×1877` vertikal) | Seluruh tubuh bagian bawah cicak pada kaca gelap; keempat kaki dan garis lamellae putih berkilau tajam. Komposisi vertikal sangat serasi dengan outro SakuSains. | **DIPILIH (Shot 08)** |
| `wm_gecko_secret_power.jpg` | Wikimedia Commons (`CC BY-SA 3.0`, `4872×3422`) | Ilustrasi edukasi hierarki kaki cicak -> lamellae -> setae -> spatulae -> gaya van der Waals (dipelajari sebagai referensi proporsi, **tidak** dipakai mentah agar visual 100% orisinal). | **Referensi edukatif saja** |
| `subtitle_ref_sakusains.jpg` | `cdn.owens.my.id/xmhE0imh.jpg` | Standar resmi subtitle SakuSains: *lower-middle* `bottom: 420px`, maks 2 baris, bold sans kontras tinggi di atas area aman UI ponsel. | **Referensi Subtitle** |

## 3. Penerjemahan Referensi ke 3D Three.js
- **Kulit & sisik:** *Matte granular* (`roughness 0.78–0.86`, bukan plastik mengilap) berpola tuberculate pebble.
- **Bantalan jari:** Bentuk oval-sendok (*obovate*) dengan **lamellae terbelah V-chevron** seperti `wm_hemidactylus_frenatus_foot.jpg`.
- **Setae:** Batang **melengkung miring** (`TubeGeometry` + `InstancedMesh`, bukan silinder lurus kaku) dengan warna β-keratin kuning-amber hangat.
- **Spatulae:** Ujung pipih berbentuk sendok yang benar-benar **menyentuh & mengikuti kontur** dinding kasar mikro.
