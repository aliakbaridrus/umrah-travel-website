<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Package;
use App\Models\Gallery;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Admin User
        User::updateOrCreate(
            ['email' => 'admin@ksatour.id'],
            [
                'name' => 'Admin KSA Tour',
                'password' => Hash::make('admin123'),
            ]
        );

        // 2. Initial Packages
        $packages = [
            [
                'tier' => 'Silver Saver',
                'days' => '9 Hari',
                'tagline' => 'Paket Hemat & Nyaman',
                'price_num' => 25500000,
                'price' => 'Rp 25.5 Juta',
                'hotel_star' => 3,
                'hotel_name' => 'Hotel Al-Kiswah / Setaraf (Makkah)',
                'airline' => 'Batik / Lion Air (Direct)',
                'month' => 'September 2026',
                'badge' => 'Hemat',
                'popular' => false,
                'features' => [
                    'Tiket pesawat PP Direct',
                    'Hotel Bintang 3 (Jarak ±500m)',
                    'Visa Umrah Resmi',
                    'Bus AC Executive',
                    'Makan 3x sehari (Indonesian Food)',
                    'Pembimbing Ibadah (Muthawwif)',
                    'Perlengkapan Umrah Lengkap',
                ],
            ],
            [
                'tier' => 'Gold Favorit',
                'days' => '12 Hari',
                'tagline' => 'Paket Paling Laris & Nyaman',
                'price_num' => 34900000,
                'price' => 'Rp 34.9 Juta',
                'hotel_star' => 4,
                'hotel_name' => 'Anjum / Grand Plaza (Depan Masjid)',
                'airline' => 'Saudia Airlines (Direct Flight)',
                'month' => 'Oktober 2026',
                'badge' => 'Terfavorit',
                'popular' => true,
                'features' => [
                    'Tiket pesawat PP Direct Saudia',
                    'Hotel Bintang 4 Pelataran Masjid',
                    'Kereta Cepat Haramain Express',
                    'Visa Umrah & Asuransi',
                    'Full Ziarah Makkah & Madinah',
                    'Makan Buffet 3x Sehari',
                    'Manasik Umrah Eksklusif',
                ],
            ],
            [
                'tier' => 'Platinum VIP',
                'days' => '12 Hari',
                'tagline' => 'Pengalaman Ibadah Mewah Ring 1',
                'price_num' => 48500000,
                'price' => 'Rp 48.5 Juta',
                'hotel_star' => 5,
                'hotel_name' => 'Fairmont Makkah Clock Tower / Pullman',
                'airline' => 'Saudia Airlines (Business Class Available)',
                'month' => 'November 2026',
                'badge' => 'VIP Ring 1',
                'popular' => false,
                'features' => [
                    'Hotel Bintang 5 Pelataran Utama Masjidil Haram',
                    'Kereta Cepat Haramain Executive',
                    'Ziarah Khusus VIP & Thaif Tour',
                    'Private Bus VIP Coach',
                    'Makan Full International Buffet',
                    'Muthawwif Senior / Ustaz Kondang',
                    'Layanan Handling Bandara VIP',
                ],
            ],
            [
                'tier' => 'Umrah Ramadhan',
                'days' => '10 Hari',
                'tagline' => 'Raih Keberkahan Awal Ramadhan',
                'price_num' => 39500000,
                'price' => 'Rp 39.5 Juta',
                'hotel_star' => 4,
                'hotel_name' => 'Pullman Zamzam / Al-Shohada',
                'airline' => 'Qatar Airways / Saudia',
                'month' => 'Ramadhan 2027',
                'badge' => 'Ramadhan Spesial',
                'popular' => false,
                'features' => [
                    'Suasana Ibadah Khusyuk Awal Ramadhan',
                    'Hotel Pelataran Masjidil Haram',
                    'Menu Sahur & Buka Puasa Buffet',
                    'Shalat Tarawih Berjamaah di Haramain',
                    'Perlengkapan Spesial Ramadhan',
                ],
            ],
        ];

        foreach ($packages as $pkg) {
            Package::create($pkg);
        }

        // 3. Initial Gallery Items with Departure Details
        $galleries = [
            [
                'title' => 'Keberangkatan Jamaah Kloter VIP Ring 1',
                'departure_date' => '12 Oktober 2026',
                'description' => 'Pemberangkatan jamaah Paket VIP Ring 1 di Bandara Soekarno Hatta (Terminal 3)',
                'image_path' => '/images/album/hero-dashboard.jpg',
            ],
            [
                'title' => 'Ziarah & Manasik Jamaah Makkah Al-Mukarramah',
                'departure_date' => '15 Oktober 2026',
                'description' => 'Momen kebersamaan jamaah KSA Tour saat ziarah Jabal Rahmah & Jabal Nur Makkah',
                'image_path' => '/images/album/logo_ksa.jpg',
            ],
        ];

        foreach ($galleries as $gal) {
            Gallery::create($gal);
        }
    }
}
