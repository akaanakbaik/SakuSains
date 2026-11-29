# Memory Video 001: Perkenalan SakuSains 001

## Ringkasan Proyek

Video 001 adalah video pengenalan resmi SakuSains dan maskot utamanya, Saku. Format video vertikal 9:16 (1080 x 1920), 30 FPS, durasi 47.0 detik (1410 frames), terdiri dari 8 shot terstruktur dengan narasi ElevenLabs v4 dan subtitle semi-bening di bagian bawah.

## Status Pengerjaan

- **Pra-produksi (Script, Voiceover, Storyboard):** Selesai (`script.md`, `voiceover.txt`, `storyboard.md`, `shots.json`).
- **Audio Voiceover Asli (ElevenLabs v4):** Selesai dioptimalkan (`highpass=80`, `loudnorm -16.5 LUFS`, `48 kHz` stereo) di `public/audio/voiceover.mp3`.
- **Source Code Remotion, Three.js & Subtitle:** Selesai dan lolos `tsc --noEmit`.
- **Render Final (`render/perkenalan-sakusains-001.mp4`):** Selesai dan lolos seluruh pemeriksaan QA audio + visual (`short_qa.py` & `ffprobe`).
- **CDN Final:** `https://cdn.owens.my.id/pFFb029x.mp4`
