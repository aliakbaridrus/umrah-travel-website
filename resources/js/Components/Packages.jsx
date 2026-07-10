import { CheckCircle, Plane, Building, Utensils, ShieldCheck } from "lucide-react";

const PACKAGES = [
  {
    tier: "Silver",
    days: "9 Hari",
    tagline: "Paket Hemat",
    price: "Rp 25 Juta",
    popular: false,
    features: [
      "Tiket pesawat PP",
      "Hotel Bintang 3",
      "Visa Umrah",
      "Transportasi AC",
      "Makan 3x sehari",
      "Pembimbing ibadah",
      "Perlengkapan umrah",
    ],
  },
  {
    tier: "Gold",
    days: "12 Hari",
    tagline: "Paket Favorit",
    price: "Rp 35 Juta",
    popular: true,
    features: [
      "Tiket pesawat PP",
      "Hotel Bintang 4",
      "Visa Umrah",
      "Transportasi VIP",
      "Makan 3x sehari (menu pilihan)",
      "Pembimbing ibadah berpengalaman",
      "City tour Madinah",
      "Perlengkapan umrah premium",
    ],
  },
  {
    tier: "Platinum",
    days: "14 Hari",
    tagline: "Paket Eksklusif",
    price: "Rp 50 Juta",
    popular: false,
    features: [
      "Tiket pesawat PP (Business)",
      "Hotel Bintang 5 dekat Haram",
      "Visa Umrah prioritas",
      "Transportasi VIP pribadi",
      "Makan 3x (restoran premium)",
      "Ustadz pembimbing pribadi",
      "City tour Makkah & Madinah",
      "Handling bagasi & lounge",
    ],
  },
];

const FACILITIES = [
  { icon: Plane, title: "Tiket Pesawat", desc: "Pulang-pergi" },
  { icon: Building, title: "Hotel", desc: "Dekat Masjidil Haram" },
  { icon: Utensils, title: "Konsumsi", desc: "3 kali sehari" },
  { icon: ShieldCheck, title: "Asuransi", desc: "Perjalanan lengkap" },
];

function PackageCard({ pkg }) {
  return (
    <div
      className={`card-hover bg-white rounded-2xl overflow-hidden relative ${
        pkg.popular ? "shadow-xl border-2 border-gold" : "shadow-md border border-navy/5"
      }`}
    >
      {pkg.popular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-gold text-navy text-[10px] font-bold px-4 py-1 rounded-b-lg uppercase tracking-widest">
          Terpopuler
        </div>
      )}
      <div
        className={`p-6 text-center ${
          pkg.popular ? "bg-gradient-to-br from-navy to-navy-light" : "bg-navy"
        }`}
      >
        <span className="pkg-badge text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {pkg.tier}
        </span>
        <p className="font-heading text-3xl font-bold text-white mt-4">{pkg.days}</p>
        <p className="text-white/50 text-sm mt-1">{pkg.tagline}</p>
      </div>
      <div className="p-6">
        <p className="text-center mb-5">
          <span className="font-heading text-2xl font-bold text-dark-green">{pkg.price}</span>
          <span className="text-navy/40 text-xs">/orang</span>
        </p>
        <ul className="space-y-2.5 text-sm text-navy/70">
          {pkg.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <CheckCircle size={16} className="text-gold flex-shrink-0 mt-0.5" />
              {feature}
            </li>
          ))}
        </ul>
        <a
          href="#kontak"
          className={`mt-6 block text-center py-2.5 rounded-lg font-semibold text-sm transition-all ${
            pkg.popular
              ? "text-navy hover:scale-105 bg-gradient-to-br from-gold to-gold-light"
              : "border-2 border-gold text-gold hover:bg-gold hover:text-navy"
          }`}
        >
          Daftar Sekarang
        </a>
      </div>
    </div>
  );
}

export default function Packages() {
  return (
    <section id="paket" className="py-20 pattern-islamic">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-gold text-xs font-semibold tracking-widest uppercase">
            Pilihan Paket
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-2">
            Paket Umrah Kami
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
          <p className="text-navy/60 mt-4 max-w-xl mx-auto text-sm">
            Pilih paket yang sesuai dengan kebutuhan dan budget Anda. Semua paket
            sudah termasuk fasilitas lengkap.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.tier} pkg={pkg} />
          ))}
        </div>

        <div className="mt-16">
          <h3 className="font-heading text-2xl font-bold text-center text-navy mb-8">
            Fasilitas Umum Semua Paket
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {FACILITIES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-5 text-center shadow-sm border border-navy/5"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-3">
                  <Icon size={22} className="text-gold" />
                </div>
                <p className="text-sm font-semibold text-navy">{title}</p>
                <p className="text-xs text-navy/50 mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
