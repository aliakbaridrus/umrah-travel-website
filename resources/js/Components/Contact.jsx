import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";

const CONTACT_INFO = [
  {
    icon: MapPin,
    title: "Alamat Kantor",
    value:
      "Grand Galaxy City, Jl. Boulevard Raya RGA No.38, Jaka Setia, Kec. Bekasi Sel., Kota Bks, Jawa Barat 17147",
  },
  { icon: Phone, title: "Telepon / Hotline", value: "+62 812-3456-7890" },
  { icon: Mail, title: "Email Resmi", value: "info@ksatourtravel.com" },
  { icon: Clock, title: "Jam Pelayanan", value: "Senin - Sabtu: 08.00 - 17.00 WIB (Online 24/7)" },
];

const PACKAGE_OPTIONS = [
  "Paket Silver - 9 Hari",
  "Paket Gold - 12 Hari",
  "Paket Platinum VIP - 14 Hari",
  "Paket Umrah Plus Turki",
  "Paket Umrah Ramadhan 2027",
  "Konsultasi Umum",
];

const EMPTY_FORM = { name: "", phone: "", pkg: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [error, setError] = useState("");

  function handleChange(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim()) {
      setError("Nama lengkap dan nomor WhatsApp wajib diisi.");
      return;
    }
    setError("");
    setStatus("sending");

    const textPayload = `*Formulir Konsultasi Umrah KSA Tour*\n\n` +
      `*Nama:* ${form.name.trim()}\n` +
      `*No. WhatsApp:* ${form.phone.trim()}\n` +
      `*Paket yang Diminati:* ${form.pkg || "Konsultasi Umum"}\n` +
      (form.message.trim() ? `*Catatan/Pesan:* ${form.message.trim()}\n\n` : "\n") +
      `Mohon info ketersediaan seat dan jadwal keberangkatan terdekat. Terima kasih.`;

    const waUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(textPayload)}`;

    setTimeout(() => {
      window.open(waUrl, "_blank");
      setForm(EMPTY_FORM);
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 6000);
    }, 600);
  }

  return (
    <section id="kontak" className="py-20 bg-slate-50 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-gold text-xs font-bold tracking-widest uppercase">
            Hubungi Kami
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Konsultasi & Informasi Pendaftaran
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
          <p className="text-slate-600 text-sm mt-3 max-w-xl mx-auto">
            Tim konsultan KSA Tour Travel siap membantu segala pertanyaan terkait keberangkatan umrah Anda dan keluarga.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            {CONTACT_INFO.map(({ icon: Icon, title, value }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-5 shadow-2xs border border-gray-200/80 flex items-start gap-4 hover:border-gold/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <Icon size={22} className="text-gold" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{title}</p>
                  <p className="text-slate-600 text-xs mt-1 leading-relaxed">{value}</p>
                </div>
              </div>
            ))}

            {/* Direct WhatsApp Callout Card */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl p-5 shadow-sm flex items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-sm">Respon Cepat via WhatsApp</h4>
                <p className="text-emerald-100 text-xs mt-0.5">Chat langsung untuk tanya jadwal seat tercepat.</p>
              </div>
              <a
                href="https://wa.me/6281234567890?text=Assalamu'alaikum%20Admin%20KSA%20Tour,%20saya%20ingin%20konsultasi%20paket%20umrah"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-white text-emerald-800 font-bold text-xs rounded-xl hover:bg-emerald-50 transition-colors shrink-0 flex items-center gap-1.5"
              >
                <MessageSquare size={14} /> Chat WA
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-xs border border-gray-200/80">
            <h3 className="font-heading font-extrabold text-slate-900 text-lg mb-1">
              Kirim Formulir Pendaftaran
            </h3>
            <p className="text-slate-500 text-xs mb-5">
              Isi data di bawah ini, kami akan langsung terhubung ke WhatsApp resmi KSA Tour.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="cf-name" className="text-xs font-bold text-slate-700 block mb-1">
                  Nama Lengkap *
                </label>
                <input
                  id="cf-name"
                  type="text"
                  value={form.name}
                  onChange={handleChange("name")}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold transition-colors text-slate-800 bg-slate-50 focus:bg-white"
                  placeholder="Contoh: H. Ahmad Fauzi"
                />
              </div>
              <div>
                <label htmlFor="cf-phone" className="text-xs font-bold text-slate-700 block mb-1">
                  No. WhatsApp Aktif *
                </label>
                <input
                  id="cf-phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange("phone")}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold transition-colors text-slate-800 bg-slate-50 focus:bg-white"
                  placeholder="Contoh: 081234567890"
                />
              </div>
              <div>
                <label htmlFor="cf-pkg" className="text-xs font-bold text-slate-700 block mb-1">
                  Pilihan Paket Umrah
                </label>
                <select
                  id="cf-pkg"
                  value={form.pkg}
                  onChange={handleChange("pkg")}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold transition-colors bg-slate-50 focus:bg-white text-slate-800"
                >
                  <option value="">Pilih Paket Umrah yang Diminati</option>
                  {PACKAGE_OPTIONS.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="cf-msg" className="text-xs font-bold text-slate-700 block mb-1">
                  Catatan Tambahan (Opsional)
                </label>
                <textarea
                  id="cf-msg"
                  rows={3}
                  value={form.message}
                  onChange={handleChange("message")}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold transition-colors resize-none text-slate-800 bg-slate-50 focus:bg-white"
                  placeholder="Tulis jika ada pertanyaan kamar (Quad/Triple/Double) atau lansia..."
                />
              </div>

              {error && <p className="text-red-500 text-xs font-bold">{error}</p>}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-3 rounded-xl font-bold text-sm text-slate-950 transition-all hover:scale-[1.01] hover:brightness-110 disabled:opacity-60 bg-gradient-to-r from-gold via-amber-300 to-gold shadow-sm shadow-gold/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send size={16} />
                {status === "sending" ? "Menghubungkan ke WhatsApp..." : "Kirim & Konsultasi Sekarang"}
              </button>

              {status === "sent" && (
                <div className="text-center py-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                  ✅ Berhasil! Mengalihkan ke WhatsApp konsultan KSA Tour...
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
