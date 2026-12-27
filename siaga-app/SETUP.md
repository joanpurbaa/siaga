# Setup Siaga

Proyek ini sudah siap dipakai: paket, `app.json`, ikon aplikasi, Metro, dan ESLint terpasang. Isi `src/` masih template Expo, jadi app yang terbuka pertama kali adalah contoh bawaan Expo, bukan Siaga.

## 1. Yang dibutuhkan
- Node 22.13+, 24.3+, atau 26+.
- Android Studio dengan Android SDK. Pastikan `ANDROID_HOME` terisi, dan `JAVA_HOME` mengarah ke JDK bawaan Android Studio:

| Sistem | `ANDROID_HOME` | `JAVA_HOME` |
|---|---|---|
| Mac | `~/Library/Android/sdk` | `/Applications/Android Studio.app/Contents/jbr/Contents/Home` |
| Windows | `%LOCALAPPDATA%\Android\Sdk` | `C:\Program Files\Android\Android Studio\jbr` |

- Emulator Android atau HP dengan USB debugging.
- iOS (opsional): Mac dengan Xcode. Build iOS belum pernah dites.

**Expo Go tidak bisa dipakai.** Peta (MapLibre) dan Mesh (Nearby) butuh modul native, jadi app harus dibuild sendiri.

## 2. Jalankan
```bash
npm install
npm run android      # build pertama lama, berikutnya cepat
```
Setelah terpasang di HP, cukup `npm start`. Build ulang hanya perlu saat menambah paket native atau mengubah `app.json`.

Cek sebelum push:
```bash
npm run typecheck
npm run lint
npx expo-doctor
```
Pakai `npm run typecheck`, bukan `npx tsc`. Script itu membuat `expo-env.d.ts` dulu; tanpa berkas itu clone baru gagal typecheck.

## 3. Langkah awal ngoding
Dikerjakan sekali oleh satu orang, lalu di-push sebelum yang lain mulai.

- [ ] **Bersihkan template:** `npm run reset-project`, jawab `n`. Script ini menghapus `src/`, `scripts/`, dan gambar contoh, lalu membuat `src/app/` kosong. Setelah itu hapus baris `reset-project` di `package.json`.
- [ ] **Token:** buat `src/constants/theme.ts` dari `docs/DESIGN_SYSTEM.md`: warna §2, huruf §3, ukuran §5. Nama token sama persis dengan dokumen.
- [ ] **Huruf:** muat lima ketebalan ini di `src/app/_layout.tsx` dengan `useFonts` dari `expo-font`, dan tahan splash sampai siap.
```tsx
import { Barlow_400Regular } from '@expo-google-fonts/barlow/400Regular';
import { Barlow_600SemiBold } from '@expo-google-fonts/barlow/600SemiBold';
import { Barlow_700Bold } from '@expo-google-fonts/barlow/700Bold';
import { BarlowCondensed_600SemiBold } from '@expo-google-fonts/barlow-condensed/600SemiBold';
import { BarlowCondensed_700Bold } from '@expo-google-fonts/barlow-condensed/700Bold';
```
Pakai lewat `fontFamily: 'Barlow_600SemiBold'`, tanpa `fontWeight`.
Di berkas yang sama pasang `<StatusBar style="dark" />` dari `expo-status-bar`; tanpa itu ikon status bar putih di latar terang.

- [ ] **Ikon:** impor satu per satu dari berkas ikonnya, nama berakhiran `Icon`.
```tsx
import { TentIcon } from 'phosphor-react-native/src/icons/Tent';

<TentIcon size={28} weight="fill" color="#FFFFFF" />
```
Jangan `from 'phosphor-react-native'`. Satu ikon saja membuat bundle Android naik dari 3,2 MB ke 9,4 MB karena semua ikon ikut masuk.

Susunan folder:
```
src/app/                 route saja (daftar route: docs/ARCHITECTURE.md §9)
src/components/{ui,peta,scan,keluarga}/
src/features/            verifikasi, rute, lokasi, kripto, mesh
src/data/                store, tipe, kunci publik BPBD
src/constants/theme.ts   satu-satunya sumber token
scripts/                 cek otomatis, penanda tangan data contoh
```
Urutan fitur setelah ini ada di `docs/CONTEXT.md` §8.

## 4. Menambah paket
```bash
npx expo install <paket>
npm install
```
`npm install` kedua wajib. Ia menjalankan `postinstall`, yang menyalin `fix-prefab.gradle` ke `expo-nearby-connections` 1.1.1 karena paket itu lupa menyertakannya. Tanpa berkas itu build Android gagal. Hapus `postinstall` bila versi barunya sudah benar.

## 5. Paket yang sudah terpasang
| Paket | Untuk |
|---|---|
| `@expo-google-fonts/barlow`, `barlow-condensed` | Huruf |
| `phosphor-react-native`, `react-native-svg` | Ikon, panah arah, gambar QR |
| `@maplibre/maplibre-react-native`, `pmtiles`, `fflate`, `@mapbox/vector-tile`, `pbf` | Peta dan rute offline |
| `@noble/curves`, `@noble/hashes`, `@noble/ciphers`, `expo-crypto` | Tanda tangan Ed25519, enkripsi keluarga |
| `qrcode`, `expo-camera` | Buat dan scan QR |
| `expo-secure-store` | Kunci petugas |
| `expo-nearby-connections`, `react-native-nitro-modules` | Mesh dan grup keluarga |
| `expo-file-system`, `expo-asset` | Data dan peta tersimpan |
| `expo-location`, `expo-battery`, `expo-brightness`, `expo-haptics` | GPS, mode hemat, kecerahan QR, getar |
| `expo-dev-client` | Build pengembangan |

`android/` dan `ios/` dibuat otomatis dan tidak ikut git. Atur lewat `app.json`, jangan diedit manual.
