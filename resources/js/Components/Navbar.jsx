import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../navLinks";
import useActiveSection from "../hooks/useActiveSection";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV_LINKS.map((l) => l.id));

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-navy/95 backdrop-blur-md"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <a href="#beranda" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full flex items-center justify-center bg-gradient-to-br from-gold to-[#b8960c]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0c1a2e" strokeWidth="2.5">
              <path d="M12 2L15 8H9L12 2Z" />
              <rect x="6" y="8" width="12" height="12" rx="1" />
              <path d="M12 8V20" />
              <path d="M6 14H18" />
            </svg>
          </div>
          <span className="font-heading font-bold text-gold text-lg tracking-wide">
            KSA Tour Travel
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`text-sm font-medium transition-colors ${
                active === link.id ? "text-gold" : "text-white/90 hover:text-gold"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-gold"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col md:hidden bg-navy-light border-t border-gold/10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className="px-6 py-3 text-white/90 hover:text-gold hover:bg-white/5 text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
