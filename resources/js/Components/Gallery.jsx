import { useState, useRef } from "react";
import {
  Images,
  Expand,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
  Play,
  ArrowRight
} from "lucide-react";
import Lightbox from "./Lightbox";

export default function Gallery({ photos = [] }) {
  const [activeAlbumIndex, setActiveAlbumIndex] = useState(null);
  const sliderRef = useRef(null);

  const displayAlbums = photos.filter(
    (p) =>
      !p.src.toLowerCase().includes("logo_") &&
      !p.src.toLowerCase().includes("hero-")
  );

  // Horizontal Scroll Handler
  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = direction === "left" ? -400 : 400;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section id="galeri" className="py-20 bg-slate-50/70 relative overflow-hidden select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-gold text-xs font-extrabold tracking-widest uppercase flex items-center gap-1.5">
              <Sparkles size={14} /> Dokumentasi & Histori Perjalanan
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Album Galeri Keberangkatan
            </h2>
            <div className="w-16 h-0.5 bg-gold mt-3" />
            <p className="text-slate-600 mt-3 max-w-xl text-sm leading-relaxed">
              Klik pada album keberangkatan untuk membuka dan menggeser seluruh foto dokumentasi perjalanan jamaah KSA Tour Travel.
            </p>
          </div>

          {/* Navigation Controls */}
          {displayAlbums.length > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => scroll("left")}
                aria-label="Scroll ke kiri"
                className="w-11 h-11 rounded-2xl border border-gray-200 bg-white hover:border-gold hover:bg-gold/10 text-slate-700 hover:text-gold flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={() => scroll("right")}
                aria-label="Scroll ke kanan"
                className="w-11 h-11 rounded-2xl border border-gray-200 bg-white hover:border-gold hover:bg-gold/10 text-slate-700 hover:text-gold flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          )}
        </div>

        {/* Empty State */}
        {displayAlbums.length === 0 ? (
          <div className="max-w-lg mx-auto text-center bg-white rounded-3xl border border-gray-200/80 shadow-xs py-14 px-6">
            <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
              <Images size={26} className="text-gold" />
            </div>
            <p className="font-heading font-bold text-slate-900 text-lg mb-2">
              Belum ada album keberangkatan
            </p>
            <p className="text-slate-500 text-sm leading-relaxed">
              Dokumentasi foto perjalanan jamaah akan segera ditampilkan di halaman ini.
            </p>
          </div>
        ) : (
          /* HORIZONTAL ALBUM REEL (1 CARD PER ALBUM / EVENT) */
          <div className="relative">
            <div
              ref={sliderRef}
              className="flex gap-6 overflow-x-auto pb-6 pt-2 scroll-smooth no-scrollbar snap-x snap-mandatory"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {displayAlbums.map((album, i) => {
                const totalImg = album.totalImages || (album.images ? album.images.length : 1);
                const albumImages = album.images && album.images.length > 0 ? album.images : [album.src];

                return (
                  <div
                    key={album.id || i}
                    onClick={() => setActiveAlbumIndex(i)}
                    className="min-w-[320px] sm:min-w-[380px] md:min-w-[440px] max-w-[460px] snap-start bg-white border border-gray-200/80 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:border-gold/60 transition-all duration-500 flex flex-col justify-between group cursor-pointer transform hover:-translate-y-1.5"
                  >
                    <div>
                      {/* Interactive Image Stage (Larger Photo Area) */}
                      <div className="relative h-64 sm:h-72 md:h-80 bg-slate-950 overflow-hidden">
                        <img
                          src={albumImages[0]}
                          alt={album.title || album.alt}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />

                        {/* Stacked Shadow Effect Behind Cover (Gaya Tumpukan Album) */}
                        {totalImg > 1 && (
                          <div className="absolute inset-0 ring-1 ring-inset ring-black/10" />
                        )}

                        {/* Top Left: Departure Date Badge */}
                        {album.departureDate && (
                          <span className="absolute top-3.5 left-3.5 bg-slate-950/85 backdrop-blur-md border border-gold/50 text-gold text-xs font-extrabold px-3.5 py-1.5 rounded-xl z-10 shadow-lg flex items-center gap-1.5">
                            <Calendar size={13} /> {album.departureDate}
                          </span>
                        )}

                        {/* Top Right: Total Photos Count Badge */}
                        <span className="absolute top-3.5 right-3.5 bg-slate-950/85 backdrop-blur-md border border-white/20 text-white text-xs font-extrabold px-3.5 py-1.5 rounded-xl z-10 shadow-lg flex items-center gap-1.5">
                          <Layers size={14} className="text-gold animate-pulse" /> {totalImg} Foto
                        </span>

                        {/* Mini Thumbnail Stack Preview Indicator */}
                        {totalImg > 1 && (
                          <div className="absolute bottom-3.5 left-3.5 z-10 flex items-center -space-x-2">
                            {albumImages.slice(0, 3).map((img, idx) => (
                              <div
                                key={idx}
                                className="w-9 h-9 rounded-lg overflow-hidden border-2 border-white/90 shadow-md transform transition-transform group-hover:translate-x-1"
                              >
                                <img src={img} alt="thumb" className="w-full h-full object-cover" />
                              </div>
                            ))}
                            {totalImg > 3 && (
                              <div className="w-9 h-9 rounded-lg bg-slate-950/90 text-gold text-[11px] font-black flex items-center justify-center border-2 border-white/90 shadow-md">
                                +{totalImg - 3}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Hover Overlay with Cool Glassmorphism */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 flex items-end justify-between">
                          <div className="flex items-center gap-2 text-white font-bold text-xs">
                            <div className="w-8 h-8 rounded-full bg-gold/90 text-slate-950 flex items-center justify-center shadow-lg">
                              <Expand size={15} />
                            </div>
                            <span>Klik untuk Buka & Geser Foto</span>
                          </div>
                          <span className="text-gold font-extrabold text-xs flex items-center gap-1">
                            Buka Album <ArrowRight size={14} />
                          </span>
                        </div>
                      </div>

                      {/* Content Body with Dedicated Explanation Box */}
                      <div className="p-6">
                        <h3 className="font-heading font-extrabold text-slate-900 text-lg sm:text-xl leading-snug group-hover:text-gold transition-colors">
                          {album.title || album.alt}
                        </h3>
                        <div className="mt-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-gold block mb-1">
                            Keterangan Keberangkatan
                          </span>
                          <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 leading-relaxed font-medium">
                            {album.description ||
                              "Dokumentasi perjalanan ibadah dan kebersamaan jamaah KSA Tour Travel di Tanah Suci."}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Button */}
                    <div className="px-6 pb-6 pt-0">
                      <div className="w-full py-3 rounded-2xl bg-slate-100 group-hover:bg-gradient-to-r group-hover:from-gold group-hover:to-amber-400 text-slate-700 group-hover:text-slate-950 font-extrabold text-xs transition-all duration-300 flex items-center justify-center gap-2 border border-gray-200/80 group-hover:border-transparent shadow-xs">
                        <Images size={15} />
                        <span>Buka & Geser Foto Album ({totalImg} Foto)</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile Scroll Hint */}
            <p className="text-center text-slate-400 text-xs mt-3 flex items-center justify-center gap-1.5 sm:hidden">
              <span>← Geser ke samping untuk melihat album lainnya →</span>
            </p>
          </div>
        )}
      </div>

      {/* Lightbox / Full Album Viewer */}
      {activeAlbumIndex !== null && (
        <Lightbox
          photos={displayAlbums}
          index={activeAlbumIndex}
          onClose={() => setActiveAlbumIndex(null)}
          onNavigate={setActiveAlbumIndex}
        />
      )}
    </section>
  );
}
