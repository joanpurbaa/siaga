# Arsitektur Siaga

> Status 27 Des 2026: **rencana, belum ada kode fitur.** Paket di §2 sudah terpasang, `src/` masih template Expo. Pendekatan di sini sudah dicoba di proyek Sigap; bagian yang belum terbukti disebut di §10. Item bertanda (?) belum diputuskan: tanya user dulu.

## 1. Folder
```
siaga-app/               repo ini: Expo SDK 58, warga + petugas
  AGENTS.md, CLAUDE.md   aturan kerja untuk AI
  SETUP.md               cara pasang dan langkah awal ngoding
  docs/                  CONTEXT, PRD, DESIGN_SYSTEM, ARCHITECTURE, skills/
  src/                   kode app (masih template)
siaga-web/               Next.js, Admin BPBD (belum dibuat, di luar repo ini)
Siaga.figcraft           desain (di `ui/` pada root repo)
```

## 2. Stack app
Terpasang: Expo `~58.1.5`, React Native `0.88.2`, React `19.3.0`, Expo Router `~58.1.2`, Reanimated `4.7.1`, TypeScript `~6.0.3`, `typedRoutes` dan `reactCompiler` aktif.

| Kebutuhan | Pilihan | Alasan |
|---|---|---|
| Build | Dev client, bukan Expo Go | MapLibre dan Nearby butuh modul native |
| Platform | Android dulu, iOS menyusul. Tanpa web | MapLibre RN, kamera, dan file system tidak punya versi web |
| Peta | `@maplibre/maplibre-react-native` + PMTiles OpenStreetMap | Legal offline (ODbL). Atribusi `© OpenStreetMap` wajib tampil |
| Potong peta di HP | `pmtiles` + `fflate`, HTTP range | Aplikasi tetap kecil, peta ikut lokasi rumah |
| Rute | A* di HP, graph dari tile yang sudah terunduh (`@mapbox/vector-tile`, `pbf`) | Rute selalu ikut jalan yang tergambar, tanpa server |
| Kripto | `@noble/curves`, `@noble/hashes`, `@noble/ciphers`, acak dari `expo-crypto` | JS murni, bisa dites di Node |
| Simpan data | `expo-file-system` (JSON); kunci petugas di `expo-secure-store` | Cukup untuk MVP |
| Scan QR | `expo-camera` | Tanpa pustaka tambahan |
| Buat QR | `qrcode` + `react-native-svg` | JS murni |
| Mesh dan keluarga | `expo-nearby-connections` (Google Nearby, `P2P_CLUSTER`) | Tanpa internet dan hotspot |
| Lokasi, baterai, kecerahan, getar | `expo-location`, `expo-battery`, `expo-brightness`, `expo-haptics` | Modul Expo |
| Huruf | `@expo-google-fonts/barlow`, `@expo-google-fonts/barlow-condensed` | DS §3 |
| Ikon | `phosphor-react-native` (butuh `react-native-svg`) | DS §4 |

Pasang paket lewat `npx @expo/agent-cli install <paket>` supaya versinya cocok dengan SDK.

## 3. Peta offline
- **Arsip:** `https://pub-75bacbc5b0ca4dc4940096b3f5e20712.r2.dev/bandung.pmtiles` (82 MB, z0 sampai 15). Milik user, dibuat untuk Sigap, boleh dipakai saat pengembangan. `r2.dev` dibatasi lajunya; bucket dan domain sendiri untuk Siaga (?).
- **Wilayah layanan:** bbox `[107.24, -7.32, 107.95, -6.80]` (Kota + Kabupaten Bandung). Pusat `[107.61, -6.92]`. GPS di luar bbox diganti pusat kota dan UI menampilkan pemberitahuan (layar 03b).
- **Saat persiapan:** 15 km sekitar rumah, z15. Unduhan tersimpan bertahap dan lanjut dari titik putus. Tanpa sinyal, warga tetap bisa masuk.
- **Setelah gempa:** saat app terbuka, cek BMKG `gempaterkini.json` tiap 60 detik. Gempa M5+ dalam 24 jam yang zona rusaknya mencapai rumah (M5: 25 km, M6: 50 km, M7+: 100 km, perkiraan kasar) memperluas peta: zona z14, lalu 25 km rumah z15.
- **App tertutup:** pemicu gempa butuh server + push (?).
- Gaya peta: palet DS §2.8. Huruf peta (glyph) harus ikut di aplikasi supaya label tampil offline.

## 4. Rute dan arah
- Graph jalan dibangun dari tile z15 di sekitar perjalanan. Jalan tol dilewati. Simpul pada persilangan dan ujung buntu disambung, karena penyederhanaan tile bisa menghilangkan persimpangan.
- Biaya jalan di zona bahaya x25 dengan margin 30 m, jadi rute memutar bila ada jalan lain. Bila tidak ada, UI wajib memberi peringatan.
- Urutan: rute offline, rute online OSRM (`routing.openstreetmap.de`, hanya untuk demo), garis lurus putus-putus.
- **Panah arah** (02, 05, 06, 10): sudut = arah ke tujuan dikurangi arah hadap HP. Tanpa sensor kompas, panah memakai utara dan teks mata angin tetap tampil. Perilaku saat kompas belum akurat (?).

## 5. Format data Siaga
Awalan dibuat baru supaya data Siaga dan Sigap tidak saling terbaca. Belum ada kode yang memakainya, jadi masih murah diubah.

| Format | Isi |
|---|---|
| `SIAGA1.<deflate JSON, base64url>.<tanda tangan>` | Paket resmi BPBD |
| `SIAGAQ.<hash 8 digit>.<i>.<n>.<bagian>` | Satu QR dari paket berseri |
| `SIAGAK1.<kunci publik>` | Kunci publik HP petugas |
| `SIAGAC1.<sertifikat>.<tanda tangan BPBD>` | Sertifikat petugas |
| `SIAGAU1.<sertifikat>.<ttd BPBD>.<kiriman>.<ttd HP>` | Kiriman petugas |

Aturan:
- Tanda tangan mencakup awalan, supaya satu jenis data tidak bisa dipakai sebagai jenis lain. Verifikasi dulu, baru dekompresi.
- JSON hanya ASCII (`\uXXXX`), karena byte dipetakan langsung ke karakter.
- QR berseri: 600 karakter per QR, maksimal 40 bagian, urutan bebas. Bagian tidak membuktikan apa pun; hasil gabungan tetap diverifikasi. Layar 07b menjanjikan bagian tersimpan setelah layar ditutup, jadi simpan ke disk, bukan hanya memori.
- Hanya kunci publik BPBD Siaga yang dipercaya. Buat pasangan kunci baru, jangan pakai kunci Sigap.
- Kunci publik ditanam di app dan web. Mengganti kunci = memperbarui app.

### 5.1 Isi paket
`{ v: 1, id, kind: 'full' | 'delta', issuer, issuedAt, points[], announcements[], revoked?, removed? }`
- **Titik:** `id, cat, name, short, addr, lngLat, status, updatedAt`, opsional `statusLabel, cap [isi, total], hours, services, note, phone, radius`.
- `cat`: `pengungsian | air | medis | toilet | cas | bahaya`. `status`: `tersedia | terbatas | penuh`. Label UI ada di DS §2.5 dan §2.6.
- **Arahan:** `id, level (darurat | peringatan | info), at, until?, text, short`. Arahan yang lewat `until` tidak tampil sebagai aktif.

### 5.2 Aturan gabung
- Admin selalu menerbitkan paket `full`. Delta tidak bisa menghapus titik dan bermasalah bila warga melewatkan satu paket.
- Kiriman petugas dibandingkan per titik lewat `updatedAt`. Paket lama tidak boleh menghapus status petugas yang lebih baru.
- `revoked` (kunci petugas dicabut) dan `removed` (titik dihapus) bersifat kumulatif.
- Umur data dihitung dari waktu terbit, bukan waktu diterima.
- App menyimpan teks paket mentah dan memverifikasinya ulang tiap dibuka.

### 5.3 SMS
Karakter GSM-7 dasar saja, maksimal 160 per bagian, tanpa `~ ^ { } [ ] \ |` dan simbol euro. Pengecualian: awalan pengumuman `[BPBD BANDUNG] ` memakai kurung siku yang dihitung 2 karakter masing-masing, jadi penghitung harus memperhitungkannya atau awalannya diganti (?). Bentuk contoh ada di layar 32. Cara verifikasi tanda tangan dari SMS dan pembacaan SMS di Android (?). iOS tidak mengizinkan membaca SMS, jadi pakai salin-tempel.

## 6. Peran petugas
Role = ada atau tidaknya sertifikat sah di HP.
1. HP membuat kunci Ed25519, disimpan di SecureStore, lalu menampilkan `SIAGAK1` (24).
2. Admin memindai, mencocokkan 16 digit kode HP, mengisi nama dan posko, menandatangani (35b, 35c).
3. HP memindai `SIAGAC1` (25). Diterima hanya bila ditandatangani BPBD, milik HP ini, sudah berlaku, belum habis, dan tidak dicabut.
4. Masa berlaku 7 hari. Toleransi jam 5 menit. Kunci harus masih berlaku saat kiriman **diterima**, supaya tanggal mundur tidak menolong kunci yang habis.
5. Petugas hanya boleh mengubah status posko sendiri dan menambah titik dengan awalan id miliknya. Catatan maks 120 karakter, nama maks 60. Zona bahaya dari petugas radius tetap 100 m tanpa pilihan status.
6. Menghapus app = kunci hilang = aktivasi ulang.

## 7. Grup keluarga
- Satu grup per HP, minimal 2 orang, tanpa chat pribadi. Grup baru disimpan setelah orang kedua berhasil bergabung.
- Kode 6 angka berlaku 5 menit dan tidak pernah dikirim. HP yang bergabung mengirim bukti HMAC. Lima kali salah menutup kode.
- Pesan maks 200 karakter, dienkripsi XChaCha20-Poly1305 dengan kunci grup.
- Titip pesan: HP lain membawa amplop tersegel tanpa bisa membacanya. Berlaku 24 jam, maksimal 8 lompatan, buang duplikat lewat `msgId`.
- Disimpan di `siaga-family.json`, **terpisah total** dari data resmi `siaga-state.json`. Pesan tidak pernah boleh menjadi pin atau arahan.
- Nama siaran Nearby memakai awalan sendiri `SIA1|`.
- Android dan iPhone tidak bisa saling terhubung (Google Nearby dan Apple Multipeer berbeda).

## 8. Web admin
Next.js + Tailwind v4 (rencana, mengikuti yang jalan di Sigap). `maplibre-gl` + `pmtiles`, huruf lewat `next/font/google`, ikon `@phosphor-icons/react`.
- **Tanpa backend di tahap 1:** draf, riwayat, dan daftar petugas tersimpan di browser laptop posko. Hanya laptop yang punya kunci bisa menerbitkan.
- **Kunci induk:** dibuat di browser, dienkripsi AES-256-GCM dengan kunci dari passphrase (PBKDF2-SHA256, 600.000 putaran, minimal 12 karakter). Isi kunci hanya ada di memori selama terbuka, terkunci lagi setelah 15 menit tidak dipakai. Cadangan `siaga-key-backup.json` wajib diunduh sebelum lanjut.
- **Aturan terbit:** titik harus di dalam wilayah layanan dan punya nama. Nomor paket naik satu tiap terbit. Paket tidak bisa diubah setelah terbit.
- Kiriman petugas masuk draf dulu, tidak langsung terbit.
- Kode format data di web dan app harus identik. Buat satu cek otomatis yang gagal bila berbeda.
- Hosting web dan pembatasan akses admin (?).

## 9. Usulan route app
| Layar | Route di `src/app/` |
|---|---|
| 01, 01b | `onboarding` |
| 02 Arah | `(tabs)/index` |
| 03, 03b, 04, 04b | `(tabs)/peta` (sakelar Peta/Daftar di satu layar) |
| 11 SOS | `(tabs)/sos` |
| 12, 16 | `(tabs)/keluarga` |
| 09 Data | `(tabs)/data` |
| 05, 05b | `titik/[id]` |
| 06, 06b | `jalan/[id]` |
| 07, 07b, 08, 08b | `scan` |
| 10 | `hemat` |
| 13, 14, 14b, 15, 17, 18 | `keluarga/{buat,kode,gabung,tambah,anggota}` |
| 24, 27 | `aktivasi/index` |
| 25, 26, 26b | `aktivasi/scan` |
| 20 sampai 23 | `petugas/{index,tambah,qr,riwayat}` |

Susunan `src/`: `app/` (route), `components/{ui,peta,scan,keluarga}/`, `features/` (logika murni dan hook), `data/` (store, tipe, kunci publik), `constants/theme.ts` (token).

## 10. Belum terbukti
| Hal | Keadaan di Sigap |
|---|---|
| Paket BPBD lewat Mesh dan SMS | Belum pernah dibuat |
| Kiriman petugas lewat Mesh ("menunggu HP relawan", layar 23) | Belum pernah dibuat, baru lewat QR |
| Bagikan aplikasi lewat Wi-Fi Direct | Belum pernah dibuat |
| Grup keluarga antar HP | Kode ada, belum dites di 2 HP fisik |
| Titip pesan saat app di latar belakang | Belum ada, butuh foreground service |
| Scan QR berseri dan tanda tangan web dari ujung ke ujung | Kode ada, belum dites |
| Compile iOS | Terhalang, Xcode belum terpasang di Mac ini |
