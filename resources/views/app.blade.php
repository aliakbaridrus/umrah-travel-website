<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title inertia>{{ config('app.name', 'KSA Tour Travel - Biro Perjalanan Umrah & Haji Khusus') }}</title>
    
    <!-- Primary Meta Tags -->
    <meta name="description" content="KSA Tour Travel - Biro perjalanan ibadah Umrah & Haji Khusus resmi Kementerian Agama RI. Pilihan paket Umrah VIP, fasilitas bintang 4 & 5 dekat Masjidil Haram." />
    <meta name="keywords" content="ksa tour, ksa tour travel, umrah 2026, paket umrah, umrah vip, haji khusus, biro umrah terpercaya" />
    <meta name="author" content="KSA Tour Travel" />
    <meta name="theme-color" content="#d4af37" />

    <!-- Open Graph / Facebook / WhatsApp Preview -->
    <meta property="og:type" content="website" />
    <meta property="og:url" content="{{ url('/') }}" />
    <meta property="og:title" content="KSA Tour Travel - Biro Perjalanan Ibadah Umrah & Haji Khusus" />
    <meta property="og:description" content="Melayani perjalanan ibadah umrah dengan sepenuh hati. Paket hemat, fasilitas hotel dekat masjid, dan pembimbing berpengalaman." />
    <meta property="og:image" content="{{ asset('images/album/hero-dashboard.jpg') }}" />
    <meta property="og:locale" content="id_ID" />

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="KSA Tour Travel - Biro Perjalanan Umrah & Haji Khusus" />
    <meta name="twitter:description" content="Paket Umrah 2026 bersama KSA Tour Travel. Hotel dekat Masjidil Haram & bimbingan muthawwif terpercaya." />
    <meta name="twitter:image" content="{{ asset('images/album/hero-dashboard.jpg') }}" />

    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
    />

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    @inertiaHead
</head>
<body class="h-full font-body bg-white text-slate-900 antialiased selection:bg-gold selection:text-slate-950">
    @inertia
</body>
</html>
