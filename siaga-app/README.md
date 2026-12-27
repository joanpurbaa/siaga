# Siaga

**Tahu arah, walau tanpa sinyal.**

Peta darurat offline untuk warga Kota Bandung. Siaga menunjukkan arah ke titik bantuan resmi BPBD saat internet mati. Setiap data ditandatangani BPBD dan diperiksa di HP, jadi info palsu ditolak.

> Status: desain selesai, kode fitur belum dimulai. Fitur di bawah adalah rencana.

## Rencana fitur
- **Arah:** panah dan jarak ke pengungsian terdekat, langsung di halaman depan.
- **Peta dan rute offline:** peta 15 km sekitar rumah, rute jalan kaki yang menghindari zona bahaya.
- **Scan QR posko:** data terbaru tanpa internet, tanda tangan Ed25519 diperiksa di HP.
- **Keluarga:** kabar terenkripsi antar HP terdekat tanpa internet.
- **Mode hemat baterai:** layar hitam, GPS hanya saat diminta.
- **Mode petugas:** petugas BPBD memperbarui posko dari lapangan, tanpa login.

## Menjalankan
Butuh Node 22.13+ dan Android Studio. Expo Go tidak bisa dipakai karena ada modul native.

```bash
npm install
npm run android
```

Detail dan langkah awal ngoding: [SETUP.md](SETUP.md).

## Dokumen
| Berkas | Isi |
|---|---|
| [docs/CONTEXT.md](docs/CONTEXT.md) | Status, keputusan, data contoh, jebakan, sisa kerja, log |
| [docs/PRD.md](docs/PRD.md) | Fitur dan prioritas |
| [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | Warna, huruf, ikon, komponen, daftar layar |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Stack, format data, route |
| [AGENTS.md](AGENTS.md) | Aturan untuk AI yang membantu ngoding |

## Teknologi
Expo SDK 58, React Native, Expo Router, MapLibre dengan data OpenStreetMap, dan Ed25519.

Data peta © kontributor OpenStreetMap.
