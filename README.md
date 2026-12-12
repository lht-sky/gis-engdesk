# Engineering Desk GIS — Aplikasi (PWA)

"Cangkang" aplikasi untuk Engineering Desk PT Global Inti Sinergi, memakai cara yang sama dengan Guru Vokasi:
`manifest.webmanifest` + `sw.js` + tombol **Pasang Aplikasi**. Data tetap berada di Google Sheet; halaman ini hanya membuka web app Apps Script dengan ikon dan logo GIS.

## Isi
| File | Fungsi |
|---|---|
| `index.html` | Halaman pasang dan pembuka aplikasi. **Isi `EXEC_URL` di bagian atas.** |
| `manifest.webmanifest` | Nama, ikon, dan warna aplikasi, plus shortcut "Monitor TV" (tekan lama ikon di Android) |
| `sw.js` | Service worker, syarat agar aplikasi bisa dipasang |
| `icon-*.png`, `apple-touch-icon.png`, `favicon-48.png` | Ikon dari logo asli GIS |

## Cara pasang (±10 menit)
1. Login github.com (akun lht-sky), lalu klik **New repository**. Nama: `gis-engdesk`, **Public**, klik **Create repository**.
2. Klik **uploading an existing file**, seret semua file dari folder ini, lalu klik **Commit changes**.
3. (Sudah diisi) Link `/exec` sudah tertanam di `index.html`.
4. Buka **Settings > Pages**. Pada Source pilih **Deploy from a branch**, Branch **main**, folder **/ (root)**, lalu klik **Save**.
5. Tunggu 1–2 menit. Alamat aplikasi: **https://lht-sky.github.io/gis-engdesk/**

## Cara pasang di perangkat
- **Android (Chrome)**: buka alamat di atas, lalu ketuk **Pasang Aplikasi Engineering Desk** (atau menu ⋮ > **Instal aplikasi**).
- **Laptop/PC (Chrome/Edge)**: klik tombol **Pasang**, atau ikon instal di ujung kanan address bar.
- **iPhone/iPad**: buka di **Safari**, ketuk **Bagikan**, lalu pilih **Tambah ke Layar Utama**.
- **Monitor TV**: buka `https://lht-sky.github.io/gis-engdesk/?view=monitor`, atau tekan lama ikon aplikasi lalu pilih **Monitor TV**.

## Catatan
- Login tetap memakai akun Google yang terdaftar di tab Config.
- Di iPhone/iPad, aplikasi membuka halaman Google secara langsung (bukan di dalam frame), karena Safari memblokir login Google di dalam frame.
- Kalau di perangkat lain tampilan tidak muncul (misalnya karena login beberapa akun Google sekaligus), ketuk tombol kecil **↗** di pojok kiri bawah. Perangkat itu akan diingat untuk selalu membuka secara langsung.
- Kalau link `/exec` berubah (deployment baru, bukan versi baru), cukup ubah `EXEC_URL` di `index.html`.
