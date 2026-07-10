# KSA Tour Travel

Website company profile untuk biro perjalanan Umrah, dibangun dengan
**Laravel 12** (backend) + **Inertia.js + React** (frontend) + **Tailwind CSS v4**.

## Struktur Proyek

```
app/Http/Controllers/HomeController.php   # Menyiapkan data halaman (termasuk daftar foto galeri)
routes/web.php                            # Satu route: "/"
resources/views/app.blade.php             # Root HTML (dimuat sekali oleh Inertia)
resources/css/app.css                     # Tema Tailwind (warna, font) + animasi kustom
resources/js/
  app.jsx                                 # Entry point Inertia + React
  Pages/Home.jsx                          # Menyusun seluruh section halaman utama
  Components/                             # Navbar, Hero, Stats, Packages, Gallery, About, Contact, Footer
  hooks/                                  # useActiveSection (nav aktif saat scroll), useReveal (animasi muncul)
public/images/album/                      # Taruh foto di sini untuk galeri (lihat di bawah)
```

## Menjalankan di Lokal

Butuh PHP 8.2+, Composer, dan Node.js 18+.

```bash
composer install
npm install
cp .env.example .env   # jika belum ada .env
php artisan key:generate

npm run dev             # jalankan Vite (auto-reload saat edit React/CSS)
php artisan serve       # di terminal terpisah, jalankan server Laravel
```

Buka `http://127.0.0.1:8000`.

Untuk build produksi:

```bash
npm run build
```

## Menambahkan Foto ke Galeri

Bagian **Galeri** di halaman utama otomatis menampilkan semua foto yang ada
di folder:

```
public/images/album/
```

Cukup taruh file `.jpg`, `.jpeg`, `.png`, `.webp`, atau `.gif` di folder
tersebut, lalu refresh halaman — tidak perlu edit kode atau database. Foto
bisa diklik untuk dilihat dalam ukuran penuh (lightbox) dengan navigasi
sebelumnya/berikutnya.

## Catatan

- Session/cache/queue memakai driver `file`/`sync` (bukan database) karena
  proyek ini tidak memerlukan data tersimpan — cukup untuk company profile
  tanpa backend admin.
- Semua konten (paket, kontak, dsb.) ada di masing-masing komponen React di
  `resources/js/Components/`, tinggal diedit langsung untuk mengubah teks,
  harga, atau menambah paket baru.
