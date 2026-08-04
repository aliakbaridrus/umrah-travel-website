import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const CONTACT_INFO = [
  {
    icon: MapPin,
    title: "Alamat Kantor",
    value:
      "Grand Galaxy City, Jl. Boulevard Raya RGA No.38, Jaka Setia, Kec. Bekasi Sel., Kota Bks, Jawa Barat 17147",
  },
  { icon: Phone, title: "Telepon", value: "+62 812-3456-7890" },
  { icon: Mail, title: "Email", value: "info@ksatourtravel.com" },
  { icon: Clock, title: "Jam Operasional", value: "Senin - Sabtu: 08.00 - 17.00 WIB" },
];

const PACKAGE_OPTIONS = ["Silver - 9 Hari", "Gold - 12 Hari", "Platinum - 14 Hari"];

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
      setError("Nama dan nomor WhatsApp wajib diisi.");
      return;
    }
    setError("");
    setStatus("sending");

    setTimeout(() => {
      setForm(EMPTY_FORM);
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 5000);
    }, 1200);
  }

  return (
    <section id="kontak" className="py-20 pattern-islamic">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-gold text-xs font-bold tracking-widest uppercase">
            Hubungi Kami
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Kontak & Informasi
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-5">
            {CONTACT_INFO.map(({ icon: Icon, title, value }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-5 shadow-xs border border-gray-200 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-gold" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{title}</p>
                  <p className="text-slate-600 text-xs mt-1 leading-relaxed">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl p-6 shadow-xs border border-gray-200">
            <h3 className="font-heading font-extrabold text-slate-900 text-lg mb-4">Kirim Pesan</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="cf-name" className="text-xs font-semibold text-slate-700 block mb-1">
                  Nama Lengkap
                </label>
                <input
                  id="cf-name"
                  type="text"
                  value={form.name}
                  onChange={handleChange("name")}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-gold transition-colors text-slate-800"
                  placeholder="Masukkan nama Anda"
                />
              </div>
              <div>
                <label htmlFor="cf-phone" className="text-xs font-semibold text-slate-700 block mb-1">
                  No. WhatsApp
                </label>
                <input
                  id="cf-phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange("phone")}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-gold transition-colors text-slate-800"
                  placeholder="08xxxxxxxxxx"
                />
              </div>
              <div>
                <label htmlFor="cf-pkg" className="text-xs font-semibold text-slate-700 block mb-1">
                  Paket yang Diminati
                </label>
                <select
                  id="cf-pkg"
                  value={form.pkg}
                  onChange={handleChange("pkg")}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-gold transition-colors bg-white text-slate-800"
                >
                  <option value="">Pilih paket</option>
                  {PACKAGE_OPTIONS.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="cf-msg" className="text-xs font-semibold text-slate-700 block mb-1">
                  Pesan
                </label>
                <textarea
                  id="cf-msg"
                  rows={3}
                  value={form.message}
                  onChange={handleChange("message")}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-gold transition-colors resize-none text-slate-800"
                  placeholder="Tulis pesan Anda..."
                />
              </div>

              {error && <p className="text-red-500 text-xs font-medium">{error}</p>}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-2.5 rounded-lg font-bold text-sm text-slate-950 transition-all hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100 bg-gradient-to-r from-gold via-gold-light to-gold shadow-xs"
              >
                {status === "sending" ? "Mengirim..." : "Kirim Pesan"}
              </button>

              {status === "sent" && (
                <div className="text-center py-3 rounded-lg bg-dark-green/10 text-dark-green text-sm font-semibold">
                  ✅ Pesan berhasil dikirim! Kami akan segera menghubungi Anda.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
