import { useState } from "react";
import { Head, useForm, router } from "@inertiajs/react";
import {
  Package,
  Images,
  Plus,
  Trash2,
  Edit,
  LogOut,
  ExternalLink,
  Calendar,
  CheckCircle,
  Star,
  Tag,
  Building,
  Plane,
  X,
  UploadCloud,
  FileText
} from "lucide-react";

export default function Dashboard({ packages = [], galleries = [] }) {
  const [activeTab, setActiveTab] = useState("packages"); // 'packages' | 'galleries'
  const [pkgModalOpen, setPkgModalOpen] = useState(false);
  const [editingPkg, setEditingPkg] = useState(null);

  const [galModalOpen, setGalModalOpen] = useState(false);
  const [editingGal, setEditingGal] = useState(null);

  // Form Package
  const pkgForm = useForm({
    tier: "",
    days: "9 Hari",
    tagline: "",
    price_num: 25000000,
    price: "Rp 25 Juta",
    hotel_star: 4,
    hotel_name: "",
    airline: "Saudia Airlines (Direct)",
    month: "September 2026",
    badge: "",
    popular: false,
    features_str: "",
  });

  // Form Gallery
  const galForm = useForm({
    title: "",
    departure_date: "",
    description: "",
    images: [],
  });

  // Open Add/Edit Package Modal
  const openPkgModal = (pkg = null) => {
    if (pkg) {
      setEditingPkg(pkg);
      pkgForm.setData({
        tier: pkg.tier || "",
        days: pkg.days || "9 Hari",
        tagline: pkg.tagline || "",
        price_num: pkg.price_num || 25000000,
        price: pkg.price || "",
        hotel_star: pkg.hotel_star || 4,
        hotel_name: pkg.hotel_name || "",
        airline: pkg.airline || "Saudia Airlines",
        month: pkg.month || "September 2026",
        badge: pkg.badge || "",
        popular: !!pkg.popular,
        features_str: Array.isArray(pkg.features) ? pkg.features.join("\n") : "",
      });
    } else {
      setEditingPkg(null);
      pkgForm.reset();
    }
    setPkgModalOpen(true);
  };

  // Submit Package Form
  const handlePkgSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...pkgForm.data,
      features: pkgForm.data.features_str
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean),
    };

    if (editingPkg) {
      router.put(`/admin/packages/${editingPkg.id}`, payload, {
        onSuccess: () => {
          setPkgModalOpen(false);
          pkgForm.reset();
        },
      });
    } else {
      router.post("/admin/packages", payload, {
        onSuccess: () => {
          setPkgModalOpen(false);
          pkgForm.reset();
        },
      });
    }
  };

  // Delete Package
  const deletePkg = (id) => {
    if (confirm("Apakah Anda yakin ingin menghapus paket harga ini?")) {
      router.delete(`/admin/packages/${id}`);
    }
  };

  // Open Add/Edit Gallery Modal
  const openGalModal = (gal = null) => {
    if (gal) {
      setEditingGal(gal);
      galForm.setData({
        title: gal.title || "",
        departure_date: gal.departure_date || "",
        description: gal.description || "",
        images: [],
      });
    } else {
      setEditingGal(null);
      galForm.reset();
      galForm.setData({
        title: "",
        departure_date: "",
        description: "",
        images: [],
      });
    }
    setGalModalOpen(true);
  };

  // Submit Gallery Form
  const handleGalSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", galForm.data.title || "");
    formData.append("departure_date", galForm.data.departure_date || "");
    formData.append("description", galForm.data.description || "");

    if (galForm.data.images && galForm.data.images.length > 0) {
      for (let i = 0; i < galForm.data.images.length; i++) {
        formData.append("images[]", galForm.data.images[i]);
      }
    }

    if (editingGal) {
      router.post(`/admin/galleries/${editingGal.id}`, formData, {
        forceFormData: true,
        onSuccess: () => {
          setGalModalOpen(false);
          galForm.reset();
        },
      });
    } else {
      router.post("/admin/galleries", formData, {
        forceFormData: true,
        onSuccess: () => {
          setGalModalOpen(false);
          galForm.reset();
        },
      });
    }
  };

  // Delete Gallery
  const deleteGal = (id) => {
    if (confirm("Apakah Anda yakin ingin menghapus foto galeri ini?")) {
      router.delete(`/admin/galleries/${id}`);
    }
  };

  // Logout
  const handleLogout = () => {
    router.post("/admin/logout");
  };

  return (
    <>
      <Head title="Dashboard Admin - KSA Tour Travel" />
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans select-none">
        {/* Top Header Navbar */}
        <header className="bg-slate-900/90 border-b border-slate-800 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/images/album/logo_mini.jpg"
              alt="Logo Mini"
              className="h-9 w-auto object-contain mix-blend-screen"
            />
            <div>
              <span className="font-heading font-extrabold text-white text-base tracking-wide block">
                ADMIN <span className="text-gold">KSA TOUR</span>
              </span>
              <span className="text-[11px] text-slate-400 font-medium hidden sm:block">
                Dashboard Kelola Paket & Keberangkatan Jamaah
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-1.5 rounded-lg border border-gold/40 text-gold text-xs font-semibold hover:bg-gold/10 transition-colors flex items-center gap-1.5"
            >
              <ExternalLink size={14} /> Lihat Website Utama
            </a>
            <button
              onClick={handleLogout}
              className="px-3.5 py-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold hover:bg-red-500/20 transition-colors flex items-center gap-1.5"
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </header>

        {/* Dashboard Main Body */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8">
          {/* Quick Stats Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Total Paket Harga Aktif
                </p>
                <p className="text-3xl font-extrabold text-white mt-1">
                  {packages.length} <span className="text-sm font-semibold text-gold">Paket</span>
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gold/10 text-gold flex items-center justify-center">
                <Package size={26} />
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Total Dokumentasi Keberangkatan
                </p>
                <p className="text-3xl font-extrabold text-white mt-1">
                  {galleries.length} <span className="text-sm font-semibold text-gold font-normal">Foto Keberangkatan</span>
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <Images size={26} />
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-800 mb-6 gap-2">
            <button
              onClick={() => setActiveTab("packages")}
              className={`px-5 py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
                activeTab === "packages"
                  ? "border-gold text-gold bg-gold/5 rounded-t-lg"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <Package size={18} /> Kelola Paket Harga Umrah
            </button>
            <button
              onClick={() => setActiveTab("galleries")}
              className={`px-5 py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
                activeTab === "galleries"
                  ? "border-gold text-gold bg-gold/5 rounded-t-lg"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <Images size={18} /> Kelola Galeri & Keterangan Keberangkatan
            </button>
          </div>

          {/* TAB 1: MANAJEMEN PAKET HARGA */}
          {activeTab === "packages" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-extrabold text-white">Daftar Paket Umrah & Haji</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Tambahkan atau edit paket harga yang akan tampil di halaman utama website.
                  </p>
                </div>
                <button
                  onClick={() => openPkgModal()}
                  className="px-4 py-2.5 bg-gradient-to-r from-gold via-amber-400 to-gold text-slate-950 font-bold text-xs rounded-xl hover:brightness-110 transition-all flex items-center gap-2 shadow-lg shadow-gold/20"
                >
                  <Plus size={16} /> Tambah Paket Baru
                </button>
              </div>

              {packages.length === 0 ? (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
                  <Package size={40} className="text-slate-600 mx-auto mb-3" />
                  <p className="font-bold text-slate-300 text-sm">Belum ada paket harga</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Klik tombol "Tambah Paket Baru" di atas untuk menambahkan paket pertama.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {packages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-gold/40 transition-colors shadow-lg relative"
                    >
                      {pkg.badge && (
                        <span className="absolute top-4 right-4 bg-gold/20 text-gold border border-gold/40 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                          {pkg.badge}
                        </span>
                      )}
                      <div>
                        <div className="flex items-center gap-2 text-gold font-bold text-xs">
                          <span>{pkg.days}</span>
                          <span>•</span>
                          <span>{pkg.month}</span>
                        </div>
                        <h3 className="text-lg font-extrabold text-white mt-1">{pkg.tier}</h3>
                        <p className="text-xs text-slate-400 italic mt-0.5">{pkg.tagline}</p>

                        <div className="my-4 p-3 bg-slate-950/70 border border-slate-800/80 rounded-xl">
                          <p className="text-[11px] text-slate-400 font-bold uppercase">Harga Paket</p>
                          <p className="text-2xl font-extrabold text-amber-400 mt-0.5">
                            {pkg.price}
                          </p>
                        </div>

                        <div className="space-y-1.5 text-xs text-slate-300 mb-4">
                          <div className="flex items-center gap-2">
                            <Building size={14} className="text-gold shrink-0" />
                            <span className="truncate">{pkg.hotel_name} (Bintang {pkg.hotel_star} ★)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Plane size={14} className="text-gold shrink-0" />
                            <span className="truncate">{pkg.airline}</span>
                          </div>
                        </div>

                        {Array.isArray(pkg.features) && pkg.features.length > 0 && (
                          <div className="border-t border-slate-800/80 pt-3 mb-4">
                            <p className="text-[11px] font-bold text-slate-400 uppercase mb-2">Fasilitas Termasuk:</p>
                            <ul className="space-y-1 text-xs text-slate-300">
                              {pkg.features.slice(0, 4).map((f, idx) => (
                                <li key={idx} className="flex items-center gap-1.5">
                                  <CheckCircle size={12} className="text-gold shrink-0" />
                                  <span className="truncate">{f}</span>
                                </li>
                              ))}
                              {pkg.features.length > 4 && (
                                <li className="text-[11px] text-slate-400 font-medium">
                                  +{pkg.features.length - 4} fasilitas lainnya...
                                </li>
                              )}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 pt-3 border-t border-slate-800">
                        <button
                          onClick={() => openPkgModal(pkg)}
                          className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Edit size={14} /> Edit
                        </button>
                        <button
                          onClick={() => deletePkg(pkg.id)}
                          className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl transition-colors"
                          title="Hapus Paket"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MANAJEMEN GALERI FOTO KEBERANGKATAN */}
          {activeTab === "galleries" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-extrabold text-white">Galeri Foto & Keterangan Keberangkatan</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Upload foto dokumentasi beserta keterangan tanggal keberangkatan & nama rombongan jamaah.
                  </p>
                </div>
                <button
                  onClick={() => openGalModal()}
                  className="px-4 py-2.5 bg-gradient-to-r from-gold via-amber-400 to-gold text-slate-950 font-bold text-xs rounded-xl hover:brightness-110 transition-all flex items-center gap-2 shadow-lg shadow-gold/20"
                >
                  <Plus size={16} /> Upload Foto Keberangkatan
                </button>
              </div>

              {galleries.length === 0 ? (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
                  <Images size={40} className="text-slate-600 mx-auto mb-3" />
                  <p className="font-bold text-slate-300 text-sm">Belum ada foto galeri</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Klik "Upload Foto Keberangkatan" untuk menambahkan foto dokumentasi jamaah pertama Anda.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {galleries.map((gal) => (
                    <div
                      key={gal.id}
                      className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-gold/40 transition-colors shadow-lg flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative aspect-video bg-slate-950 overflow-hidden">
                          <img
                            src={gal.image_path}
                            alt={gal.title}
                            className="w-full h-full object-cover"
                          />
                          {gal.images && gal.images.length > 1 && (
                            <span className="absolute top-2 right-2 bg-slate-950/90 backdrop-blur-md border border-gold/40 text-gold text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                              📸 {gal.images.length} Foto
                            </span>
                          )}
                          {gal.departure_date && (
                            <span className="absolute bottom-2 left-2 bg-slate-950/80 backdrop-blur-md border border-gold/40 text-gold text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                              <Calendar size={12} /> {gal.departure_date}
                            </span>
                          )}
                        </div>

                        <div className="p-4">
                          <h3 className="font-bold text-white text-base leading-snug">{gal.title}</h3>
                          {gal.description && (
                            <p className="text-slate-400 text-xs mt-2 line-clamp-3 leading-relaxed">
                              {gal.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="p-4 pt-0 flex items-center gap-2">
                        <button
                          onClick={() => openGalModal(gal)}
                          className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Edit size={14} /> Edit Keterangan
                        </button>
                        <button
                          onClick={() => deleteGal(gal.id)}
                          className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl transition-colors"
                          title="Hapus Foto"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>

        {/* MODAL EDIT/TAMBAH PAKET HARGA */}
        {pkgModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-6 shadow-2xl relative my-8">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                <h3 className="font-extrabold text-white text-lg">
                  {editingPkg ? "Edit Paket Harga" : "Tambah Paket Harga Baru"}
                </h3>
                <button
                  onClick={() => setPkgModalOpen(false)}
                  className="text-slate-400 hover:text-white p-1"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handlePkgSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Nama Paket / Tier</label>
                    <input
                      type="text"
                      value={pkgForm.data.tier}
                      onChange={(e) => pkgForm.setData("tier", e.target.value)}
                      required
                      placeholder="Contoh: Gold Favorit"
                      className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Durasi Hari</label>
                    <input
                      type="text"
                      value={pkgForm.data.days}
                      onChange={(e) => pkgForm.setData("days", e.target.value)}
                      required
                      placeholder="Contoh: 12 Hari"
                      className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Harga Angka (IDR)</label>
                    <input
                      type="number"
                      value={pkgForm.data.price_num}
                      onChange={(e) => pkgForm.setData("price_num", e.target.value)}
                      required
                      placeholder="34900000"
                      className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Teks Tampilan Harga</label>
                    <input
                      type="text"
                      value={pkgForm.data.price}
                      onChange={(e) => pkgForm.setData("price", e.target.value)}
                      required
                      placeholder="Contoh: Rp 34.9 Juta"
                      className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Bintang Hotel</label>
                    <select
                      value={pkgForm.data.hotel_star}
                      onChange={(e) => pkgForm.setData("hotel_star", Number(e.target.value))}
                      className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-gold"
                    >
                      <option value={3}>3 Bintang (★★★)</option>
                      <option value={4}>4 Bintang (★★★★)</option>
                      <option value={5}>5 Bintang (★★★★★)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Bulan Keberangkatan</label>
                    <input
                      type="text"
                      value={pkgForm.data.month}
                      onChange={(e) => pkgForm.setData("month", e.target.value)}
                      required
                      placeholder="Contoh: Oktober 2026"
                      className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Nama Hotel & Lokasi</label>
                  <input
                    type="text"
                    value={pkgForm.data.hotel_name}
                    onChange={(e) => pkgForm.setData("hotel_name", e.target.value)}
                    required
                    placeholder="Contoh: Anjum Hotel Makkah / Setaraf"
                    className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Maskapai Penerbangan</label>
                  <input
                    type="text"
                    value={pkgForm.data.airline}
                    onChange={(e) => pkgForm.setData("airline", e.target.value)}
                    required
                    placeholder="Contoh: Saudia Airlines (Direct Flight)"
                    className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Badge (Opsional)</label>
                    <input
                      type="text"
                      value={pkgForm.data.badge}
                      onChange={(e) => pkgForm.setData("badge", e.target.value)}
                      placeholder="Contoh: Terfavorit / Hemat"
                      className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div className="flex items-center pt-6">
                    <label className="flex items-center gap-2 cursor-pointer text-slate-300 font-bold">
                      <input
                        type="checkbox"
                        checked={pkgForm.data.popular}
                        onChange={(e) => pkgForm.setData("popular", e.target.checked)}
                        className="rounded border-slate-700 text-gold focus:ring-gold bg-slate-950"
                      />
                      <span>Tandai Sebagai Paket Populer</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Daftar Fasilitas (Pisahkan dengan koma)
                  </label>
                  <textarea
                    rows={3}
                    value={pkgForm.data.features_str}
                    onChange={(e) => pkgForm.setData("features_str", e.target.value)}
                    placeholder="Tiket pesawat PP Direct, Hotel Bintang 4 Pelataran Masjid, Kereta Cepat Haramain Express, Makan Buffet 3x Sehari"
                    className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-gold leading-relaxed"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setPkgModalOpen(false)}
                    className="px-4 py-2 bg-slate-800 text-slate-300 font-bold rounded-xl hover:bg-slate-700"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={pkgForm.processing}
                    className="px-5 py-2 bg-gradient-to-r from-gold to-amber-400 text-slate-950 font-bold rounded-xl hover:brightness-110 disabled:opacity-50"
                  >
                    {pkgForm.processing ? "Menyimpan..." : "Simpan Paket"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL UPLOAD/EDIT FOTO GALERI & KETERANGAN KEBERANGKATAN */}
        {galModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative my-8">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                <h3 className="font-extrabold text-white text-lg">
                  {editingGal ? "Edit Keterangan Keberangkatan" : "Upload Foto Keberangkatan Baru"}
                </h3>
                <button
                  onClick={() => setGalModalOpen(false)}
                  className="text-slate-400 hover:text-white p-1"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleGalSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Judul Foto / Nama Rombongan
                  </label>
                  <input
                    type="text"
                    value={galForm.data.title}
                    onChange={(e) => galForm.setData("title", e.target.value)}
                    required
                    placeholder="Contoh: Pemberangkatan Kloter 1 VIP"
                    className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Tanggal Keberangkatan
                  </label>
                  <input
                    type="text"
                    value={galForm.data.departure_date}
                    onChange={(e) => galForm.setData("departure_date", e.target.value)}
                    placeholder="Contoh: 12 Oktober 2026"
                    className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Keterangan / Deskripsi Keberangkatan
                  </label>
                  <textarea
                    rows={3}
                    value={galForm.data.description}
                    onChange={(e) => galForm.setData("description", e.target.value)}
                    placeholder="Contoh: Pemberangkatan 45 jamaah Umrah VIP KSA Tour di Bandara Soekarno Hatta (Terminal 3)"
                    className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-gold leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    {editingGal
                      ? "Tambah / Ganti Foto Dokumentasi (Bisa pilih banyak foto sekaligus)"
                      : "Upload File Foto Dokumentasi (Bisa pilih banyak foto sekaligus)"}
                  </label>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => {
                      const newFiles = Array.from(e.target.files);
                      galForm.setData("images", [...(galForm.data.images || []), ...newFiles]);
                    }}
                    required={!editingGal && (!galForm.data.images || galForm.data.images.length === 0)}
                    className="w-full text-slate-300 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-gold file:text-slate-950 hover:file:brightness-110 cursor-pointer bg-slate-950 border border-slate-700 rounded-xl p-2"
                  />
                  {galForm.data.images && galForm.data.images.length > 0 && (
                    <div className="mt-3">
                      <p className="text-gold text-xs font-bold mb-2 flex items-center gap-1">
                        ✓ {galForm.data.images.length} foto dipilih (siap di-upload):
                      </p>
                      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-36 overflow-y-auto p-1.5 bg-slate-950 rounded-xl border border-slate-800">
                        {galForm.data.images.map((file, idx) => (
                          <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden border border-slate-700">
                            <img
                              src={URL.createObjectURL(file)}
                              alt={file.name}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const filtered = galForm.data.images.filter((_, i) => i !== idx);
                                galForm.setData("images", filtered);
                              }}
                              className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center text-[10px] opacity-90 hover:opacity-100 cursor-pointer"
                              title="Hapus foto ini"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setGalModalOpen(false)}
                    className="px-4 py-2 bg-slate-800 text-slate-300 font-bold rounded-xl hover:bg-slate-700"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={galForm.processing}
                    className="px-5 py-2 bg-gradient-to-r from-gold to-amber-400 text-slate-950 font-bold rounded-xl hover:brightness-110 disabled:opacity-50"
                  >
                    {galForm.processing ? "Uploading..." : "Simpan Foto & Keterangan"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
