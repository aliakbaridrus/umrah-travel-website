import { Award, Users, HeartHandshake, Sparkles } from "lucide-react";

const HIGHLIGHTS = [
  { icon: Award, title: "Izin Resmi", desc: "Kemenag RI" },
  { icon: Users, title: "Tim Profesional", desc: "Berpengalaman" },
  { icon: HeartHandshake, title: "Pelayanan Prima", desc: "24/7 Support" },
  { icon: Sparkles, title: "Harga Transparan", desc: "Tanpa biaya tersembunyi" },
];

export default function About() {
  return (
    <section id="tentang" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04] pattern-islamic" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="text-gold text-xs font-bold tracking-widest uppercase">
            Tentang Kami
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Tentang KSA Tour Travel
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-slate-600 leading-relaxed text-sm">
              KSA Tour Travel adalah biro perjalanan ibadah umrah yang berpengalaman
              lebih dari 10 tahun dalam melayani jamaah Indonesia. Kami berkomitmen
              memberikan pelayanan terbaik dengan harga yang terjangkau, sehingga
              setiap jamaah dapat menjalankan ibadah umrah dengan nyaman dan tenang.
              Dengan izin resmi dari Kementerian Agama, kami menjamin keamanan dan
              kenyamanan perjalanan ibadah Anda.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-slate-50 rounded-xl p-4 border border-gray-200/80 hover:border-gold/40 transition-all shadow-xs">
                  <Icon size={26} className="text-gold mb-2" />
                  <p className="text-slate-900 font-bold text-sm">{title}</p>
                  <p className="text-slate-500 text-xs mt-1">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center items-center">
            <img
              src="/images/album/logo_ksa.jpg"
              alt="Logo Resmi KSA Tour Travel"
              className="w-full max-w-xs sm:max-w-sm md:max-w-md h-auto object-contain hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
