import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../navLinks";
import useActiveSection from "../hooks/useActiveSection";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV_LINKS.map((l) => l.id));

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-xs"
    >
      <div className="w-full px-4 sm:px-8 md:px-12 flex items-center justify-between h-16">
        <a href="#beranda" className="flex items-center">
          <img
            src="/images/album/logo_ksa.jpg"
            alt="KSA Tour Travel"
            className="h-11 sm:h-12 w-auto object-contain rounded-md"
          />
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`text-sm font-semibold transition-colors ${
                active === link.id ? "text-gold font-bold" : "text-slate-700 hover:text-gold"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-slate-800 hover:text-gold p-1"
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
        </div>
      )}
    </nav>
  );
}
