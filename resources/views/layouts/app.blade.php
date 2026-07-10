<!doctype html>
<html lang="id" class="h-full">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{{ config('app.name', 'KSA Tour Travel') }}</title>
    <script src="https://cdn.tailwindcss.com/3.4.17"></script>
    <script>
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              navy: "#0c1a2e",
              "navy-light": "#162d4a",
              gold: "#d4af37",
              "gold-light": "#e8cc6e",
              cream: "#faf6ed",
              "dark-green": "#1f4f3f",
            },
          },
        },
      };
    </script>
    <script src="https://cdn.jsdelivr.net/npm/lucide@0.263.0/dist/umd/lucide.min.js"></script>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="{{ asset('css/app.css') }}" />
    <script src="/_sdk/element_sdk.js"></script>
    <script src="/_sdk/data_sdk.js" type="text/javascript"></script>
    @stack('head')
  </head>
  <body class="h-full font-body bg-cream text-navy overflow-auto">
    <header class="fixed w-full top-0 left-0 z-40">
      <nav id="navbar" class="w-full">
        <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="/" class="text-xl font-heading text-navy flex items-center gap-3">
            <span class="text-gold">◐</span>
            <span>KSA Tour</span>
          </a>

          <div class="hidden md:flex items-center gap-6">
            <a href="#" class="text-sm hover:text-gold-light transition">Destinasi</a>
            <a href="#" class="text-sm hover:text-gold-light transition">Paket</a>
            <a href="#" class="text-sm hover:text-gold-light transition">Kontak</a>
            <a href="#" class="btn-primary">Pesan Sekarang</a>
          </div>

          <button id="menu-btn" class="md:hidden p-2 rounded bg-white/80 shadow">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
          </button>
        </div>
        <div id="mobile-menu" class="md:hidden hidden px-4 pb-4">
          <a href="#" class="block py-2">Destinasi</a>
          <a href="#" class="block py-2">Paket</a>
          <a href="#" class="block py-2">Kontak</a>
        </div>
      </nav>
    </header>

    <main class="pt-24">
      <section class="hero max-w-6xl mx-auto px-6 py-20 rounded-lg shadow-lg overflow-hidden animate-on-scroll">
        <div class="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 class="text-4xl md:text-5xl font-heading leading-tight mb-4">Jelajahi Keajaiban Arab Saudi<br/><span class="text-gold">Bersama KSA Tour</span></h1>
            <p id="hero-sub" class="text-lg text-navy/80 mb-6 animate-on-scroll">Rencanakan perjalanan Anda dengan paket terbaik dan pengalaman otentik.</p>
            <div class="flex gap-4">
              <a href="#" class="btn-primary">Lihat Paket</a>
              <a href="#" class="btn-outline">Hubungi Kami</a>
            </div>
          </div>
          <div class="relative">
            <div class="bg-gradient-to-br from-navy-light to-gold-light rounded-xl p-6 text-cream shadow-xl float-card animate-on-scroll">
              <h3 class="font-heading text-2xl mb-2">Paket Populer</h3>
              <p class="text-sm">Umrah nyaman, wisata bersejarah, dan paket eksklusif.</p>
            </div>
          </div>
        </div>
      </section>

      @yield('content')
    </main>

    <script src="{{ asset('js/app.js') }}"></script>
    @stack('scripts')
  </body>
</html>
