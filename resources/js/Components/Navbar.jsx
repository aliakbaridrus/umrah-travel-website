import { useState, useEffect } from "react";
import { Menu, X, PhoneCall } from "lucide-react";
import { NAV_LINKS } from "../navLinks";
import useActiveSection from "../hooks/useActiveSection";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const active = useActiveSection(NAV_LINKS.map((l) => l.id));

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-xs"
    >
      {/* Scroll Progress Bar */}
      <div
        className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-gold via-amber-300 to-gold z-50 transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 sm:h-18">
        <a href="#beranda" className="flex items-center shrink-0">
          <img
            src="/images/album/logo_ksa.jpg"
            alt="KSA Tour Travel"
            className="h-11 sm:h-12 w-auto object-contain rounded-md"
          />
        </a>

        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "text-gold font-bold bg-amber-50/70"
                    : "text-slate-700 hover:text-gold hover:bg-slate-50"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 bg-gold rounded-full" />
                )}
              </a>
            );
          })}
        </div>

        {/* Quick Consultation Button on Desktop */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="https://wa.me/6281234567890?text=Assalamu'alaikum%20Admin%20KSA%20Tour,%20saya%20ingin%20konsultasi%20paket%20umrah"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 bg-gradient-to-r from-gold to-amber-400 text-slate-950 font-bold text-xs rounded-xl hover:brightness-110 transition-all shadow-xs flex items-center gap-2"
          >
            <PhoneCall size={14} /> Hubungi Kami
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-slate-800 hover:text-gold p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col md:hidden bg-white border-t border-gray-100 shadow-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className={`px-6 py-3 text-sm font-medium border-b border-gray-50 ${
                active === link.id ? "text-gold font-bold bg-amber-50/50" : "text-slate-700 hover:text-gold hover:bg-slate-50"
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="p-4 bg-slate-50">
            <a
              href="https://wa.me/6281234567890?text=Assalamu'alaikum%20Admin%20KSA%20Tour,%20saya%20ingin%20konsultasi%20paket%20umrah"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 bg-gradient-to-r from-gold to-amber-400 text-slate-950 font-bold text-xs rounded-xl text-center flex items-center justify-center gap-2"
            >
              <PhoneCall size={14} /> Hubungi Kami via WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
