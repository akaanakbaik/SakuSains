# Catatan Memori Produksi Detail: Video 014

- **Fakta Kunci Kurasi Media:** Dari 5 kandidat video awal, 4 ditolak setelah inspeksi visual langsung (`px_263302` = kadal taman *Calotes*, `px_25573` = anole ber-letterbox, 2 video Wikimedia buram/pillarbox). Yang dipakai 100% cicak otentik: `px_50041` (4K vertikal graded), `wm_sem_4.jpg` (macro *gecko foot on glass*), `wm_gecko_feet.jpg` (vertikal 4 kaki di kaca gelap), plus `wm_hemidactylus_frenatus_foot.jpg` sebagai referensi anatomi 3D V-chevron.
- **Efisiensi Render 3D:** `<ThreeCanvas>` hanya di-mount pada Shot 03–07 (`frame 542–2348`) sehingga total waktu render turun menjadi **`5 jam 20 menit`** (hampir **2× lebih cepat** dari Video 013 yang `10 jam 35 menit`) dengan `CPUQuota=180%`, `avg CPU 34.2%`, `min RAM avail 1,548 MiB`.
- **Pelajaran Teknis QA:** Script `short_qa.py` warisan mengalokasikan seluruh 2.700 frame RGB float32 ke RAM sekaligus sehingga mentok di cgroup `MemoryMax=2.9G`. Digantikan `scripts/run_qa_safe.py` berbasis streaming batch 60 frame (`< 20 MB` RAM, selesai `36 detik`).
- **Kepatuhan Kode:** Automated audit memastikan `0` komentar kode di seluruh `src/` dan `scripts/`, dan `0` em-dash (`—`) di kode, narasi, serta caption.
- **URL Final OwsCDN:** `https://cdn.owens.my.id/lcwq8TDU.mp4` (`HTTP/2 200`, `53.622.040 bytes`).
