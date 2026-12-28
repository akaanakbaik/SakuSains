---
title: "Visual Research & Anti-Slop Design Gate — Video 011"
date: 2026-12-28
tags:
  - sakusains
  - video-011
  - visual-research
  - anti-slop
status: verified
---

# Visual Research & Arahan Seni — Video 011

> **Design Read (`antislop` Part 3):**
> Reading this as: *vertical short-form science documentary explainer* for *pelajar & masyarakat umum Indonesia*, in a *clean luminous-lab hybrid 2D + 3D + real footage* style, dial **`ENERGY 2 / RHYTHM 3 / MOTION 3`**.

---

## 1. Palet Warna Resmi Video 011 (R-29: 3 Core + 1 Accent + Neutrals)

| Peran | Warna / HEX | Alasan 1 Baris (`antislop` R-31) |
|---|---|---|
| **Core 1 — Aqueous Cyan (Hidrofilik / Air)** | `#38BDF8` | Membedakan seketika sisi polar/air & kepala hidrofilik surfaktan dari fase minyak dengan kontras tinggi di latar gelap. |
| **Core 2 — Golden Amber (Minyak / Nonpolar)** | `#E5A93B` | Merepresentasikan warna optik alami minyak goreng/sebum sehingga penonton langsung mengenali lapisan minyak tanpa teks panjang. |
| **Core 3 — Deep Slate-Teal Canvas** | `#0C151F` | Memberi kedalaman mikroskopis bersih agar refleksi specular air, kilau amber minyak, dan warna putih busa menonjol tanpa silau neon. |
| **Accent — Clean Highlight Gold** | `#FDE047` | Dipakai hemat hanya untuk kata kunci penting di subtitle dan indikator status payoff. |
| **Neutrals** | `#F4F8FB` (busa/teks), `#CBD5E1` (label sekunder), `#162332` (surface panel) | Menjaga keterbacaan WCAG AA (>= 4.5:1) di layar ponsel. |
| **Studio Outro (`Saku.md`)** | `#EEF4FA` (latar terang bersih), `#1A2230` (teks utama) | Mempertahankan konsistensi identitas penutup SakuSains dengan Saku 100% solid tanpa gradient/glow. |

---

## 2. Tipografi & Kontras (R-06, R-25)

- **Typeface:** `'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif` — geometris modern, tegas pada ukuran ponsel, familiar untuk audiens Indonesia.
- **Subtitle Safe Area (Verified vs `https://cdn.owens.my.id/xmhE0imh.jpg`):**
  - Posisi: **`bottom: 420px`** (`~21.9%` dari tepi bawah pada `1080×1920`, duduk tepat di area lower-middle aman dari UI TikTok/Reels/Shorts).
  - Margin horizontal: **`84px`** kiri dan kanan (`maxWidth: 912px`).
  - Baris: **maksimal 2 baris** per tampilan, `fontSize: 36px`, `fontWeight: 700`.
  - Kontras: Teks putih `#FFFFFF` di atas panel gelap solid `rgba(12, 21, 31, 0.90)` (rasio kontras > 14:1, lolos WCAG AAA).
- **Aturan Em-Dash (R-02):** Nol karakter `—` pada `voice.txt`, subtitle, callout 2D, `publishing-kit.md`, dan `captionandtag.md`.

---

## 3. Arah Material PBR, Pencahayaan 3D & Upgrade vs Video 010

- **IBL Prosedural (`RoomEnvironment` + `PMREMGenerator`):** Menghasilkan pantulan halus realistis pada lapisan minyak mengilap, kubah droplet air, dan atom bola-batang tanpa tekstur HDR eksternal.
- **Tekstur Prosedural Deterministik (`proceduralTextures.ts`):**
  - Pori & kerutan mikro kulit manusia (*bump + roughness map* hangat matte-lembap).
  - Riak & ketebalan lapisan minyak amber (*bump map* + `clearcoat: 0.9`, `roughness: 0.14`).
  - Variasi kaustik halus pada bidang air laminar.
- **Resolusi 3D:** Di-benchmark pada VPS (`1080×1920` native vs `720×1280` 1.5x upscale) dan hasil nyatanya dicatat jujur di `qa-report.md`.
- **Pencahayaan 4 Titik:** Key warm (`#FFF6E8`), fill cool (`#9AD0F5`), rim crisp (`#DDF2FF`), hemisphere sky/ground alami. **Dilarang** bloom/glow neon generik.

---

## 4. Arah Upgrade 2D & Integrasi Hybrid

- **Menggantikan kartu kotak statis** dengan:
  1. **Animated SVG Leader Callouts** (garis penunjuk `stroke-dashoffset` draw-on menuju bagian molekul sebenarnya).
  2. **Diagram Ilmiah Animasi** (`PolarityDiagram.tsx` untuk $\delta^-/\delta^+$ dan sudut $104.5^\circ$; `SurfactantDiagram.tsx` untuk $-\text{COO}^-$ vs rantai hidrokarbon + catatan sabun vs deterjen; `BeforeAfterCard.tsx` untuk perbandingan air saja vs sabun + gosok + bilas).
  3. **Lottie-web Deterministik** (`clean-bubbles.json`, di-scrub via `goToAndStop`) sebagai aksen gelembung busa bersih pada transisi Shot 5/6/7.
  4. **Saku Articulated 2-Segment Arms** (`SakuCharacter.tsx`): sendi bahu & siku bergerak natural dengan anticipation/follow-through, tetap 100% sesuai `Saku.md`, tanpa `flipX`.

---

## 5. Checklist Keputusan Satu Baris (`antislop` R-31)

- **Mengapa 7 shot hybrid?** Agar cerita berangkat dari pengalaman fisik nyata (cuci tangan), menyelam ke kimia antarmuka 3D, lalu kembali ke dunia nyata untuk payoff yang mudah diingat.
- **Mengapa Saku hanya muncul di Shot 3 dan Shot 7?** Sesuai `Brand.md` & `Saku.md`, Saku hadir saat memberi konteks penting (memperkenalkan "dua sisi" molekul sabun) dan pada outro signature, bukan memadati layar mikroskopis.
- **Mengapa ada perbandingan sabun vs deterjen di diagram 2D (ringkas)?** Untuk menjaga akurasi kimia tanpa memecah fokus narasi utama 53 detik.
- **Mengapa tanpa glow/partikel acak berlebihan?** Partikel hanya mewakili molekul air, minyak, atau surfaktan yang dijelaskan narator agar layar tetap tajam di ponsel.
