import { Star, Phone } from "lucide-react";

export default function Hero() {
    return (
        <section
            id="beranda"
            className="hero-bg min-h-[92vh] flex items-center relative overflow-hidden"
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-28 sm:py-32 relative z-10 w-full">
                <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
                    <div className="anim-fade inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-black/20 backdrop-blur-md mb-6">
                        <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                        <span className="text-gold text-xs font-semibold tracking-[0.25em] uppercase">
                            KSA Tour Travel
                        </span>
                    </div>
                    <h1 className="anim-fade anim-delay-1 font-heading text-4xl sm:text-5xl lg:text-7xl font-semibold text-white leading-[1.05] mb-5 drop-shadow-[0_6px_24px_rgba(0,0,0,0.5)]">
                        Wujudkan Ibadah
                        <br />
                        <span className="text-gold tracking-[0.08em]">
                            Umrah
                        </span>
                        <span className="block text-white/90 text-3xl sm:text-4xl lg:text-5xl mt-2 tracking-[0.16em] uppercase">
                            Dengan Khusyuk
                        </span>
                    </h1>
                    <p className="anim-fade anim-delay-2 text-white/80 text-base sm:text-lg max-w-xl mb-8 leading-relaxed mx-auto lg:mx-0 drop-shadow-[0_3px_12px_rgba(0,0,0,0.45)]">
                        Bersama KSA Tour Travel, perjalanan ibadah Anda ke Tanah
                        Suci hadir dalam suasana yang tenang, berwibawa, dan
                        nyaman.
                    </p>
                    <div className="anim-fade anim-delay-3 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                        <a
                            href="#paket"
                            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full font-semibold text-sm text-navy transition-all hover:scale-105 bg-gradient-to-br from-gold to-gold-light shadow-[0_14px_35px_rgba(212,175,55,0.28)]"
                        >
                            <Star size={18} />
                            Lihat Paket Umrah
                        </a>
                        <a
                            href="#kontak"
                            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-white/20 bg-white/10 text-white hover:border-gold hover:text-gold font-medium text-sm transition-all backdrop-blur-sm"
                        >
                            <Phone size={16} />
                            Hubungi Kami
                        </a>
                    </div>
                </div>
            </div>
            <div className="absolute bottom-0 left-0 w-full gold-line" />
        </section>
    );
}
