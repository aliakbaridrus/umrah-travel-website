export default function Footer() {
  return (
    <footer className="bg-slate-50 py-10 border-t border-gray-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-gold to-[#b8960c] shadow-xs">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5">
              <path d="M12 2L15 8H9L12 2Z" />
              <rect x="6" y="8" width="12" height="12" rx="1" />
            </svg>
          </div>
          <span className="font-heading font-extrabold text-slate-900">KSA TOUR <span className="text-gold">TRAVEL</span></span>
        </div>
        <p className="text-slate-600 text-xs mb-6">
          Melayani perjalanan ibadah umrah dengan sepenuh hati
        </p>
        <div className="gold-line max-w-xs mx-auto mb-6" />
        <p className="text-slate-500 text-[11px]">
          © {new Date().getFullYear()} KSA Tour Travel. Semua hak dilindungi.
        </p>
      </div>
    </footer>
  );
}
