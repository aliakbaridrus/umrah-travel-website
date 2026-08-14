import { Users, Award, Star, ShieldCheck } from "lucide-react";

const STATS = [
  {
    icon: Users,
    value: "5,000+",
    label: "Jamaah Diberangkatkan",
    sub: "Sejak 2016 di seluruh Indonesia",
  },
  {
    icon: Award,
    value: "10+ Tahun",
    label: "Pengalaman Ibadah",
    sub: "Muthawwif tersertifikasi",
  },
  {
    icon: Star,
    value: "4.9 / 5.0",
    label: "Tingkat Kepuasan",
    sub: "Ulasan jamaah terpercaya",
  },
  {
    icon: ShieldCheck,
    value: "100% Resmi",
    label: "Izin Kemenag RI",
    sub: "Pasti Berangkat & Amanah",
  },
];

export default function Stats() {
  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-10 border-y border-gray-200/80 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-gray-100 rounded-2xl p-5 shadow-2xs hover:shadow-md hover:border-gold/50 transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Icon size={20} />
                </div>
                <span className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 group-hover:text-gold transition-colors">
                  {stat.value}
                </span>
                <p className="text-slate-800 text-xs sm:text-sm font-bold mt-1">
                  {stat.label}
                </p>
                <p className="text-slate-500 text-[11px] mt-0.5 font-medium">
                  {stat.sub}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
