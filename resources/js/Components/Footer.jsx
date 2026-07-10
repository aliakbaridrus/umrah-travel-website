export default function Footer() {
  return (
    <footer className="bg-navy py-10 border-t border-gold/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-gold to-[#b8960c]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0c1a2e" strokeWidth="2.5">
              <path d="M12 2L15 8H9L12 2Z" />
              <rect x="6" y="8" width="12" height="12" rx="1" />
            </svg>
          </div>
          <span className="font-heading font-bold text-gold">KSA Tour Travel</span>
        </div>
        <p className="text-white/30 text-xs mb-6">
          Melayani perjalanan ibadah umrah dengan sepenuh hati
        </p>
        <div className="gold-line max-w-xs mx-auto mb-6" />
        <p className="text-white/20 text-[11px]">
          © {new Date().getFullYear()} KSA Tour Travel. Semua hak dilindungi.
        </p>
      </div>
    </footer>
  );
}
