---
name: figcraft-to-expo
description: Use when building Siaga mobile UI. Slices FigCraft into Expo.
---

# FigCraft ke Expo (Siaga)

## 1. Sebelum menulis kode
- Langkah `SETUP.md` §3 (bersihkan template, token, huruf) harus sudah selesai. Bila belum, kerjakan itu dulu.
- Butuh `ui/Siaga.figcraft` (di root repo). Bila tidak bisa dibuka, minta ekspor ke pemilik proyek; jangan menebak tampilannya.
- Baca `docs/CONTEXT.md` (§3, §7, §8), `docs/DESIGN_SYSTEM.md`, dan `docs/ARCHITECTURE.md` §9 untuk route.
- Cari kode lewat graph dulu: `graphify query "<pertanyaan>"`. Buka hanya file yang ditunjuk.
- API Expo: `npx @expo/agent-cli docs:search <kata kunci>`, jangan dari ingatan.

## 2. Ambil angka dari desain, jangan menebak
1. Render frame: `figcraft-cli export Siaga.figcraft --page "02 Warga (HP)" --out <folder> --scale 2` (path CLI di CONTEXT §6). Petugas ada di halaman `03 Petugas lapangan (HP)`.
2. Lewat FigCraft MCP: buka `Siaga.figcraft`, lalu `design_context(ids=[...])` untuk ukuran, jarak, dan huruf; `export_assets` untuk gambar.
3. Token dan aturan: `docs/DESIGN_SYSTEM.md`.

Nama komponen di kode = nama di FigCraft (`PitaArahan`, `KartuTitik`, `BarisTitik`). Varian = props, bukan file baru.

## 3. Token
- Semua di `src/constants/theme.ts`: warna DS §2, huruf §3, ukuran §5. Isi template Expo di file itu diganti.
- Komponen tidak menulis hex atau ukuran huruf mentah.
- Huruf: satu nama keluarga per ketebalan (`Barlow_600SemiBold`, `BarlowCondensed_700Bold`), tanpa `fontWeight`.
- Mode hemat memakai token `dark.*`, bukan mengikuti tema sistem.

## 4. Standar
- Ikon `phosphor-react-native`, impor per berkas (`SETUP.md` §3), bobot sesuai DS §4. Panah arah = SVG sendiri yang diputar.
- Papan rambu (DS §5.3) satu komponen `Papan`, dipakai ulang di semua layar.
- Safe area lewat `react-native-safe-area-context`. Angka 44 dan 26 di desain hanya mockup.
- Area sentuh minimal 44 x 44. Satu tombol `utama` per layar.
- Tombol dan ikon punya `accessibilityLabel`. Status dibacakan, bukan hanya diberi warna.
- UI tidak menyentuh storage atau kripto. Lewat `src/features/` dan `src/data/`.
- Data contoh harus sama dengan CONTEXT §4.
- Fitur yang belum jalan tampil "Segera hadir".

## 5. Selesai bila
- `npx @expo/agent-cli typecheck` dan `lint` tanpa error, `smoke --android` lolos.
- Screenshot dibandingkan dengan frame yang sama: jarak, warna, teks, tombol.
- 1 baris di CONTEXT §9, lalu `graphify update .`.
