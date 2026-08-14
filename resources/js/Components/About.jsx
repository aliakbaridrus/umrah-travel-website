import { useState } from "react";
import { Award, Users, HeartHandshake, Sparkles, CheckCircle2, ShieldCheck, Compass, Target } from "lucide-react";

const HIGHLIGHTS = [
  { icon: Award, title: "Izin Resmi PPIU", desc: "Kemenag RI Terakreditasi" },
  { icon: Users, title: "Pembimbing Senior", desc: "Muthawwif berpengalaman" },
  { icon: HeartHandshake, title: "Layanan Khusyuk", desc: "Pendampingan 24/7" },
  { icon: Sparkles, title: "Biaya Transparan", desc: "Tanpa biaya tersembunyi" },
];

const VALUES = [
  {
    icon: Compass,
    title: "Visi Kami",
    content: "Menjadi biro perjalanan ibadah Umrah dan Haji Khusus terdepan di Indonesia yang dipercaya karena integritas, keikhlasan pelayanan, serta kenyamanan fasilitas jamaah.",
  },
  {
    icon: Target,
    title: "Misi Kami",
    content: "Memberikan bimbingan ibadah sesuai sunnah Rasulullah SAW, memprioritaskan hotel ring 1 dekat Masjidil Haram, serta mengutamakan keselamatan dan kekhusyukan setiap tamu Allah.",
  },
];

export default function About() {
  const [activeTab, setActiveTab] = useState("highlights");

  return (
    <section id="tentang" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pattern-islamic" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="text-gold text-xs font-bold tracking-widest uppercase">
            Tentang Kami
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Mengenal KSA Tour Travel
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              <strong>KSA Tour Travel</strong> adalah biro perjalanan ibadah umrah dan haji khusus berizin resmi yang berdedikasi melayani umat Islam di Indonesia selama lebih dari 10 tahun.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm mt-3">
              Kami hadir memastikan setiap langkah perjalanan Anda ke Tanah Suci menjadi momen spiritual yang nyaman, aman, dan penuh keberkahan melalui fasilitas hotel terbaik, tiket pesawat terkonfirmasi, dan bimbingan manasik komprehensif.
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-3.5 mt-6">
              {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="bg-slate-50 rounded-2xl p-4 border border-gray-200/80 hover:border-gold/50 transition-all shadow-2xs hover:shadow-xs"
                >
                  <div className="w-9 h-9 rounded-xl bg-gold/10 text-gold flex items-center justify-center mb-2.5">
                    <Icon size={20} />
                  </div>
                  <p className="text-slate-900 font-bold text-xs sm:text-sm">{title}</p>
                  <p className="text-slate-500 text-[11px] mt-0.5 font-medium">{desc}</p>
                </div>
              ))}
            </div>

            {/* Vision & Mission Banner */}
            <div className="mt-6 bg-slate-900 text-white rounded-2xl p-5 border border-gold/30 shadow-md">
              <div className="flex items-center gap-2 text-gold font-bold text-xs uppercase tracking-wider mb-2">
                <ShieldCheck size={16} /> Komitmen Pelayanan Amanah
              </div>
              <p className="text-slate-300 text-xs leading-relaxed">
                "Melayani Tamu Allah Sepenuh Hati, Menuju Ibadah Umrah yang Mabrur dan Penuh Ketentraman Jiwa."
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-gold/20 via-amber-200/20 to-gold/20 rounded-full blur-xl opacity-70 group-hover:opacity-100 transition-opacity" />
              <img
                src="/images/album/logo_ksa.jpg"
                alt="Logo Resmi KSA Tour Travel"
                className="relative z-10 w-full max-w-xs sm:max-w-sm md:max-w-md h-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Trust Badges */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-full flex items-center gap-1.5 border border-gray-200">
                <CheckCircle2 size={13} className="text-gold" /> Terdaftar di Kemenag RI
              </span>
              <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-full flex items-center gap-1.5 border border-gray-200">
                <CheckCircle2 size={13} className="text-gold" /> IATA Accredited
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
