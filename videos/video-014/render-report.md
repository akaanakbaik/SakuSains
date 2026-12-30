# Render Report (SSH-Proof PID-1 Systemd): SakuSains Video 014

**Unit:** `sakusains-video-014-final.service` (`/system.slice/`, tahan putus SSH)  
**Monitor:** `sakusains-video-014-monitor.service` (dihentikan bersih pasca-audit)  
**Batas cgroup v2:** `CPUQuota=180%`, `MemoryHigh=2000M`, `MemoryMax=3000M`, `Nice=19`, `IOSchedulingClass=idle`, `KillMode=control-group`, `--concurrency=1`, `ffmpeg -threads 2`.  
**Resolusi 3D:** `ThreeCanvas 720×1280` (`scale(1.5)` -> `1080×1920`), di-mount hanya pada Shot 03–07 (`frame 542–2348`).

## Rincian Waktu Aktual per Chunk (`2.700 frame @ 45 FPS = 60.000s`)

| Chunk | Rentang Frame | Jumlah Frame | Mulai -> Selesai (UTC) | Durasi | RAM Bebas Pasca-Chunk |
|---|---|---:|---|---:|---:|
| **Chunk 0** | `0–557` | `558` | `17:22:35Z -> 17:31:29Z` | `8m 54s` (`534s`) | `3,879 MiB` |
| **Chunk 1** | `558–809` | `252` | `17:31:31Z -> 18:53:37Z` | `1j 22m 06s` (`4926s`) | `4,076 MiB` |
| **Chunk 2** | `810–985` | `176` | `18:53:39Z -> 19:40:43Z` | `47m 04s` (`2824s`) | `4,081 MiB` |
| **Chunk 3** | `986–1359` | `374` | `19:40:45Z -> 20:30:49Z` | `50m 04s` (`3004s`) | `4,090 MiB` |
| **Chunk 4** | `1360–1924` | `565` | `20:30:51Z -> 21:59:21Z` | `1j 28m 30s` (`5310s`) | `4,032 MiB` |
| **Chunk 5** | `1925–2329` | `405` | `21:59:23Z -> 22:37:10Z` | `37m 47s` (`2267s`) | `4,015 MiB` |
| **Chunk 6** | `2330–2699` | `370` | `22:37:12Z -> 22:40:21Z` | `3m 09s` (`189s`) | `4,003 MiB` |
| **Concat + Mux** | `0–2699` | `2.700` | `22:40:21Z -> 22:43Z` | `~2m 30s` | **`3.6 GiB` (restored)** |

**Total waktu render:** **`5 jam 20 menit`** (`0` error, `0` retry; hampir **2× lebih cepat** daripada Video 013 yang `10 jam 35 menit` berkat *conditional mount* `ThreeCanvas` hanya pada adegan 3D!).  
**Output:** `output/SakuSains_Video_014_Kenapa_Cicak_Bisa_Menempel.mp4` (`53.622.040 bytes`).
