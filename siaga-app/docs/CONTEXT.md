# CONTEXT: Siaga

Dokumen utama proyek. Perubahan baru dicatat di **§9 Log** (paling bawah). Isi lama jangan dihapus tanpa persetujuan tim.

## 1. Apa dan dari mana
Peta darurat offline untuk warga Kota Bandung. Titik bantuan resmi BPBD ditandatangani Ed25519 dan diverifikasi di HP tanpa internet. Tagline: *Tahu arah, walau tanpa sinyal.*

Siaga dibuat untuk sebuah lomba. Asalnya proyek Sigap, milik Joan (pemilik proyek ini). Fitur dan alurnya sama, sedangkan nama, design system, ikon, dan susunan layar dirombak total. Pengetahuan Sigap yang masih berlaku sudah disaring ke dokumen ini pada 27 Des 2026.

## 2. Aturan kerja tim
- Cek `DESIGN_SYSTEM.md` sebelum membuat atau mengubah layar.
- Bagian UI yang berulang dibuat satu komponen, bukan disalin.
- Peta memakai OpenStreetMap.
- Tampilan berbeda total dari Sigap, fiturnya tetap lengkap (PRD §5).
- Standar tampilan = siap production, bukan contoh asal jadi.
- Tiap perubahan berarti dicatat 1 baris di §9, supaya anggota lain dan AI bisa lanjut tanpa bertanya ulang.

## 3. Status sekarang (27 Des 2026)
| Bagian | Keadaan |
|---|---|
| Desain | Selesai: `ui/Siaga.figcraft` (di root repo), 50 layar (26 warga, 9 petugas, 15 admin), 169 komponen |
| Dokumen | PRD, Design System, Arsitektur, dan 2 skill proyek siap |
| Setup app (repo ini) | Selesai: paket, `app.json`, ikon aplikasi, Metro, ESLint, dokumen. Lihat `SETUP.md` |
| Kode app | Slicing UI Warga (26 layar) & Petugas lapangan (9 layar) selesai dengan data contoh; logika kripto/PMTiles/Nearby belum dihubungkan |
| `siaga-web/` | Belum dibuat |
| Kunci BPBD Siaga | Belum dibuat |

## 4. Data contoh
Semua nama orang, status, dan angka penyebaran adalah karangan. Tempatnya nyata, koordinat dari OpenStreetMap. Data yang sama harus muncul sama di semua layar.

### Waktu dan paket
- Jam di HP warga: 24 Des, 10.46. Paket **421** terbit 10.42 oleh Yusuf Hakim, 24 titik, 2,6 KB, 5 QR.
- Paket **420**: 21 titik, bawaan saat persiapan (01, 01b).
- Isi 421: 3 titik baru (Bangunan retak Jl. Sumatra, Dapur Umum Istiqamah, Toilet GOR Saparua) + 1 diubah (Pos Medis RS Bungsu jadi hampir penuh). Layar 08 menghitungnya sebagai 2 titik baru, 1 status, 1 zona bahaya.
- Sidik jari kunci induk `3FA8 61D0 ... 9E27 B45C`.

### Tempat (posisi warga `[107.6126, -6.9128]`)
| Tempat | Koordinat | Jarak jalan | Status |
|---|---|---|---|
| Posko GOR Saparua (tujuan utama) | `[107.61622, -6.90865]` | 901 m, 12 menit | Terisi 230/400, sisa 170 |
| Titik Cas Balai Kota | `[107.61025, -6.91096]` | 650 m | Buka sampai 22.00 |
| Toilet Taman Maluku | `[107.61516, -6.90938]` | 670 m | Tersedia |
| Pos Medis RS Bungsu | `[107.61333, -6.91864]` | 910 m | Hampir penuh |
| Dapur Umum Istiqamah | `[107.6225, -6.9079]` | 1,5 km | Buka 06.00 sampai 21.00 |
| Posko Lapangan Gasibu | `[107.62015, -6.90133]` | 2,2 km | Penuh |
| Bangunan retak Jl. Sumatra | `[107.6124, -6.9109]` | 210 m | Zona bahaya, radius 100 m |

### Orang
- Admin: Yusuf Hakim, Lestari.
- Petugas: Dewi Anggraini (GOR Saparua, kode HP `7C1E 40B9 D25A 93F6`, kunci sampai 31 Des 10.00), Rizky Maulana (relawan Mesh), Sinta Rahmawati (Gasibu, segera habis), Bayu Saputra (Gedebage, dicabut).
- Kiriman Dewi 10.40: hampir penuh, 368/400, air bersih habis. Belum masuk paket 421, jadi warga masih melihat 230/400.
- Keluarga Wiratama: Nadia (pembuat), Mama, Papa, Bagas (butuh bantuan), Eyang (belum ada kabar). Kode grup `736 204`, kode tambah anggota `518 467`.

### Arahan
- Darurat: "Waspada gempa susulan. Jauhi bangunan retak, tetap di area terbuka."
- Peringatan: "Air PDAM belum layak minum. Ambil air di titik resmi."
- Info: "Posko utama BPBD dibuka di Taman Tegallega."

Untuk data contoh yang dipasang di app, beri awalan "Simulasi" pada arahan supaya tidak dikira kejadian nyata.

## 5. Keputusan
Nomor 1 sampai 8 dibawa dari Sigap karena alasannya masih berlaku. Nomor 9 dan seterusnya khusus Siaga.
1. **Khusus Kota Bandung**, juga untuk demo lomba. Juri dari kota mana pun langsung paham cakupannya. Titik contoh dihapus saat rilis sungguhan; admin menambah titik asli.
2. **Tanpa login, PIN, atau password di HP.** Role petugas dikenali dari sertifikat, berlaku 7 hari.
3. **Kunci induk hanya di laptop posko**, terenkripsi passphrase, wajib punya cadangan. Tidak pernah ke server.
4. **Web admin tahap 1 tanpa backend.** Data di browser laptop posko.
5. **Tiap terbit = paket penuh, terkompresi, dipecah jadi QR berseri.** Satu QR besar tidak terbaca kamera murah.
6. **Navigasi memakai garis rute di peta**, menghindari zona bahaya, bekerja offline.
7. **Data tampil hanya setelah Ed25519 lulus**, termasuk saat pengembangan.
8. **Peta OpenStreetMap**, dipotong di HP, 15 km sekitar rumah.
9. **Tema papan evakuasi** (26 Des): biru rambu + oranye, Barlow, Phosphor solid. Halaman depan = papan arah, bukan peta. Tab: Arah, Peta, SOS, Keluarga, Data.
10. **Arahan resmi tampil di halaman depan** dan lengkap di tab SOS.
11. **Awalan format data Siaga sendiri** (`SIAGA1`, `SIAGAQ`, `SIAGAK1`, `SIAGAC1`, `SIAGAU1`) dan kunci BPBD sendiri (27 Des, usulan agent). Alasan: data dan kunci dua proyek tidak boleh saling diterima.
12. **Kode Sigap tidak dipindahkan** (27 Des, user). Boleh dibaca sebagai rujukan, menyalin perlu persetujuan.
13. **Satu repo untuk seluruh folder `siaga/`** (27 Des, permintaan Joan), remote `joanpurbaa/siaga`. Alasan: `.git` di dalam `siaga-app/` membuat isinya tidak ikut ter-push dari folder induk.

## 6. Cara jalan
- Pasang, jalankan, dan cek: `SETUP.md`.
- Lokasi palsu di emulator: `adb shell appops set com.android.shell android:mock_location allow`, lalu `adb shell cmd location providers add-test-provider gps`, `set-test-provider-enabled gps true`, `set-test-provider-location gps --location -6.9128,107.6126 --accuracy 5`. Ulangi untuk `fused` dan `network`. Lebih mudah bila `adb emu geo fix 107.6126 -6.9128` jalan di emulatormu.
- Lihat desain sebagai gambar (butuh FigCraft, huruf Barlow, dan Barlow Condensed): `figcraft-cli export Siaga.figcraft --page "02 Warga (HP)" --out <folder> --scale 2`. Halaman lain: `01 Design system dan komponen`, `03 Petugas lapangan (HP)`, `04 Admin BPBD (web)`. Di Mac, CLI ada di `/Applications/FigCraft.app/Contents/MacOS/`.
- Graph kode, bila graphify terpasang: `graphify update .`

## 7. Pitfall yang sudah terbukti di Sigap
**App dan native**
- MapLibre, kamera, dan file system rusak saat Expo merender web. Karena itu web dimatikan di `app.json` (`platforms`). Jangan dinyalakan lagi.
- "Cannot find native module ..." berarti app di HP dibuat sebelum modul itu ditambahkan. Pasang ulang build terbaru, bukan ubah kode.
- `expo-nearby-connections` 1.1.1 tidak menyertakan `android/fix-prefab.gradle`, sehingga build gagal. Sudah diatasi lewat `postinstall` di `package.json` yang menyalin file itu dari `react-native-nitro-modules`.
- Build debug mengambil JS dari Metro. Demo offline wajib memakai build rilis.
- `FlatList inverted` di Android membuat tampilan kosongnya terbalik. Tampilkan keadaan kosong di luar daftar.
- Komentar `//` di dalam props JSX gagal typecheck. Pakai `/* */`.
- Ikon Phosphor diimpor dari paket utama menarik semua ikon: bundle Android 9,4 MB, impor per berkas 3,2 MB (diukur 27 Des).
- `postinstall` proyek tidak jalan saat menambah paket (`npm install <nama>`). Jalankan `npm install` polos sesudahnya, kalau tidak build Android gagal karena `fix-prefab.gradle` hilang.
- `tsc` di clone baru gagal soal CSS karena `expo-env.d.ts` belum ada. Pakai `npm run typecheck`, script itu membuatnya dulu.
- Android butuh satu nama keluarga huruf per ketebalan. Jangan mengandalkan `fontWeight` untuk huruf kustom.

**Peta dan rute**
- Prop gaya yang dihapus tidak kembali ke awal di MapLibre native. Selalu isi `line-dasharray` (`[1, 0]` = garis penuh).
- Ref kamera belum ada saat efek pertama. Coba ulang sampai ada.
- Arsip harian Protomaps dihapus server setelah sekitar seminggu. Pakai arsip sendiri.
- Persimpangan bisa hilang dari tile yang disederhanakan: rute 450 m sempat menjadi 1,2 km.

**Data dan kejujuran**
- Jam tampil memakai waktu lokal HP. Zona waktu yang dipatok pernah membuat jam meleset 1 jam.
- Umur data memakai waktu terbit paket. Memakai waktu diterima membuat data lama tampak baru.
- Teks yang mengaku fitur sudah jalan padahal belum ("3 HP di sekitar") sempat lolos ke app. Desain Siaga memuat teks seperti itu, jadi hubungkan ke data nyata atau tulis "Segera hadir".
- Paket 21 titik menghasilkan 15 QR tanpa kompresi, 5 QR dengan kompresi.

**Web admin**
- Next merusak `import.meta.url` di worker MapLibre. Sajikan worker dari `public/` dan pakai `setWorkerUrl`.
- Dengan `cacheComponents`, halaman disembunyikan, bukan dilepas. Reset sendiri state yang terikat ke objek peta.
- Next 16 berbeda dari yang diingat model. Baca `node_modules/next/dist/docs/` dulu.

## 8. Sisa dan pertanyaan terbuka
**Perlu jawaban Joan**
- [ ] Id aplikasi `id.siaga.app` (sudah dipasang di `app.json`) cocok? Tidak bisa diganti setelah masuk toko aplikasi.
- [ ] `LICENSE` masih milik template Expo. Ganti dengan lisensi tim?
- [ ] Lomba apa, tenggatnya kapan, dan apa yang dinilai (app jalan, proposal, atau pitch)? Ini menentukan fitur mana yang dikerjakan dulu.
- [ ] Apa aturan orisinalitas lombanya? Fitur Siaga sama dengan Sigap yang sudah publik di GitHub. Bila ada syarat pernyataan karya, sebutkan hubungan itu dengan jujur.
- [ ] Kode inti yang tidak terlihat (verifikasi, rute, unduh peta) ditulis ulang, atau boleh disalin dari Sigap lalu disesuaikan?
- [ ] Web admin dibuat di repo sendiri (`siaga-web`)?
- [ ] Item bertanda (?) di `ARCHITECTURE.md`.

**Selisih desain yang harus diputuskan saat ngoding**
- [ ] Layar 01 menulis peta 18 MB. Hasil nyata di Sigap untuk 15 km adalah sekitar 30 MB. Tampilkan ukuran asli.
- [ ] Layar 11 menulis aplikasi 24 MB. Build rilis Sigap 64 MB, dan pondasi Siaga tanpa fitur sudah 57 MB (arm64), jadi target PRD < 25 MB tidak realistis dengan stack ini. Tampilkan ukuran asli atau hilangkan angkanya.
- [ ] Awalan pengumuman `[BPBD BANDUNG] ` memakai kurung siku yang dihitung 2 karakter di SMS. Layar 33 menulis 82 karakter, seharusnya 84 menurut hitungan SMS.

**Urutan kerja usulan**
1. Bersihkan template, isi `theme.ts`, pasang huruf (`SETUP.md` §3).
2. Komponen dasar + 5 tab.
3. Format paket, verifikasi, paket contoh Bandung dengan kunci Siaga.
4. Peta offline, daftar, detail, rute.
5. Scan QR berseri, data, SOS, mode hemat.
6. Petugas, lalu web admin, lalu grup keluarga.
7. Build rilis dan tes di HP fisik.

## 9. Log (terbaru di bawah)
- 26 Des: Desain Siaga dibuat (permintaan user: fitur sama dengan Sigap, tampilan beda total). 50 layar + 169 komponen. Verifikasi: semua layar dirender dan diperiksa.
- 27 Des: Pengetahuan Sigap dipindahkan dan disesuaikan ke Siaga (permintaan user; tanpa FigCraft dan kode Sigap): AGENTS, CONTEXT, PRD, Design System, Arsitektur, 2 skill. Data Palu, peta 50 km, dan login admin yang sudah tidak berlaku tidak ikut. Verifikasi: token dan nama komponen dicocokkan otomatis dengan sumber desain.
- 27 Des: Knowledge dan resep setup ditambahkan ke `siaga-app/` (permintaan user): `SETUP.md`, `CLAUDE.md`, README Siaga, aturan inti di `AGENTS.md`, tautan skill lokal. Nama ikon Phosphor di DS dikoreksi (akhiran `Icon`). Verifikasi: resep dijalankan di salinan sementara sampai APK rilis terbuka di emulator; kode template belum diubah.
- 27 Des: Setup `siaga-app` selesai tanpa menyentuh `src/` (permintaan Joan, kode dikerjakan tim): paket, `app.json`, ikon aplikasi dari logo Siaga, Metro, ESLint, script. Dokumen dipindahkan ke `docs/` di repo ini supaya ikut ter-clone. Verifikasi: di salinan bersih, `npm ci`, typecheck, lint, dan `expo-doctor` 20/20 lolos; APK rilis arm64 (57 MB) terbuka di emulator dengan ikon dan splash Siaga; `reset-project` juga dicoba. iOS dan Windows belum dites.
- 27 Des: Repo digabung ke folder induk `siaga/` (permintaan Joan). `.git` lama `siaga-app` (1 commit template) dipindah ke `~/Dev/work/siaga-app.git.bak`, `.gitignore` induk ditambahkan, `Siaga.figcraft` tetap di luar repo. Verifikasi: isi staging dipindai, tanpa env, kunci, atau `node_modules`.
- 27 Des: `ui/Siaga.figcraft` dimasukkan ke repo (permintaan Joan), dokumen yang menyebutnya di luar repo disesuaikan. Verifikasi: hash berkas di commit sama dengan berkas lokal.
- 29 Des: Reset template Expo, pasang `theme.ts`, font Barlow/Barlow Condensed, komponen dasar DS, dan slicing UI Warga (26 layar) + Petugas lapangan (9 layar) dengan data contoh Bandung. Verifikasi: `npm run typecheck` dan `npm run lint` (0 error) lolos.
- 30 Des: Penyelarasan 1:1 UI Warga (5 tab + layar stack) mengikuti komponen Halaman 1 `Siaga.figcraft` (radius 6/8/10, shadow hanya untuk overlay peta `KartuTitik`/`RelKategori`/`Pin`, ubin 3x2 halaman depan, pita darurat, bar navigasi dengan ikon Phosphor yang sesuai). Verifikasi: `npm run typecheck`, `npm run lint` (0 error), dan 5 tab diperiksa lewat screenshot di emulator `Medium_Phone_API_37.0`.
