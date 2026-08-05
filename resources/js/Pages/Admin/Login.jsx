import { useState } from "react";
import { useForm, Head } from "@inertiajs/react";
import { Lock, Mail, Shield, ArrowLeft } from "lucide-react";

export default function Login() {
  const { data, setData, post, processing, errors } = useForm({
    email: "admin@ksatour.id",
    password: "",
    remember: true,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    post("/admin/login");
  };

  return (
    <>
      <Head title="Login Admin - KSA Tour Travel" />
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 relative overflow-hidden select-none">
        {/* Subtle Background Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-md w-full relative z-10">
          <div className="text-center mb-8">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-gold/80 hover:text-gold mb-6 transition-colors"
            >
              <ArrowLeft size={16} /> Kembali ke Halaman Utama
            </a>
            <div className="w-16 h-16 rounded-2xl bg-white/10 border border-gold/40 flex items-center justify-center mx-auto mb-4 backdrop-blur-md shadow-xl shadow-gold/10">
              <img
                src="/images/album/logo_mini.jpg"
                alt="Logo KSA Tour"
                className="w-12 h-12 object-contain mix-blend-screen"
              />
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-wide">
              ADMIN <span className="text-gold">PANEL</span>
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Dashboard Kelola Paket Harga & Galeri Keberangkatan
            </p>
          </div>

          <div className="bg-slate-900/90 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Email Admin
                </label>
                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="email"
                    value={data.email}
                    onChange={(e) => setData("email", e.target.value)}
                    required
                    placeholder="admin@ksatour.id"
                    className="w-full pl-10 pr-4 py-3 bg-slate-950/80 border border-slate-700/80 rounded-xl text-white text-sm focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="password"
                    value={data.password}
                    onChange={(e) => setData("password", e.target.value)}
                    required
                    placeholder="Masukkan password admin"
                    className="w-full pl-10 pr-4 py-3 bg-slate-950/80 border border-slate-700/80 rounded-xl text-white text-sm focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                {errors.password && (
                  <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.password}</p>
                )}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={data.remember}
                    onChange={(e) => setData("remember", e.target.checked)}
                    className="rounded border-slate-700 text-gold focus:ring-gold bg-slate-950"
                  />
                  <span>Ingat Saya</span>
                </label>
                <span className="text-slate-500">Default: admin@ksatour.id / admin123</span>
              </div>

              <button
                type="submit"
                disabled={processing}
                className="w-full py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-gold via-amber-400 to-gold hover:brightness-110 transition-all duration-300 shadow-lg shadow-gold/20 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Shield size={18} />
                {processing ? "Memproses Login..." : "Masuk ke Dashboard Admin"}
              </button>
            </form>
          </div>

          <p className="text-center text-slate-500 text-xs mt-6">
            © {new Date().getFullYear()} KSA Tour Travel Admin System
          </p>
        </div>
      </div>
    </>
  );
}
