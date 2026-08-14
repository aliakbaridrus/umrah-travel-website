# KSA Tour Travel

Website company profile & Biro Perjalanan Ibadah Umrah Resmi KSA Tour Travel, dibangun dengan **Laravel 12** + **Inertia.js + React** + **Tailwind CSS v4** + **SQLite/PostgreSQL**.

---

## 🛠️ Dashboard Admin & Manajemen Konten

Akses Dashboard Admin melalui link berikut:
- **Link Login Admin:** `http://localhost:8000/admin/login`
- **Email Admin:** `admin@ksatour.id`
- **Password Default:** `admin123`
- **Dashboard Admin:** `http://localhost:8000/admin`

### Fitur Utama Sistem:
1. **Manajemen Paket Harga:** Tambah, edit, & hapus paket harga umrah/haji.
2. **Manajemen Galeri & Keberangkatan:** Multi-upload foto dokumentasi jamaah dengan tanggal keberangkatan & deskripsi kloter.
3. **Slider Galeri Horizontal (Reel):** Geser ke samping histori perjalanan jamaah dengan Lightbox interaktif.
4. **Konsultasi WhatsApp Cepat:** Widget floating dan form konsultasi otomatis terhubung ke WhatsApp resmi.

---

## 🚀 Struktur Proyek

```
app/Http/Controllers/
  HomeController.php             # Menyiapkan data publik (Paket & Galeri)
  Admin/
    AuthController.php           # Autentikasi Admin Login / Logout
    DashboardController.php      # Halaman utama Admin Dashboard
    PackageController.php        # CRUD Paket Harga
    GalleryController.php        # CRUD Foto Galeri & Keterangan Keberangkatan
routes/web.php                   # Route publik & route terproteksi /admin
resources/css/app.css            # Tema Tailwind (warna, font) + animasi kustom
resources/js/
  app.jsx                        # Entry point Inertia + React
  Pages/
    Home.jsx                     # Section halaman utama
    Admin/Login.jsx              # Form Login Admin Panel
    Admin/Dashboard.jsx          # Interactive Dashboard Admin
  Components/                    # Navbar, Hero, Stats, Packages, Gallery, About, Contact, Footer
```

---

## 💻 Menjalankan di Lokal

Persyaratan: PHP 8.2+, Composer, dan Node.js 18+.

```bash
composer install
npm install
php artisan migrate:fresh --seed
npm run dev             # Terminal 1: Vite dev server
php artisan serve       # Terminal 2: Laravel server
```

Buka `http://127.0.0.1:8000` untuk website publik, dan `http://127.0.0.1:8000/admin/login` untuk Admin Panel.

Untuk build produksi:

```bash
npm run build
```

---

## 📄 Lisensi

© KSA Tour Travel. Semua Hak Dilindungi.
