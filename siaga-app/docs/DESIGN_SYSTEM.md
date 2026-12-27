# Design System: Siaga

**Versi:** 1.0 (27 Des 2026)
**Sumber visual:** `Siaga.figcraft` (tidak ada di repo ini, minta ke Joan). Halaman 01 berisi token dan 169 komponen, halaman 02 sampai 04 berisi 50 layar.
**Aturan:** baca dokumen ini sebelum mengubah layar apa pun, di FigCraft maupun di kode. Bila berkas FigCraft dan dokumen ini berbeda, tanya user mana yang benar.

## 1. Gagasan
Bahasa visual Siaga adalah **papan evakuasi dan rambu jalan Indonesia**: plat biru bergaris tepi putih, huruf condensed, piktogram solid, sudut tegas. Orang yang panik sudah mengenal bentuk ini dari jalan raya.

Tujuh aturan tetap:
1. Papan biru bergaris tepi hanya untuk arah dan keputusan paling penting. Satu per layar.
2. Oranye untuk satu tombol utama per layar dan posisi pengguna. Teks di atasnya selalu navy.
3. Merah hanya untuk darurat, bahaya, medis, dan data yang ditolak.
4. Jarak dan arah selalu tampil lebih besar dari nama tempat.
5. Bentuk ikut bicara: fasilitas kotak, bahaya segitiga. Tetap terbaca tanpa warna.
6. Sudut 6 untuk kontrol, 10 untuk papan. Tidak ada bentuk kapsul.
7. Ikon Phosphor solid, tanpa emoji.

## 2. Warna
### 2.1 Utama
| Token | Hex | Dipakai untuk |
|---|---|---|
| `blue` | `#1538A0` | Papan arah, pengungsian, tautan, tanda tangan sah |
| `navy` | `#0C1A3E` | Bilah admin, mode petugas, tab tampilan aktif |
| `orange` | `#FF7A1F` | Tombol utama, posisi saya, penanda tab aktif |
| `yellow` | `#FFC21A` | Zona bahaya, arahan peringatan |
| `crimson` | `#B8123B` | SOS, medis, butuh bantuan, ditolak |
| `teal` | `#0B6B5D` | Aman, tersedia, diterima |

### 2.2 Netral
| Token | Hex | Dipakai untuk |
|---|---|---|
| `canvas` | `#E9EDF3` | Latar layar, sama dengan warna daratan di peta |
| `surface` | `#FFFFFF` | Kartu, form, navigasi |
| `subtle` | `#F3F5F9` | Kepala tabel, kotak teks SMS |
| `line` | `#CCD4E1` | Pemisah, blok kapasitas kosong |
| `inputLine` | `#8492AB` | Tepi isian dan tombol garis |
| `lockedFill` | `#D5DCE7` | Latar tombol terkunci |
| `text` | `#0C1A3E` | Teks utama |
| `text2` | `#47566F` | Keterangan |
| `muted` | `#5F6E87` | Placeholder, hanya di atas `surface` |

### 2.3 Pendukung
| Token | Hex | Token | Hex |
|---|---|---|---|
| `blueBg` | `#E2E9FA` | `onBlue` | `#C9D6FA` |
| `orangeBg` | `#FFEBDD` | `orangeText` | `#A8430A` |
| `yellowBg` | `#FFF1C7` | `yellowText` | `#7A4B00` |
| `crimsonBg` | `#FBE6EB` | `tealBg` | `#DDF1EE` |
| `cyan` | `#0A6A84` | `violet` | `#5B3A9E` |
| `brown` | `#8A4B00` | `navy2` | `#1B2C5C` |

### 2.4 Mode hemat baterai
Hitam dan satu warna amber saja, supaya piksel menyala sesedikit mungkin.
| Token | Hex | Dipakai untuk |
|---|---|---|
| `dark.bg` | `#000000` | Latar |
| `dark.amber` | `#FFB000` | Panah, jarak, tepi tombol |
| `dark.text` | `#FFE9BF` | Nama tempat |
| `dark.text2` | `#B99A5C` | Keterangan |
| `dark.line` | `#3A2C0A` | Pemisah |

### 2.5 Kategori titik
| Kunci | Label | Label pendek | Ikon Phosphor | Plat | Ikon |
|---|---|---|---|---|---|
| `ungsi` | Pengungsian | Ungsi | `tent` | `blue` | putih |
| `air` | Air & dapur | Air | `fork-knife` | `cyan` | putih |
| `medis` | Medis | Medis | `first-aid` | `crimson` | putih |
| `toilet` | Toilet | Toilet | `toilet` | `violet` | putih |
| `cas` | Titik cas | Cas | `lightning` | `brown` | putih |
| `bahaya` | Zona bahaya | Bahaya | `warning` | `yellow` | `navy` |

### 2.6 Status
Selalu ikon + teks, tidak pernah warna saja.
| Kunci | Label | Ikon | Warna |
|---|---|---|---|
| `ada` | Tersedia | `check-circle` | `teal` |
| `hampir` | Hampir penuh | `warning-circle` | `yellowText` |
| `penuh` | Penuh | `x-circle` | `crimson` |
| `sah` | Tanda tangan sah | `seal-check` | `blue` |
| `tunggu` | Menunggu | `clock` | `text2` |
| `tutup` | Segera hadir | `clock` | `muted` |

### 2.7 Kontras yang sudah dihitung
| Pasangan | Rasio |
|---|---|
| navy di `orange` | 6,5 |
| putih di `blue` | 10,0 |
| putih di `crimson` | 6,6 |
| putih di `teal` | 6,4 |
| `text2` di `canvas` | 6,3 |
| `dark.text2` di hitam | 7,8 |
| **putih di `orange`** | **2,6, dilarang** |
| **`muted` di `canvas`** | **4,4, dilarang untuk teks** |

### 2.8 Peta
Basemap OpenStreetMap dengan gaya sendiri: daratan `#E9EDF3`, taman `#D3E2DC`, air `#A9C8E8`, bangunan `#DADFE8`, jalan `#FFFFFF` bertepi `#CDD5E1`, rel `#B9C2D0`, label `#4B5A73` dengan halo `#F4F6FA`, label air `#3E6C9E`. Rute: garis `blue` 7 px di atas tepi putih 12 px. Bagian rute yang sudah dilewati opasitas 35%.

## 3. Huruf
**Barlow Condensed** untuk papan, judul, dan angka. **Barlow** untuk teks. Teks mesin (kode HP, sidik jari, SMS) memakai Menlo di iOS dan `monospace` di Android. Ukuran dalam px, format ukuran/tinggi baris.

| Token | Huruf | Ukuran | Tebal | Dipakai untuk |
|---|---|---|---|---|
| `mega` | Condensed | 92/84, spasi -0,5 | 700 | Jarak di papan arah, kode grup, persen unduhan |
| `disp` | Condensed | 46/46 | 700 | Judul papan, nomor darurat |
| `h1` | Condensed | 32/34 | 700 | Judul layar |
| `h2` | Condensed | 24/28 | 600 | Judul bagian |
| `num` | Condensed | 26/28 | 700 | Jarak di baris dan kartu |
| `sign` | Condensed | 20/24, spasi 0,1 | 600 | Teks di papan kecil |
| `title` | Barlow | 17/22 | 600 | Nama titik |
| `body` | Barlow | 15/22 | 400 | Teks bacaan |
| `bodyB` | Barlow | 15/22 | 600 | Teks penting |
| `sm` | Barlow | 13/18, spasi 0,05 | 400 | Keterangan |
| `smB` | Barlow | 13/18, spasi 0,05 | 600 | Status, label isian |
| `btn` | Barlow | 17/22 | 700 | Tombol |
| `tab` | Barlow | 12/14 | 600 | Label navigasi |
| `mono` | Menlo | 12/18 | 400 | SMS, sidik jari |
| `monoL` | Menlo | 17/24 | 700 | Sidik jari besar |

Layar tertentu mengubah ukuran `mega` atau `disp` (mis. jarak di layar navigasi 104/92). Ambil angkanya dari frame.

## 4. Ikon
- App: `phosphor-react-native`. Web: `@phosphor-icons/react`. Nama komponen = nama ikon dalam PascalCase + `Icon` (`map-pin-plus` menjadi `MapPinPlusIcon`). Di app, impor per berkas: `phosphor-react-native/src/icons/MapPinPlus` (alasan: `SETUP.md` §3).
- Bobot `fill` untuk semua ikon. Pengecualian bobot `bold`: `caret-*`, `arrow-left`, `arrow-right`, `x`, `plus`, `minus`, `check`, `checks`, `dots-three-vertical`, `list-bullets`.
- Panah arah bukan ikon Phosphor. Itu bentuk vektor sendiri (panah rambu jalan) yang diputar sesuai arah mata angin, 0 = utara.

## 5. Tata letak
### 5.1 HP (390 x 844)
| Bagian | Ukuran |
|---|---|
| Status bar | 44 (di app pakai safe area, jangan dipatok) |
| Judul dengan tombol kembali | 56 |
| Navigasi bawah | 58 + 26 area aman = 84, mulai y 760 |
| Margin layar | 12; layar formulir 16; papan detail dan hasil scan 20 sampai 24 |
| Tombol | 52 utama, 44 kecil |
| Isian | 48 |
| Baris daftar | 72 |
| Jarak antar bagian | 14 sampai 18; antar kartu 8 |

### 5.2 Web admin (1440 x 900)
| Bagian | Ukuran |
|---|---|
| Bilah atas | 64, navy |
| Daftar titik kiri | 340 |
| Panel ubah titik | 352, mengambang di kanan peta |
| Laci terbit | 700 x 76, mengambang di bawah peta |
| Isi halaman | 1376 dengan margin 32 |
| Dialog bertahap | 920 x 600: daftar tahap 280 + tugas 640 |

### 5.3 Papan rambu
Ciri utama Siaga. Kotak luar radius 10 dengan padding 5, lalu garis tepi putih 2 px radius 6 di dalamnya, isi berpadding 16. Warna `blue`, atau `crimson` khusus tombol 112.

### 5.4 Bayangan
Hanya untuk elemen di atas peta dan dialog. Warna navy, lembut, turun 6 dengan blur 20. Kartu biasa tanpa bayangan.

## 6. Navigasi
- **Warga, 5 tab:** Arah, Peta, SOS, Keluarga, Data. SOS selalu blok `crimson` di tengah. Tab aktif = garis oranye 4 px di atas + ikon dan teks biru.
- **Petugas, 4 tab:** Posko, Tambah, QR, Riwayat. Bilah navy, tab aktif oranye, supaya sekali lihat ketahuan HP sedang di mode petugas.
- **Admin, 5 menu di bilah atas:** Peta, Paket dan QR, Pengumuman, Riwayat, Petugas dan kunci. Kanan: status kunci dan akun.
- Pintu ke mode petugas: tombol teks "Saya petugas BPBD" di akhir tab SOS.

## 7. Komponen
Nama kode = nama di FigCraft. Varian ditulis setelah garis miring.

| Komponen | Isi dan varian |
|---|---|
| `Logo` | Plat biru, garis tepi putih, panah oranye ke timur laut |
| `StatusBar` | Hanya mockup. Tidak dibuat di kode |
| `Tombol` | `utama` (oranye), `biru`, `garis`, `bahaya`, `garisBahaya`, `aman`, `kunci` (terkunci, ikon gembok + alasan), `teks`, `putih` dan `teksPutih` (di papan berwarna), `amber` dan `teksAmber` (mode hemat) |
| `TombolIkon` | Kotak 44, 48, atau 52 |
| `Piktogram` | Plat kategori 28 atau 40 |
| `Status` | Ikon + label, lihat §2.6 |
| `Segel` | Ikon `seal-check` + "Ditandatangani BPBD" |
| `Panah` | Panah arah: Putih, Amber, berbagai ukuran |
| `NavWarga`, `NavPetugas`, `BilahAdmin` | Navigasi per role |
| `Judul` | Tombol kembali + judul |
| `SakelarTampilan` | Peta atau Daftar |
| `RelKategori` | Saring kategori vertikal di kiri peta |
| `Cari`, `Isian`, `Langkah` | Formulir. `Isian` punya varian ikon kanan dan teks panjang |
| `PilihanStatus`, `TombolAngka` | Form posko petugas: -10, -1, +1, +10 |
| `UbinKategori` | Ubin jarak per kategori di halaman depan |
| `PitaArahan` | Pita arahan resmi: Darurat, Peringatan, Info |
| `KartuTitik` | Kartu geser di peta: arah + jarak kiri, isi kanan |
| `BarisTitik` | Baris daftar: jarak, piktogram, nama, status |
| `KontakDarurat` | Nomor besar + nama layanan |
| `Pin`, `PosisiSaya`, `ZonaBahaya`, `BidikanTengah` | Lapisan peta. `Pin` = plat di atas tiang, ujung tiang tepat di koordinat |
| `LembarQR` | Pita biru + QR + keterangan. Satu bentuk untuk paket, kunci HP, dan sertifikat |
| `PlatOTP`, `Anggota` | Grup keluarga. `Anggota`: Aman, Butuh bantuan, Ada kabar, Belum ada |

Pola berulang yang belum jadi komponen di FigCraft tapi wajib jadi komponen di kode: papan rambu (§5.3), kapasitas 10 blok, bagian QR 1 sampai 5, catatan (ikon + teks), baris kabar keluarga, sakelar, tabel admin, dialog bertahap, layar hasil penuh (08, 08b, 26, 26b).

## 8. Daftar layar
**Warga (26):** 01 Persiapan mengunduh, 01b siap offline, 02 Arah (halaman depan), 03 Peta, 03b GPS di luar Bandung, 04 Daftar titik, 04b belum ada data, 05 Detail titik, 05b Detail zona bahaya, 06 Tunjukkan jalan, 06b sudah dekat, 07 Scan QR posko, 07b 3 dari 5, 08 Hasil diterima, 08b ditolak, 09 Data dan sinkron, 10 Mode hemat baterai, 11 SOS dan arahan resmi, 12 Keluarga belum ada grup, 13 Buat grup, 14 Kode menunggu, 14b 1 bergabung, 15 Gabung grup, 16 Ruang keluarga, 17 Tambah anggota, 18 Anggota grup.

**Petugas (9):** 20 Posko saya, 21 Tambah titik, 22 QR posko, 23 Riwayat kiriman, 24 Tunjukkan QR, 25 Scan sertifikat, 26 Mode petugas aktif, 26b Sertifikat ditolak, 27 Perpanjang kunci.

**Admin (15):** 30 Peta dan titik, 31 Tinjau dan tanda tangani, 32 Paket terbit QR dan SMS, 33 Pengumuman, 33b Konfirmasi siaran, 34 Riwayat paket, 35 Petugas dan kunci, 35b Scan HP, 35c Cocokkan, 35d QR balasan, 36 Terima kiriman, 36b Periksa, 37 Pasang kunci induk, 37b Simpan cadangan, 37c Buka kunci.

## 9. Aturan UX per bagian
- **Arah:** yang pertama terlihat adalah panah dan jarak ke pengungsian terdekat, bukan peta.
- **Zona bahaya:** tidak pernah tampil sebagai tujuan. Detailnya memakai ikon peringatan, bukan panah, dan tidak punya tombol "Tunjukkan jalan". Di daftar, barisnya berlatar kuning muda.
- **Keluarga:** maksimal 1 grup, jadi tidak ada halaman daftar grup. Pesan tampil sebagai catatan kabar per jam, bukan gelembung chat. Status kirim ditulis jujur: "Tersimpan di HP ini", "Dititipkan lewat HP lain", "Terkirim".
- **Anggota yang butuh bantuan** selalu di urutan teratas.
- **Hasil scan:** satu layar penuh berwarna. Teal = diterima, crimson = ditolak.
- **Tanda tangan admin:** selalu lewat halaman tinjau. Siaran massal memakai tombol merah dan konfirmasi kedua yang menyebut jumlah penerima.
- **Mencocokkan kode HP:** tampilkan 16 digit penuh yang sama di HP dan web. Bentuk singkat hanya untuk daftar.
- **Tombol terkunci** menyebut alasannya ("Butuh 1 orang lagi"), tidak hanya pudar.
- **Pesan keluarga** tidak pernah memakai `Segel`, supaya tidak dikira info resmi.

## 10. Teks
- Kata kerja spesifik: "Tunjukkan jalan", "Scan QR posko". Hindari "OK" dan "Lanjut" sendirian.
- Kalimat pendek, sebut orang kedua "kamu".
- Hindari istilah teknis di layar warga. "Tanda tangan BPBD sah", bukan "Ed25519 valid".
- Huruf besar hanya di awal kalimat dan nama. Tanpa judul serba kapital.

## 11. Mengubah desain
1. Cek dokumen ini.
2. Ubah `Siaga.figcraft` di FigCraft. Ubah komponennya di halaman 01, bukan salinan di layar.
3. Token berubah = perbarui dokumen ini dan `theme.ts` bersamaan.
4. Cek hasilnya sebagai gambar: teks terpotong, tumpukan, kontras, satu tombol utama.
