import { useState, useMemo } from "react";
import {
  CheckCircle,
  Plane,
  Building,
  Utensils,
  ShieldCheck,
  Search,
  SlidersHorizontal,
  RotateCcw,
  Star,
  Calendar,
  Sparkles,
  ChevronDown,
  ArrowUpDown,
  Tag,
  Check
} from "lucide-react";

const PACKAGES = [
  {
    id: "silver-9",
    tier: "Silver Saver",
    days: "9 Hari",
    tagline: "Paket Hemat & Nyaman",
    priceNum: 25500000,
    price: "Rp 25.5 Juta",
    hotelStar: 3,
    hotelName: "Hotel Al-Kiswah / Setaraf (Makkah)",
    airline: "Batik / Lion Air (Direct)",
    month: "September 2026",
    monthsAvailable: ["September 2026", "Oktober 2026"],
    popular: false,
    badge: "Hemat",
    features: [
      "Tiket pesawat PP Direct",
      "Hotel Bintang 3 (Jarak ±500m)",
      "Visa Umrah Resmi",
      "Bus AC Executive",
      "Makan 3x sehari (Indonesian Food)",
      "Pembimbing Ibadah (Muthawwif)",
      "Perlengkapan Umrah Lengkap",
    ],
  },
  {
    id: "gold-12",
    tier: "Gold Favorit",
    days: "12 Hari",
    tagline: "Paket Paling Laris & Nyaman",
    priceNum: 34900000,
    price: "Rp 34.9 Juta",
    hotelStar: 4,
    hotelName: "Anjum / Grand Plaza (Depan Masjid)",
    airline: "Saudia Airlines (Direct Flight)",
    month: "Oktober 2026",
    monthsAvailable: ["September 2026", "Oktober 2026", "November 2026"],
    popular: true,
    badge: "Terfavorit",
    features: [
      "Tiket pesawat PP Direct Saudia",
      "Hotel Bintang 4 (Pelataran Masjid)",
      "Visa Umrah Prioritas",
      "Transportasi VIP Bus 2024",
      "Makan 3x Sehari (Menu Spesial)",
      "City Tour Madinah & Makkah",
      "Kereta Cepat Haramain Express",
      "Perlengkapan Umrah Premium",
    ],
  },
  {
    id: "platinum-14",
    tier: "Platinum VIP",
    days: "14 Hari",
    tagline: "Paket Eksklusif Tanpa Beban",
    priceNum: 49500000,
    price: "Rp 49.5 Juta",
    hotelStar: 5,
    hotelName: "Pulman Zamzam / FairMont Clock Tower",
    airline: "Garuda Indonesia / Saudia",
    month: "November 2026",
    monthsAvailable: ["September 2026", "Oktober 2026", "November 2026", "Desember 2026"],
    popular: true,
    badge: "Eksklusif",
    features: [
      "Tiket pesawat PP Direct Premium",
      "Hotel Bintang 5 Ring 1 (Haram View)",
      "Visa Umrah Prioritas Fast-Track",
      "Kereta Cepat Haramain Business Class",
      "Makan 3x (Buffet International)",
      "Ustadz Pembimbing Pribadi",
      "Handling Bagasi Full Service & Lounge",
      "City Tour Lengkap + Thaif Tour",
    ],
  },
  {
    id: "ramadhan-12",
    tier: "Special Ramadhan",
    days: "12 Hari",
    tagline: "Lailatul Qadr & Awal Ramadhan",
    priceNum: 42000000,
    price: "Rp 42.0 Juta",
    hotelStar: 4,
    hotelName: "Hotel Movienpick / Setaraf",
    airline: "Saudia Airlines Direct",
    month: "Ramadhan 2027",
    monthsAvailable: ["Ramadhan 2027"],
    popular: false,
    badge: "Special Ramadhan",
    features: [
      "Penerbangan Direct Makkah",
      "Hotel Bintang 4 Sangat Dekat",
      "Sahur & Buka Puasa Buffet Spesial",
      "Bimbingan Tarawih & Itikaf",
      "Kereta Cepat Haramain Express",
      "Air Zamzam 5 Liter & Souvenir",
    ],
  },
  {
    id: "turkey-12",
    tier: "Umrah Plus Turkey",
    days: "12 Hari",
    tagline: "Ziarah 2 Negara (KSA + Istanbul)",
    priceNum: 46500000,
    price: "Rp 46.5 Juta",
    hotelStar: 4,
    hotelName: "Istanbul 5★ + Makkah 4★",
    airline: "Turkish Airlines",
    month: "Desember 2026",
    monthsAvailable: ["November 2026", "Desember 2026"],
    popular: false,
    badge: "Plus Turkey",
    features: [
      "City Tour Istanbul & Bosphorus Cruise",
      "Tiket Pesawat Full Service",
      "Hotel Bintang 4 & 5 Pilihan",
      "Makan 3x Sehari Kuliner Khas",
      "Visa Umrah + Visa Turkey",
      "Guide Lokal Professional di Turkey",
    ],
  },
  {
    id: "royal-vvip-10",
    tier: "Royal VVIP Haramain",
    days: "10 Hari",
    tagline: "Kenyamanan Maksimal Suite Clock Tower",
    priceNum: 62000000,
    price: "Rp 62.0 Juta",
    hotelStar: 5,
    hotelName: "Raffles Makkah Palace (Suite Room)",
    airline: "Emirates / Garuda Business Class",
    month: "Desember 2026",
    monthsAvailable: ["Desember 2026", "Ramadhan 2027"],
    popular: false,
    badge: "Royal VVIP",
    features: [
      "Business Class Airline Seats",
      "Hotel Bintang 5 Suite Direct Kaaba View",
      "Personal Butler & Private Transport GMC",
      "Kereta Cepat First Class",
      "Handling Airport VIP Lounge Privatisasi",
      "Ziarah Exclusive Custom Schedule",
    ],
  },
];

const MONTH_OPTIONS = [
  "Semua Bulan",
  "September 2026",
  "Oktober 2026",
  "November 2026",
  "Desember 2026",
  "Ramadhan 2027",
];

const STAR_OPTIONS = [
  { label: "Semua Hotel", value: 0 },
  { label: "⭐ 3 Bintang", value: 3 },
  { label: "⭐⭐ 4 Bintang", value: 4 },
  { label: "⭐⭐⭐ 5 Bintang", value: 5 },
];

const PRICE_RANGES = [
  { label: "Semua Harga", min: 0, max: Infinity },
  { label: "< Rp 30 Juta", min: 0, max: 30000000 },
  { label: "Rp 30 - 45 Juta", min: 30000000, max: 45000000 },
  { label: "> Rp 45 Juta", min: 45000000, max: Infinity },
];

const PRESET_TAGS = [
  { label: "Semua Paket", filterKey: "all" },
  { label: "🔥 Terfavorit", filterKey: "popular" },
  { label: "🏨 Hotel Bintang 5", filterKey: "star5" },
  { label: "✈️ Direct Saudia", filterKey: "saudia" },
  { label: "🌙 Special Ramadhan", filterKey: "ramadhan" },
  { label: "🌍 Umrah Plus Turkey", filterKey: "turkey" },
];

const FACILITIES = [
  { icon: Plane, title: "Tiket Pesawat PP", desc: "Maskapai Internasional Ternama" },
  { icon: Building, title: "Hotel Pilihan", desc: "Sangat Dekat Masjidil Haram" },
  { icon: Utensils, title: "Konsumsi Nusantara", desc: "3 Kali Sehari Menu Selera Indonesia" },
  { icon: ShieldCheck, title: "Asuransi & Handling", desc: "Perlengkapan & Pendampingan Full" },
];

function StarRating({ count }) {
  return (
    <div className="flex items-center gap-0.5 text-gold">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-gold" />
      ))}
    </div>
  );
}

function PackageCard({ pkg }) {
  const waText = encodeURIComponent(
    `Assalamu'alaikum Admin KSA Tour, saya tertarik untuk bertanya/mendaftar paket ${pkg.tier} (${pkg.days}) dengan harga ${pkg.price}. Mohon info detailnya.`
  );

  return (
    <div
      className={`card-hover bg-white rounded-2xl overflow-hidden relative flex flex-col justify-between ${
        pkg.popular ? "shadow-xl border-2 border-gold" : "shadow-md border border-gray-200"
      }`}
    >
      {pkg.popular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-gold text-slate-950 text-[10px] font-extrabold px-4 py-1 rounded-b-lg uppercase tracking-widest z-10 shadow-xs">
          {pkg.badge}
        </div>
      )}

      <div>
        <div
          className={`p-6 text-center relative ${
            pkg.popular
              ? "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white"
              : "bg-slate-50 border-b border-gray-200 text-slate-900"
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className={`text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
              pkg.popular ? "bg-gold/20 text-gold border border-gold/30" : "bg-slate-200/80 text-slate-800"
            }`}>
              {pkg.days}
            </span>
            <div className={`px-2.5 py-1 rounded-full border ${
              pkg.popular ? "bg-white/10 border-white/10" : "bg-white border-gray-200 shadow-2xs"
            }`}>
              <StarRating count={pkg.hotelStar} />
            </div>
          </div>

          <h3 className={`font-heading text-2xl font-extrabold mt-2 ${pkg.popular ? "text-white" : "text-slate-900"}`}>{pkg.tier}</h3>
          <p className={`text-xs mt-1 font-medium ${pkg.popular ? "text-gold-light/90" : "text-slate-600"}`}>{pkg.tagline}</p>

          <div className={`mt-4 pt-3 flex items-center justify-center gap-1.5 text-xs ${
            pkg.popular ? "border-t border-white/10 text-white/80" : "border-t border-gray-200 text-slate-600"
          }`}>
            <Calendar size={13} className="text-gold" />
            <span>{pkg.month}</span>
          </div>
        </div>

        <div className="p-6">
          <div className="text-center mb-5 pb-4 border-b border-gray-100">
            <span className="font-heading text-3xl font-extrabold text-dark-green tracking-tight">
              {pkg.price}
            </span>
            <span className="text-slate-500 text-xs ml-1 font-medium">/ jemaah</span>
            <p className="text-[11px] text-slate-600 mt-1 flex items-center justify-center gap-1">
              <Building size={12} className="text-gold" />
              {pkg.hotelName}
            </p>
          </div>

          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
            {pkg.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <CheckCircle size={16} className="text-gold flex-shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="p-6 pt-0 mt-auto">
        <a
          href={`https://wa.me/6281234567890?text=${waText}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center justify-center gap-2 text-center py-3 rounded-xl font-bold text-sm transition-all shadow-xs ${
            pkg.popular
              ? "text-slate-950 hover:scale-[1.02] bg-gradient-to-r from-gold via-amber-300 to-gold shadow-gold/20 hover:brightness-105"
              : "border-2 border-gold text-slate-900 hover:bg-gold hover:text-slate-950 hover:scale-[1.01]"
          }`}
        >
          <span>Daftar Paket via WhatsApp</span>
          <span className="text-xs">→</span>
        </a>
      </div>
    </div>
  );
}

export default function Packages({ dbPackages = [] }) {
  const allPackages = dbPackages.length > 0 ? dbPackages : PACKAGES;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("Semua Bulan");
  const [selectedStar, setSelectedStar] = useState(0);
  const [selectedPriceRangeIndex, setSelectedPriceRangeIndex] = useState(0);
  const [activeTag, setActiveTag] = useState("all");
  const [sortBy, setSortBy] = useState("default"); // 'default', 'price-low', 'price-high', 'duration'

  // Apply quick tags
  const handleTagClick = (tagKey) => {
    setActiveTag(tagKey);
    if (tagKey === "all") {
      setSelectedStar(0);
      setSelectedMonth("Semua Bulan");
      setSelectedPriceRangeIndex(0);
      setSearchQuery("");
    } else if (tagKey === "popular") {
      setSearchQuery("");
    } else if (tagKey === "star5") {
      setSelectedStar(5);
    } else if (tagKey === "saudia") {
      setSearchQuery("Saudia");
    } else if (tagKey === "ramadhan") {
      setSelectedMonth("Ramadhan 2027");
    } else if (tagKey === "turkey") {
      setSearchQuery("Turkey");
    }
  };

  // Reset filters
  const resetFilters = () => {
    setSearchQuery("");
    setSelectedMonth("Semua Bulan");
    setSelectedStar(0);
    setSelectedPriceRangeIndex(0);
    setActiveTag("all");
    setSortBy("default");
  };

  // Filter & Sort Logic
  const filteredPackages = useMemo(() => {
    return allPackages.filter((pkg) => {
      // 1. Search Query
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const matchesQuery =
          pkg.tier.toLowerCase().includes(query) ||
          (pkg.tagline && pkg.tagline.toLowerCase().includes(query)) ||
          pkg.hotelName.toLowerCase().includes(query) ||
          pkg.airline.toLowerCase().includes(query) ||
          (pkg.features && pkg.features.some((f) => f.toLowerCase().includes(query)));

        if (!matchesQuery) return false;
      }

      // 2. Month Filter
      if (selectedMonth !== "Semua Bulan") {
        const avail = pkg.monthsAvailable || [pkg.month];
        if (!avail.includes(selectedMonth) && pkg.month !== selectedMonth) return false;
      }

      // 3. Hotel Star Filter
      if (selectedStar !== 0) {
        if (pkg.hotelStar !== selectedStar) return false;
      }

      // 4. Price Range Filter
      const priceRange = PRICE_RANGES[selectedPriceRangeIndex];
      if (pkg.priceNum < priceRange.min || pkg.priceNum > priceRange.max) {
        return false;
      }

      // 5. Preset Tag Filter
      if (activeTag === "popular" && !pkg.popular) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-low") return a.priceNum - b.priceNum;
      if (sortBy === "price-high") return b.priceNum - a.priceNum;
      if (sortBy === "duration") {
        const durA = parseInt(a.days);
        const durB = parseInt(b.days);
        return durB - durA;
      }
      return 0;
    });
  }, [searchQuery, selectedMonth, selectedStar, selectedPriceRangeIndex, activeTag, sortBy]);

  return (
    <section id="paket" className="py-20 pattern-islamic">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-bold tracking-widest uppercase mb-3">
            <Sparkles size={13} />
            Pilihan Paket Terlengkap
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900">
            Temukan Paket Umrah Sesuai Keinginan
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4 rounded-full" />
          <p className="text-slate-600 mt-3 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Gunakan bar filter & pencarian di bawah ini untuk menyaring jadwal keberangkatan, kelas hotel, serta budget yang Anda rencanakan.
          </p>
        </div>

        {/* --- BAR PENCARIAN & FILTER INTERAKTIF --- */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200/80 p-5 sm:p-6 mb-10 backdrop-blur-lg">
          {/* Top Search Input Row */}
          <div className="flex flex-col md:flex-row gap-3 mb-5">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Cari nama paket, hotel, maskapai (misal: Saudia, Bintang 5, Turkey)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-gold transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-900 bg-slate-100 px-2 py-1 rounded-md"
                >
                  Hapus
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="relative min-w-[200px]">
              <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3.5 py-3 bg-slate-50 text-xs font-semibold text-slate-800">
                <ArrowUpDown size={15} className="text-gold flex-shrink-0" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-transparent border-none focus:outline-none text-slate-800 cursor-pointer font-medium"
                >
                  <option value="default">Urutkan: Standard</option>
                  <option value="price-low">Harga: Termurah ➔ Termahal</option>
                  <option value="price-high">Harga: Termahal ➔ Termurah</option>
                  <option value="duration">Durasi: Terpanjang (Hari)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Detailed Filters Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100">
            {/* Filter 1: Bulan Keberangkatan */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Calendar size={14} className="text-gold" />
                Bulan Keberangkatan
              </label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full py-2.5 px-3 rounded-xl border border-gray-200 text-xs text-slate-800 font-medium bg-white focus:outline-none focus:border-gold shadow-xs"
              >
                {MONTH_OPTIONS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter 2: Kelas Hotel */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Building size={14} className="text-gold" />
                Kelas Hotel
              </label>
              <select
                value={selectedStar}
                onChange={(e) => setSelectedStar(Number(e.target.value))}
                className="w-full py-2.5 px-3 rounded-xl border border-gray-200 text-xs text-slate-800 font-medium bg-white focus:outline-none focus:border-gold shadow-xs"
              >
                {STAR_OPTIONS.map((star) => (
                  <option key={star.value} value={star.value}>
                    {star.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter 3: Estimasi Biaya */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <SlidersHorizontal size={14} className="text-gold" />
                Rentang Biaya
              </label>
              <select
                value={selectedPriceRangeIndex}
                onChange={(e) => setSelectedPriceRangeIndex(Number(e.target.value))}
                className="w-full py-2.5 px-3 rounded-xl border border-gray-200 text-xs text-slate-800 font-medium bg-white focus:outline-none focus:border-gold shadow-xs"
              >
                {PRICE_RANGES.map((range, index) => (
                  <option key={range.label} value={index}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Preset Filter Tags */}
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold text-slate-600 mr-1 flex items-center gap-1">
                <Tag size={12} className="text-gold" /> Quick Tag:
              </span>
              {PRESET_TAGS.map((tag) => {
                const isActive = activeTag === tag.filterKey;
                return (
                  <button
                    key={tag.filterKey}
                    onClick={() => handleTagClick(tag.filterKey)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-slate-900 text-gold shadow-xs ring-1 ring-gold/40"
                        : "bg-slate-100 text-slate-700 hover:bg-gold/15 hover:text-slate-900 border border-slate-200/80"
                    }`}
                  >
                    {tag.label}
                  </button>
                );
              })}
            </div>

            {/* Status & Reset Button */}
            <div className="flex items-center gap-3 ml-auto text-xs">
              <span className="text-slate-600 font-medium">
                Menampilkan <strong className="text-slate-900">{filteredPackages.length}</strong> dari {PACKAGES.length} paket
              </span>
              {(searchQuery ||
                selectedMonth !== "Semua Bulan" ||
                selectedStar !== 0 ||
                selectedPriceRangeIndex !== 0 ||
                activeTag !== "all" ||
                sortBy !== "default") && (
                <button
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 transition-all border border-red-200"
                >
                  <RotateCcw size={13} />
                  Reset Filter
                </button>
              )}
            </div>
          </div>
        </div>

        {/* --- GRID PACKAGES --- */}
        {filteredPackages.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        ) : (
          /* Empty Filter State */
          <div className="bg-white rounded-2xl p-10 text-center shadow-md border border-gray-200 max-w-lg mx-auto my-8">
            <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 text-gold">
              <Search size={32} />
            </div>
            <h3 className="font-heading text-xl font-bold text-slate-900">
              Tidak Ada Paket Sesuai Filter
            </h3>
            <p className="text-slate-600 text-sm mt-2">
              Cobalah untuk meriset atau melonggarkan kriteria filter (bulan, rating hotel, atau rentang biaya) Anda.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-all"
              >
                Reset Semua Filter
              </button>
              <a
                href="https://wa.me/6281234567890?text=Halo%20Admin%20KSA%20Tour,%20saya%20ingin%20konsultasi%20paket%20custom%20umrah"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl border border-gold text-slate-900 hover:bg-gold hover:text-slate-950 text-xs font-semibold transition-all"
              >
                Konsultasi Custom via WA
              </a>
            </div>
          </div>
        )}

        {/* Facilities Footer Section */}
        <div className="mt-16">
          <h3 className="font-heading text-2xl font-bold text-center text-slate-900 mb-8">
            Fasilitas Standar Semua Paket KSA Tour
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {FACILITIES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-5 text-center shadow-xs border border-gray-200 hover:border-gold/40 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-3">
                  <Icon size={22} className="text-gold" />
                </div>
                <p className="text-sm font-bold text-slate-900">{title}</p>
                <p className="text-xs text-slate-600 mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

