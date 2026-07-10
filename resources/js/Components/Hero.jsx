import { Star, Phone } from "lucide-react";
import MosqueIllustration from "./MosqueIllustration";

export default function Hero() {
  return (
    <section id="beranda" className="hero-bg min-h-[90vh] flex items-center relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-32 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="anim-fade inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 mb-6">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-gold text-xs font-medium tracking-wider uppercase">
                Terpercaya &amp; Berpengalaman
              </span>
            </div>
            <h1 className="anim-fade anim-delay-1 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Wujudkan Ibadah
              <br />
              <span className="text-gold">Umrah</span> Anda
            </h1>
            <p className="anim-fade anim-delay-2 text-white/70 text-base sm:text-lg max-w-lg mb-8 leading-relaxed mx-auto lg:mx-0">
              Bersama KSA Tour Travel, perjalanan ibadah Anda ke Tanah Suci akan
              menjadi pengalaman yang nyaman, aman, dan penuh kekhusyukan.
            </p>
            <div className="anim-fade anim-delay-3 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a
                href="#paket"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg font-semibold text-sm text-navy transition-all hover:scale-105 bg-gradient-to-br from-gold to-gold-light"
              >
                <Star size={18} />
                Lihat Paket Umrah
              </a>
              <a
                href="#kontak"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg border border-white/20 text-white hover:border-gold hover:text-gold font-medium text-sm transition-all"
              >
                <Phone size={16} />
                Hubungi Kami
              </a>
            </div>
          </div>

          <div className="flex-1 flex justify-center anim-fade anim-delay-2">
            <MosqueIllustration />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full gold-line" />
    </section>
  );
}
