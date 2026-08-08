import { useState } from "react";
import { ChevronDown, HelpCircle, Phone } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "Apa saja syarat & dokumen yang diperlukan untuk mendaftar umrah di KSA Tour?",
    a: "Dokumen yang diperlukan cukup mudah: Paspor yang masih berlaku minimal 7 bulan, KTP & Kartu Keluarga (KK), Pas foto background putih 4x6, serta Buku Nikah (bagi suami-istri) atau Akta Kelahiran (bagi anak-anak). Seluruh pengurusan visa umrah dan administrasi akan dibantu penuh oleh tim kami.",
  },
  {
    q: "Apakah ada bimbingan manasik sebelum hari keberangkatan?",
    a: "Ya, tentu. KSA Tour Travel mengadakan bimbingan manasik umrah secara komprehensif (teori dan praktik peragaan thawaf & sa'i) baik sebelum keberangkatan di hotel Indonesia maupun bimbingan intensif setibanya di Makkah & Madinah oleh Muthawwif senior berpengalaman.",
  },
  {
    q: "Berapa jarak hotel jamaah ke Masjidil Haram dan Masjid Nabawi?",
    a: "Untuk Paket VIP Platinum & Gold, hotel terletak di Ring 1 pelataran utama Masjidil Haram (jarak 50m - 150m, misal Fairmont Clock Tower, Anjum, Pullman). Untuk Paket Silver, hotel berjarak ±350m - 500m yang sangat nyaman dan mudah dijangkau dengan jalan kaki santai.",
  },
  {
    q: "Bagaimana sistem pembayaran, DP, dan pelunasan paket umrah?",
    a: "Pendaftaran dapat dikunci dengan Down Payment (DP) terjangkau mulai Rp 5.000.000 per jamaah. Pelunasan dapat dilakukan secara bertahap hingga H-30 sebelum jadwal keberangkatan. Kami juga menerima pembayaran via transfer bank resmi perusahaan.",
  },
  {
    q: "Apakah jamaah lansia atau pengguna kursi roda mendapatkan pendampingan khusus?",
    a: "Sangat bisa. Kami menyediakan layanan pendampingan khusus bagi jamaah lansia, termasuk bantuan kursi roda saat thawaf & sa'i dengan muthawwif/pembimbing khusus agar ibadah tetap khusyuk, aman, dan nyaman.",
  },
  {
    q: "Bagaimana jika terjadi kendala jadwal penerbangan atau visa?",
    a: "KSA Tour Travel memiliki izin resmi Kementerian Agama RI dan jaminan asuransi perjalanan internasional. Segala perubahan jadwal maskapai atau visa akan ditangani langsung oleh tim ticketing dan operasional kami dengan alternatif terbaik tanpa merugikan jamaah.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (idx) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="text-gold text-xs font-bold tracking-widest uppercase">
            Tanya Jawab
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Pertanyaan yang Sering Diajukan
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
          <p className="text-slate-600 text-sm mt-4 max-w-xl mx-auto">
            Informasi penting seputar syarat, manasik, fasilitas, dan tata cara pendaftaran ibadah umrah bersama KSA Tour Travel.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all duration-300 border ${
                  isOpen
                    ? "bg-white border-gold/60 shadow-md shadow-gold/5"
                    : "bg-white border-gray-200/80 hover:border-gold/30 shadow-2xs"
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                        isOpen
                          ? "bg-gold text-slate-950"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <span className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                      {item.q}
                    </span>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-gold/10 text-gold" : "text-slate-400 bg-slate-50"
                    }`}
                  >
                    <ChevronDown size={18} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-0 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-gray-100 mt-1 pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Banner */}
        <div className="mt-10 bg-white border border-gold/30 rounded-2xl p-6 text-center shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="font-bold text-slate-900 text-sm">Masih memiliki pertanyaan lain?</h4>
            <p className="text-slate-500 text-xs mt-0.5">
              Konsultan ibadah kami siap membantu menjelaskan jadwal & rincian paket 24/7.
            </p>
          </div>
          <a
            href="https://wa.me/6281234567890?text=Assalamu'alaikum%20Admin%20KSA%20Tour,%20saya%20ingin%20bertanya%20seputar%20informasi%20umrah"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 bg-gradient-to-r from-gold to-amber-400 text-slate-950 font-bold text-xs rounded-xl hover:brightness-110 transition-all flex items-center gap-2 shadow-sm shadow-gold/20 shrink-0"
          >
            <Phone size={14} /> Hubungi Konsultan Umrah
          </a>
        </div>
      </div>
    </section>
  );
}
