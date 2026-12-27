---
name: figcraft-to-next
description: Use when building Siaga admin web UI. Slices FigCraft to Next.js.
---

# FigCraft ke Next.js (web Admin Siaga)

Folder `siaga-web/` belum dibuat. Tanya user sebelum membuatnya (CONTEXT §8).

## 1. Sebelum menulis kode
- Baca `docs/CONTEXT.md` (§3, §7, §8), `docs/DESIGN_SYSTEM.md` (§5.2, §6, §9), dan `docs/ARCHITECTURE.md` (§5, §8).
- Next.js 16 berbeda dari ingatan model: baca `siaga-web/node_modules/next/dist/docs/` dulu.
- Setelah ada kode: `cd siaga-web && graphify query "<pertanyaan>"` sebelum membuka file.

## 2. Desain
- Halaman FigCraft `04 Admin BPBD (web)`, layar 30 sampai 37c, 1440 x 900. Render dengan `figcraft-cli export` (CONTEXT §6) atau baca lewat FigCraft MCP.
- Susunan: bilah navy 64 di atas, tanpa sidebar. Halaman Peta = daftar kiri 340 + peta penuh + panel ubah 352 + laci terbit.
- Tinjau dan tanda tangan = halaman sendiri dengan 3 tahap, bukan modal. Kunci petugas dan terima kiriman = dialog bertahap 920 x 600.

## 3. Usulan route
| Layar | Route |
|---|---|
| 30, 36, 36b | `/peta` |
| 31 | `/peta/tinjau` |
| 32 | `/paket` |
| 33, 33b | `/pengumuman` |
| 34 | `/riwayat` |
| 35 sampai 35d | `/petugas` |
| 37, 37b, 37c | gerbang kunci, tampil sebelum halaman lain |

## 4. Standar
- Token hanya di `siaga-web/app/globals.css` (`@theme`, Tailwind v4), nilainya sama dengan `theme.ts` app.
- Huruf Barlow dan Barlow Condensed lewat `next/font/google`. Ikon `@phosphor-icons/react`.
- Server Component secara bawaan, `"use client"` hanya untuk bagian interaktif.
- Format data identik dengan app, dijaga satu cek otomatis.
- Kunci privat tidak pernah masuk React state, log, URL, server, atau disk tanpa enkripsi.
- Target klik 44, fokus keyboard terlihat, tetap bisa dipakai di lebar 1280.

## 5. Selesai bila
- Typecheck, lint, dan `npm run build` tanpa error.
- Halaman dibuka di browser dan dibandingkan dengan frame-nya.
- 1 baris di CONTEXT §9, lalu `graphify update .` dari `siaga-web/`.
