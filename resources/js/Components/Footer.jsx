export default function Footer() {
  return (
    <footer className="bg-slate-50 py-10 border-t border-gray-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="flex items-center justify-center mb-4">
          <img
            src="/images/album/logo_ksa.jpg"
            alt="KSA Tour Travel Logo"
            className="h-12 sm:h-14 w-auto object-contain"
          />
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
