# AGENTS.md: Siaga

Siaga: peta darurat offline-first untuk warga Kota Bandung. Titik bantuan resmi BPBD disebar lewat QR posko, Mesh, dan SMS 2G, ditandatangani Ed25519, diverifikasi di HP tanpa internet. Tagline: *Tahu arah, walau tanpa sinyal.*

User menulis Indonesia santai (gua/lu). Balas dengan bahasa yang sama.

## Protokol sesi (semua model dan tool, wajib)
Konteks proyek hidup di repo, bukan di memori model.
- **Mulai:** baca `docs/CONTEXT.md`, lalu jalankan `git -C siaga-app log --oneline -10` dan `git -C siaga-app status --short`. Jangan minta user menjelaskan ulang yang sudah tercatat.
- **Selama:** keputusan yang mengubah arah masuk `docs/CONTEXT.md` §5 beserta alasannya. Pertanyaan terbuka masuk §8.
- **Akhir tiap perubahan berarti:** tambah 1 baris di §9 (`- <tgl>: <apa dan kenapa>. <verifikasi>`), perbarui §3/§8 bila status berubah.
- **Ganti model di tengah kerja:** tulis blok `Handoff` di bawah §9. Hapus bila sudah tidak berlaku.
- Isi lama `CONTEXT.md` jangan diubah atau dipadatkan tanpa izin user. Menambah boleh.
- Jangan commit atau push tanpa diminta. Push selalu dilakukan user.

## Baca dulu (urut)
1. `docs/CONTEXT.md`: status, data contoh, keputusan, pitfall, sisa kerja, log.
2. `docs/DESIGN_SYSTEM.md`: acuan visual. Wajib dicek sebelum mengubah UI (desain maupun kode).
3. `docs/ARCHITECTURE.md`: stack, format data, alur. Item bertanda (?) belum diputuskan: tanya user dulu.
4. `docs/PRD.md`: fitur W-01..W-10, A-01..A-08, NFR.

## Peta folder
- `siaga-app/`: app Expo SDK 58 (warga + petugas lapangan), kode dikerjakan tim. Setup sudah selesai (`siaga-app/SETUP.md`).
- `docs/`: tautan ke `siaga-app/docs/`. Satu sumber, ikut ter-push bersama app.
- `ui/Siaga.figcraft`: desain final, 50 layar, tidak ikut repo. Berkas biner, buka lewat FigCraft atau `figcraft-cli`.
- `siaga-web/`: web Admin BPBD. **Belum dibuat.**
- Folder induk `siaga/` = satu repo git untuk semuanya (`origin`: github.com/joanpurbaa/siaga, publik). `siaga-app/` tidak punya `.git` sendiri lagi.

## Mac Joan
- npm: `export NPM_CONFIG_USERCONFIG=~/.hermes/cache/scratch/empty.npmrc` (tanpa ini bisa EALLOWSCRIPTS).
- Emulator: `~/Library/Android/sdk/emulator/emulator -avd Medium_Phone -dns-server 8.8.8.8,1.1.1.1` (DNS bawaan AVD rusak, `adb emu geo fix` tidak jalan).
- Xcode belum terpasang, jadi iOS belum bisa dibuild.
- Berkas desain dibuat script `~/Dev/work/sigap/ui/build/siaga/`. Script itu menulis ke folder Sigap dan tidak memuat editan manual, jadi hasilnya jangan disalin ke sini setelah `Siaga.figcraft` diubah.

## Batas dengan Sigap
Siaga berawal dari proyek Sigap (`~/Dev/work/sigap`): fitur dan alurnya sama, tampilannya beda total.
- Token, komponen, ikon, huruf, dan susunan layar Sigap tidak dipakai di sini.
- Kode Sigap tidak ikut dipindahkan. Boleh dibaca sebagai rujukan; menyalin file darinya butuh persetujuan user.
- Kunci, awalan format data, dan id aplikasi harus milik Siaga sendiri (`docs/ARCHITECTURE.md` §5).

## Aturan kerja
- Agent utama mengerjakan kode langsung, tanpa sub agent, sampai user bilang lain.
- Komponen dulu: elemen yang muncul lebih dari sekali = 1 komponen + varian lewat props. Nama sama dengan komponen FigCraft.
- Token hanya di satu berkas per proyek: `siaga-app/src/constants/theme.ts`, nanti `siaga-web/app/globals.css`. Tanpa hex atau ukuran huruf mentah di komponen.
- UI tidak menyentuh storage atau kripto langsung; lewat `src/features/` dan `src/data/`.
- Data resmi tampil **hanya** setelah verifikasi Ed25519 lulus, termasuk di mode dev.
- Kunci privat tidak pernah di-hardcode, di-commit, di-log, atau dikirim ke server. Passphrase diketik user sendiri, jangan diminta lewat chat.
- Teks UI harus jujur: fitur yang belum jalan tampil sebagai "Segera hadir", bukan angka karangan.
- Selesai = sudah dijalankan (typecheck, lint, app terbuka, screenshot dibanding frame), bukan cuma ditulis.

## Skill
| Kapan | Skill |
|---|---|
| Kode UI/fitur app dari desain | `figcraft-to-expo` (proyek, `docs/skills/`) |
| Kode UI/fitur web admin dari desain | `figcraft-to-next` (proyek, `docs/skills/`) |
| Struktur, routing, config native Expo | `expo-overview` dulu, lalu `expo-router`, `expo-dev-client`, `expo-animation` |
| Performa React / React Native | `vercel-react-native-skills`, `vercel-react-best-practices` |
| Error build / Metro / runtime | `systematic-debugging` |
| State yang belum digambar (loading, error) | `deslop-ui`, tetap tunduk pada DS |
| Sebelum commit | `deslop` pada diff |

## graphify
Tiap proyek kode punya graph sendiri di `graphify-out/` (lokal, gitignored). Jalankan dari folder proyeknya, mis. `cd siaga-app`.
- Sebelum grep atau membuka file: `graphify query "<pertanyaan>"`, `graphify explain "<simbol>"`, `graphify affected "<simbol>"`. Lalu buka hanya baris yang ditunjuk.
- Setelah mengubah kode: `graphify update .` (tanpa biaya API, sekaligus membuat graph bila belum ada).
