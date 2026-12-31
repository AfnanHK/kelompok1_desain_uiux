# PharmaCare · Sistem Informasi Manajemen Apotek

Prototype web DHTML untuk tugas akhir Desain UI/UX, STT Terpadu Nurul Fikri (Kelompok 1).

## Fitur

**Frontend**
- Landing page dengan layanan, promo, dan carousel produk
- Katalog dengan pencarian, filter kategori, dan pengurutan
- Keranjang dan form pemesanan lewat WhatsApp
- Login admin

**Backend (panel admin)**
- Dashboard: ringkasan, grafik penjualan, stok menipis, aktivitas terbaru
- CRUD data obat, kategori, supplier, dan transaksi
- Persediaan stok (lihat dan ubah)
- Pencarian dan nomor halaman di setiap daftar data

## Teknologi
HTML5, CSS3, JavaScript, Tailwind CSS 4 (frontend), AdminLTE 3.2 dengan Bootstrap 4 (backend), jQuery, Chart.js.

## Cara menjalankan
1. Unduh atau clone repositori ini.
2. Buka `index.html` di browser. Perlu koneksi internet karena library dimuat dari CDN.
3. Untuk masuk ke panel admin, buka halaman **Masuk**:
   - Username: `Kelompok1`
   - Kata sandi: `Desainuiux`

## Struktur
| File | Isi |
|---|---|
| `index.html` | Beranda |
| `katalog.html` | Katalog produk dan keranjang |
| `masuk.html` | Login |
| `dashboard.html` | Panel admin |
| `script.js` | Logika frontend |
| `admin.js` | Logika admin (CRUD, pencarian) |
| `assets/` | Gambar dan ikon |

## Catatan
Ini prototype: data admin disimpan di `localStorage` browser, login hanya dicek di JavaScript, dan data admin belum terhubung dengan katalog. Jangan dipakai untuk data asli.

## Tautan
- Desain Figma: _isi link_
- Video panduan: _isi link_

## Anggota Kelompok 1
| Nama | NIM | Kontribusi |
|---|---|---|
| _nama_ | _NIM_ | _bagian yang dikerjakan_ |
