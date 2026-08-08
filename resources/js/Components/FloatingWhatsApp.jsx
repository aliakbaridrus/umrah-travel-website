import { useState } from "react";
import { MessageCircle, X, PhoneCall, Sparkles } from "lucide-react";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(true);

  const defaultWaNumber = "6281234567890";
  const defaultMessage = encodeURIComponent(
    "Assalamu'alaikum Admin KSA Tour Travel, saya ingin konsultasi paket Umrah 2026 dan info pendaftaran."
  );

  return (
    <aside
      aria-label="Kontak Cepat WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 select-none"
    >
      {/* Interactive Tooltip Card */}
      {showTooltip && (
        <div className="bg-slate-950/95 border border-gold/40 text-white rounded-2xl p-3.5 shadow-2xl backdrop-blur-md max-w-xs anim-fade flex items-start gap-3 relative">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping mt-1 shrink-0" />
          <div>
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-gold">
              <Sparkles size={12} />
              <span>Konsultan KSA Tour Online</span>
            </div>
            <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
              Ada pertanyaan seputar paket umrah? Chat langsung dengan tim kami via WhatsApp.
            </p>
          </div>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-slate-400 hover:text-white p-0.5"
            aria-label="Tutup pesan"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Main Floating Button */}
      <a
        href={`https://wa.me/${defaultWaNumber}?text=${defaultMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp KSA Tour"
        className="group relative flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-bold text-xs rounded-full shadow-2xl hover:scale-105 hover:brightness-110 transition-all duration-300 border-2 border-white/20"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-200" />
        </span>
        <MessageCircle size={20} className="fill-white group-hover:rotate-12 transition-transform" />
        <span className="hidden sm:inline font-extrabold tracking-wide">Konsultasi Umrah (WA)</span>
      </a>
    </aside>
  );
}
