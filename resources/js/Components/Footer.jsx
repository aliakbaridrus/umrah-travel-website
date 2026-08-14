import { NAV_LINKS } from "../navLinks";
import { ShieldCheck, MapPin, Phone, Mail, Lock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-12 border-t border-gold/30 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Brand & Bio */}
          <div>
            <img
              src="/images/album/logo_ksa.jpg"
              alt="KSA Tour Travel Logo"
              className="h-12 w-auto object-contain rounded-md mb-4 bg-white/10 p-1"
            />
            <p className="text-slate-400 text-xs leading-relaxed">
              Biro penyelenggara perjalanan ibadah Umrah & Haji Khusus terpercaya di Indonesia dengan bimbingan ibadah sesuai sunnah dan fasilitas hotel bintang terbaik di Tanah Suci.
            </p>
            <div className="mt-4 flex items-center gap-2 text-gold text-xs font-bold">
              <ShieldCheck size={16} /> Izin Resmi Kemenag RI
            </div>
          </div>

          {/* Col 2: Navigasi Cepat */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-gold/40 pb-1 inline-block">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-slate-400 hover:text-gold text-xs transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Informasi Kontak */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-gold/40 pb-1 inline-block">
              Kantor Pusat
            </h4>
            <ul className="space-y-3 text-slate-400 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
                <span>Grand Galaxy City, Jl. Boulevard Raya RGA No.38, Bekasi Selatan, Jawa Barat 17147</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={14} className="text-gold shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={14} className="text-gold shrink-0" />
                <span>info@ksatourtravel.com</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Keberangkatan & Admin Link */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-gold/40 pb-1 inline-block">
              Jadwal Musim Umrah
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed mb-4">
              Pendaftaran Umrah Musim 1448 H / 2026 - 2027 telah dibuka. Segera amankan kuota seat Anda.
            </p>
            <div className="pt-2">
              <a
                href="/admin/login"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 border border-slate-800 hover:border-gold/40 rounded-lg text-slate-500 hover:text-gold text-[11px] transition-colors"
              >
                <Lock size={12} /> Portal Staff & Admin
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} KSA Tour Travel. Seluruh Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex items-center gap-4 text-xs">
            <span className="hover:text-slate-400 cursor-pointer">Syarat & Ketentuan</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Kebijakan Privasi</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
