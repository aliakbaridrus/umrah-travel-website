import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Phone, ShieldCheck } from "lucide-react";

const HERO_SLIDES = [
  {
    id: 1,
    title: "KSA TOUR",
    subtitle: "HAJJ & UMRAH 2026",
    arabic: "حَجّ & عُمْرَة 2026",
    desc: "Biro Perjalanan Ibadah Umrah & Haji Khusus Terpercaya • Melayani Sepenuh Hati",
    bgClass: "hero-bg",
  },
  {
    id: 2,
    title: "KSA TOUR",
    subtitle: "PAKET VIP HARAMAIN 2026",
    arabic: "زِيَارَة المَكَّة وَالمَدِينَة",
    desc: "Hotel Bintang 5 Ring 1 Pelataran Masjidil Haram & Kereta Cepat Express",
    bgClass: "hero-bg",
  },
  {
    id: 3,
    title: "KSA TOUR",
    subtitle: "UMRAH RAMADHAN 1448 H",
    arabic: "رَمَضَان المَبَارَك 2027",
    desc: "Raih Keberkahan Lailatul Qadr & Awal Ramadhan Bersama Pembimbing Experienced",
    bgClass: "hero-bg",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section
      id="beranda"
      className="hero-bg min-h-[92vh] flex items-center justify-center relative overflow-hidden select-none"
    >
      {/* Dark Vignette Overlay for Dream Tour contrast style */}
      <div className="absolute inset-0 bg-slate-950/45 backdrop-brightness-[0.88] z-0" />

      {/* Top Left Watermark */}
      <div className="absolute top-20 left-6 sm:left-12 z-20 hidden sm:flex items-center gap-2 text-white/70 text-xs tracking-widest font-semibold uppercase">
        <div className="w-6 h-6 rounded-full border border-gold/40 flex items-center justify-center bg-gold/10 text-gold text-[10px]">
          🕋
        </div>
        <span>KSA GROUP</span>
      </div>

      {/* Top Right Watermark */}
      <div className="absolute top-20 right-6 sm:right-12 z-20 hidden sm:flex items-center gap-2 text-white/70 text-xs tracking-widest font-semibold uppercase">
        <span>KSA TOUR • HAJJ & UMRAH</span>
        <ShieldCheck size={16} className="text-gold" />
      </div>

      {/* Left Carousel Arrow Button */}
      <button
        onClick={prevSlide}
        className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/30 hover:bg-gold/90 text-white hover:text-slate-950 border border-white/20 hover:border-gold backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg group"
        aria-label="Previous slide"
      >
        <ChevronLeft size={26} className="group-hover:-translate-x-0.5 transition-transform" />
      </button>

      {/* Right Carousel Arrow Button */}
      <button
        onClick={nextSlide}
        className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/30 hover:bg-gold/90 text-white hover:text-slate-950 border border-white/20 hover:border-gold backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg group"
        aria-label="Next slide"
      >
        <ChevronRight size={26} className="group-hover:translate-x-0.5 transition-transform" />
      </button>

      {/* CENTER DREAM-TOUR-STYLE EMBLEM & LOGO CONTENT */}
      <div className="max-w-4xl mx-auto px-6 py-28 sm:py-36 relative z-10 w-full text-center flex flex-col items-center justify-center">
        {/* Emblem Architecture Icon */}
        <div className="anim-fade mb-5 flex flex-col items-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-gold/60 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 shadow-2xl shadow-gold/20">
            <svg viewBox="0 0 100 100" className="w-full h-full text-gold stroke-gold" fill="none">
              <path d="M50 10 L85 30 L85 70 L50 90 L15 70 L15 30 Z" strokeWidth="2.5" />
              <rect x="35" y="35" width="30" height="30" strokeWidth="2.5" />
              <path d="M50 20 L50 35" strokeWidth="2" />
              <path d="M35 50 L65 50" strokeWidth="1.5" opacity="0.6" />
              <circle cx="50" cy="50" r="6" fill="#d4af37" />
            </svg>
          </div>
        </div>

        {/* Center Main Title Block (Dream Hajj style) */}
        <div className="anim-fade anim-delay-1 max-w-3xl">
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.05] drop-shadow-[0_8px_30px_rgba(0,0,0,0.8)]">
            {slide.title}
          </h1>

          <div className="flex items-center justify-center gap-3 mt-2 sm:mt-3">
            <div className="h-0.5 w-10 sm:w-16 bg-gradient-to-r from-transparent to-gold" />
            <span className="font-heading text-2xl sm:text-4xl font-bold text-gold tracking-wider uppercase drop-shadow-md">
              {slide.subtitle}
            </span>
            <div className="h-0.5 w-10 sm:w-16 bg-gradient-to-l from-transparent to-gold" />
          </div>

          {/* Calligraphy Badge */}
          <div className="mt-3 inline-block px-5 py-1.5 rounded-full bg-black/40 border border-gold/40 text-gold-light font-serif text-lg sm:text-xl tracking-widest backdrop-blur-md shadow-inner">
            {slide.arabic}
          </div>

          <p className="text-white/90 text-sm sm:text-base md:text-lg mt-5 max-w-xl mx-auto leading-relaxed font-medium drop-shadow-md">
            {slide.desc}
          </p>
        </div>

        {/* CTA Buttons Centered Below Emblem */}
        <div className="anim-fade anim-delay-3 flex flex-col sm:flex-row gap-4 justify-center items-center mt-8 w-full">
          <a
            href="#paket"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full font-extrabold text-sm text-slate-950 transition-all duration-300 hover:scale-105 bg-gradient-to-r from-gold via-gold-light to-gold shadow-[0_10px_30px_rgba(212,175,55,0.4)]"
          >
            <Star size={18} className="fill-slate-950" />
            Lihat Paket Umrah 2026
          </a>
          <a
            href="#kontak"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full border-2 border-white/30 bg-black/30 text-white hover:border-gold hover:text-gold font-bold text-sm transition-all duration-300 backdrop-blur-md hover:bg-black/50"
          >
            <Phone size={17} />
            Konsultasi Gratis via WA
          </a>
        </div>

        {/* Slide Indicators Dots */}
        <div className="flex items-center gap-2.5 mt-8">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentSlide === idx
                  ? "w-8 bg-gold"
                  : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Gold Bottom Border Accent Line */}
      <div className="absolute bottom-0 left-0 w-full gold-line z-20" />
    </section>
  );
}

