# PRD: Siaga

**Versi:** 1.0 (MVP lomba)
**Tanggal:** 27 Desember 2026
**Status:** desain selesai, kode belum dimulai
**Tagline:** *Tahu arah, walau tanpa sinyal.*

## 1. Ringkasan
**Siaga** adalah aplikasi peta darurat *offline-first* yang menunjukkan arah ke titik bantuan resmi pemerintah (pengungsian, air dan dapur umum, medis, toilet, titik cas) saat internet mati. Setiap titik ditandatangani BPBD, jadi info palsu ditolak otomatis di HP warga.

**Cakupan:** khusus Kota Bandung. GPS di luar Kota/Kabupaten Bandung memakai posisi pusat kota dengan pemberitahuan, supaya juri dari kota mana pun melihat contoh yang sama.

### Posisi produk
> Papan arah darurat di HP: menunjukkan bantuan resmi terdekat tanpa butuh internet.

| Solusi yang ada | Peta offline | Update tanpa internet | Verifikasi resmi | Hemat baterai |
|:---|:---:|:---:|:---:|:---:|
| inaRISK / Info BMKG | Tidak | Tidak | Ya | Tidak |
| PetaBencana.id | Tidak | Tidak | Sebagian (warga) | Tidak |
| Google Maps / Organic Maps | Ya (statis) | Tidak | Tidak | Tidak |
| Bridgefy / Briar | Tidak | Ya (chat) | Tidak | Sebagian |
| **Siaga** | **Ya, 15 km sekitar rumah** | **QR, Mesh, SMS** | **Ya, Ed25519** | **Ya** |

Kolom Siaga adalah target MVP, bukan status sekarang. Status nyata ada di `CONTEXT.md` §3.

## 2. Masalah dan data pendukung
Saat bencana besar, jaringan putus karena listrik padam (baterai BTS bertahan 2 sampai 4 jam), tower atau fiber rusak, dan jaringan macet. Warga umumnya hanya memegang HP. Selama 24 sampai 72 jam pertama mereka tidak tahu lokasi bantuan resmi, lalu hoaks mengisi kekosongan itu.

1. **Palu-Donggala 2018 (M 7,4):** 1.678 dari 4.193 BTS (~40%) mati, 1.167 di Kota Palu (Kemenkominfo, BBC Indonesia).
2. **Cianjur 2022 (M 5,6):** 73 dari 245 BTS Telkomsel mati (29,8%); 79 sampai 81 BTS Indosat, 63 XL Axiata, 12 Smartfren. 59 aduan hoaks dalam seminggu, 23 diklarifikasi Jabar Saber Hoaks (Kemenkominfo, ANTARA, CNN Indonesia).
3. **Lombok 2018:** 945 dari 7.418 site (12,7%) mati karena listrik padam (Kemenkominfo, Tirto.id).
4. **Palu Juni 2026 (M 6,7):** 29 site terdampak, 21 mati di Poso (Kemkomdigi, CNBC Indonesia).
5. **Noto, Jepang 2024 (M 7,6):** 839 BTS mati, 70 sampai 82% area terdampak, pulih sekitar 17 hari (MIC Japan, Ookla).
6. **Lainnya (Ookla):** Turki-Suriah 2023 trafik turun 94%, Badai Helene 2024 75% tower mati di county terparah, Myanmar 2025 ibu kota kehilangan 97% trafik.

**Celah info yang ada sekarang:** radio andal tapi jarang dimiliki warga; mulut ke mulut lambat dan tidak akurat; HT dan telepon satelit hanya dipegang petugas. Studi University of South Australia atas 42 bencana di Indonesia mencatat komunikasi darurat nasional relatif lambat aktif.

Data di atas dibawa dari riset 15 Des 2026. Cek ulang sumbernya sebelum masuk proposal atau pitch deck.

## 3. Pengguna
| Role | Perangkat | Cara masuk | Kebutuhan |
|---|---|---|---|
| **Warga** | HP | Langsung buka, tanpa akun | Tahu bantuan terdekat, statusnya, dan jalan ke sana |
| **Petugas lapangan** | HP yang sama, mode petugas | Kunci petugas 7 hari dari admin, sekali scan. Tanpa login, PIN, atau password | Memperbarui status posko dan menambah titik tanpa sinyal |
| **Admin BPBD** | Laptop posko utama | Passphrase kunci induk | Mengelola titik, menandatangani paket, menyebar info |

Alasan tanpa login: login butuh server saat sinyal mati, password bisa lupa, dan warga harus langsung sampai ke info.

## 4. Mekanisme inti
1. **Peta offline:** HP mengunduh peta 15 km sekitar rumah saat persiapan. Gempa M5+ yang zona rusaknya mencapai rumah memperluas area peta selagi sinyal masih ada.
2. **Update tanpa internet, 3 lapis:** QR posko (paling pasti), Mesh Bluetooth/Wi-Fi Direct (estafet antar HP), SMS 2G.
3. **Anti-hoaks:** paket ditandatangani Ed25519, kunci publik BPBD tertanam di app, verifikasi di HP. Gagal verifikasi = ditolak, data lama tetap.
4. **Mode hemat baterai:** layar hitam, GPS hanya saat diminta, tanpa peta, arah dan jarak saja.

Detail teknis: `ARCHITECTURE.md`.

## 5. Fitur MVP
Nomor layar merujuk ke `Siaga.figcraft`; daftar namanya ada di `DESIGN_SYSTEM.md` §8.

### 5.1 Warga (halaman 02)
| ID | Fitur | Deskripsi | Layar | Prioritas |
|:---|:---|:---|:---|:---:|
| W-01 | Unduh peta otomatis | Peta 15 km sekitar rumah, bisa lanjut tanpa peta dulu, unduhan tersambung sendiri | 01, 01b | P0 |
| W-02 | Peta titik bantuan | 6 kategori: Pengungsian, Air & dapur, Medis, Toilet, Titik cas, Zona bahaya | 02, 03, 03b | P0 |
| W-03 | Terdekat, saring, dan arah | Papan arah ke bantuan terdekat, saring 1 ketuk, urut jarak, rute jalan kaki yang menghindari zona bahaya | 02, 04, 04b, 06, 06b | P0 |
| W-04 | Detail titik | Status, kapasitas, jam, layanan, catatan, umur data, tanda tangan | 05, 05b | P0 |
| W-05 | Arahan resmi | Pita arahan aktif di halaman depan, daftar lengkap di tab SOS | 02, 11 | P0 |
| W-06 | Mesh | Terima dan teruskan paket ke HP sekitar tanpa internet | 09 | P0 |
| W-07 | Scan QR posko | QR berseri, urutan bebas, hasil diterima atau ditolak | 07, 07b, 08, 08b | P0 |
| W-08 | Mode hemat baterai | Hitam + amber, GPS 5 detik lalu mati | 09, 10 | P1 |
| W-09 | Bagikan aplikasi offline | Kirim aplikasi ke HP sekitar | 11 | P2 |
| W-10 | Grup keluarga offline | 1 grup per HP, kode 6 angka, minimal 2 orang, tanpa chat pribadi, status cepat, pesan terenkripsi dititipkan lewat HP lain | 12 sampai 18 | P1 |

### 5.2 Petugas lapangan (halaman 03)
| ID | Fitur | Deskripsi | Layar | Prioritas |
|:---|:---|:---|:---|:---:|
| P-01 | Aktivasi dua arah lewat QR | HP menunjukkan kunci publik, admin membalas sertifikat | 24, 25, 26, 26b | P0 |
| P-02 | Perbarui posko sendiri | Status, jumlah orang, catatan maks 120 karakter | 20 | P0 |
| P-03 | Tambah titik | Pin tetap di tengah, peta digeser | 21 | P0 |
| P-04 | QR untuk warga | Tampil penuh, kecerahan naik otomatis | 22 | P0 |
| P-05 | Riwayat kiriman | Menunggu dan sampai, QR bisa ditampilkan lagi | 23 | P1 |
| P-06 | Perpanjang kunci | Alur sama dengan aktivasi | 27 | P0 |

### 5.3 Admin BPBD, web (halaman 04)
| ID | Fitur | Deskripsi | Layar | Prioritas |
|:---|:---|:---|:---|:---:|
| A-01 | Kelola titik | Tambah, ubah, geser, hapus. Draf tersimpan otomatis | 30 | P0 |
| A-02 | Tinjau dan tanda tangani | Tidak pernah diam-diam: admin melihat perubahan dulu | 31 | P0 |
| A-03 | Pengumuman | Maks 160 karakter termasuk awalan SMS, konfirmasi kedua, bisa dicabut | 33, 33b | P0 |
| A-04 | QR paket | QR berseri, cetak poster A4, unduh PNG | 32 | P0 |
| A-05 | Versi SMS | Teks GSM-7, maks 160 karakter per bagian | 32 | P1 |
| A-06 | Riwayat paket | Paket permanen, log bisa diunduh | 34 | P1 |
| A-07 | Kunci petugas | Terbitkan, perpanjang, cabut, terima kiriman petugas ke draf | 35 sampai 35d, 36, 36b | P0 |
| A-08 | Kunci induk | Buat, impor, cadangkan, buka, kunci otomatis | 37, 37b, 37c | P0 |

## 6. Alur utama
**1. Persiapan (warga):** pasang app, izinkan lokasi, peta 15 km terunduh, status "Siap offline". Tanpa sinyal pun warga bisa lanjut dan memakai titik bantuan bawaan.

**2. Saat internet mati (warga):** buka app, halaman Arah langsung menunjuk bantuan terdekat. Ketuk "Tunjukkan jalan", ikuti rute. Di posko, scan QR untuk data terbaru; tanda tangan diperiksa di HP.

**3. Keluarga:** pembuat mengisi nama grup dan nama sendiri, mendapat kode 6 angka, membacakannya ke keluarga di dekatnya. Grup baru jadi setelah orang kedua memasukkan kode. Setelah itu cukup ketuk "Saya aman" atau "Butuh bantuan".

**4. Terbitkan update (admin):** buka kunci dengan passphrase, ubah titik di peta, tinjau perubahan, tanda tangani, lalu cetak QR.

**5. Update dari lapangan (petugas):** ubah status posko, tanda tangani dengan kunci di HP, tunjukkan QR ke warga atau admin. Admin memindai kiriman itu, memeriksanya, lalu memasukkannya ke draf.

**6. Aktivasi petugas:** HP petugas menunjukkan QR kunci publik, admin mencocokkan 16 digit kode HP, mengisi nama dan posko, menandatangani, lalu petugas memindai QR balasan.

## 7. Kebutuhan non-fungsional
- **Offline:** baca peta, saring, rute, verifikasi, scan QR, dan mode hemat jalan penuh tanpa internet.
- **Ukuran:** target aplikasi < 25 MB dan paket 50 titik < 10 KB. Build rilis Sigap dengan stack yang sama berukuran 64 MB (arm64), jadi target aplikasi ini perlu kerja khusus atau direvisi.
- **Keamanan:** Ed25519 wajib lulus sebelum data tampil. Pesan keluarga terpisah total dari data resmi dan tidak pernah bisa mengubah pin atau arahan.
- **Baterai:** < 5% per jam di mode hemat.
- **Aksesibilitas:** kontras minimal 4,5 : 1, area sentuh minimal 44 x 44, bahasa Indonesia sederhana, status tidak hanya dibedakan lewat warna.
- **Kejujuran:** angka dan status di UI berasal dari data nyata. Fitur yang belum jalan ditulis "Segera hadir".

## 8. Risiko
| Risiko | Mitigasi |
|---|---|
| Warga belum memasang app sebelum bencana | Sosialisasi BPBD, bagikan aplikasi offline di posko |
| HP di sekitar terlalu sedikit untuk Mesh | Relawan membawa data, QR posko dan SMS sebagai cadangan |
| Baterai habis | Mode hemat, pin Titik cas |
| HP petugas hilang | Kunci mati sendiri setelah 7 hari, admin bisa mencabut lewat paket berikutnya |
| Laptop posko hilang | File cadangan kunci terenkripsi wajib diunduh saat pemasangan |
| Aturan orisinalitas lomba | Cek ketentuan soal produk yang juga dikembangkan di tempat lain (`CONTEXT.md` §8) |

## 9. Ukuran keberhasilan
- Bantuan resmi terdekat ditemukan < 30 detik sejak app dibuka.
- 0 titik tanpa tanda tangan sah yang tampil di HP warga.
- Persentase HP di area terdampak yang menerima paket terbaru dalam 2 jam tanpa internet.
- App bertahan minimal 48 jam secara pasif dari sisa baterai 50%.
