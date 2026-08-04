const STATS = [
  { value: "500+", label: "Jamaah Terlayani" },
  { value: "10+", label: "Tahun Pengalaman" },
  { value: "4.9", label: "Rating Kepuasan" },
  { value: "100%", label: "Izin Resmi" },
];

export default function Stats() {
  return (
    <section className="bg-slate-50 py-8 border-y border-gray-200/80">
      <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <span className="font-heading text-2xl sm:text-3xl font-extrabold text-gold">
              {stat.value}
            </span>
            <p className="text-slate-600 text-xs font-semibold mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
