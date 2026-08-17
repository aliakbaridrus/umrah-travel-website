import { useState, useRef } from "react";
import {
  Images,
  Expand,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutGrid,
  SlidersHorizontal,
  Sparkles,
  Camera
} from "lucide-react";
import Lightbox from "./Lightbox";

export default function Gallery({ photos = [] }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [viewMode, setViewMode] = useState("horizontal"); // 'horizontal' | 'grid'
  const sliderRef = useRef(null);

  const displayPhotos = photos.filter(
    (p) =>
      !p.src.toLowerCase().includes("logo_") &&
      !p.src.toLowerCase().includes("hero-")
  );

  // Horizontal Scroll Handler
  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = direction === "left" ? -380 : 380;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section id="galeri" className="py-20 bg-white relative overflow-hidden select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="text-gold text-xs font-bold tracking-widest uppercase flex items-center gap-1.5">
              <Sparkles size={14} /> Dokumentasi & Histori
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Histori Galeri Keberangkatan
            </h2>
            <div className="w-16 h-0.5 bg-gold mt-3" />
            <p className="text-slate-600 mt-3 max-w-xl text-sm leading-relaxed">
              Geser ke samping untuk melihat kumpulan foto perjalanan, manasik, dan keberangkatan jamaah KSA Tour Travel ke Tanah Suci.
            </p>
          </div>

          {/* Controls: View Mode & Scroll Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            {/* View Mode Toggle */}
            <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-gray-200">
              <button
                onClick={() => setViewMode("horizontal")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === "horizontal"
                    ? "bg-white text-slate-950 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
                title="Tampilan Slider Horizontal"
              >
                <SlidersHorizontal size={14} /> Geser Samping
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-white text-slate-950 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
                title="Tampilan Grid"
              >
                <LayoutGrid size={14} /> Grid
              </button>
            </div>

            {/* Horizontal Arrow Buttons */}
            {viewMode === "horizontal" && displayPhotos.length > 0 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => scroll("left")}
                  aria-label="Scroll ke kiri"
                  className="w-10 h-10 rounded-full border border-gray-200 bg-white hover:border-gold hover:bg-gold/10 text-slate-700 hover:text-gold flex items-center justify-center transition-all shadow-xs cursor-pointer"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => scroll("right")}
                  aria-label="Scroll ke kanan"
                  className="w-10 h-10 rounded-full border border-gray-200 bg-white hover:border-gold hover:bg-gold/10 text-slate-700 hover:text-gold flex items-center justify-center transition-all shadow-xs cursor-pointer"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Empty State */}
        {displayPhotos.length === 0 ? (
          <div className="max-w-lg mx-auto text-center bg-slate-50 rounded-2xl border border-gray-200/80 shadow-xs py-14 px-6">
            <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
              <Images size={26} className="text-gold" />
            </div>
            <p className="font-heading font-bold text-slate-900 text-lg mb-2">
              Galeri keberangkatan masih kosong
            </p>
            <p className="text-slate-500 text-sm leading-relaxed">
              Foto dokumentasi keberangkatan jamaah dapat ditambahkan melalui <strong>Dashboard Admin</strong> di menu <code>/admin</code>.
            </p>
          </div>
        ) : viewMode === "horizontal" ? (
          /* HORIZONTAL SCROLL REEL (SLIDER SAMPING) */
          <div className="relative">
            <div
              ref={sliderRef}
              className="flex gap-5 overflow-x-auto pb-6 pt-2 scroll-smooth no-scrollbar snap-x snap-mandatory"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {displayPhotos.map((photo, i) => {
                const totalImg = photo.totalImages || 1;
                const imgNum = (photo.imageIndex !== undefined ? photo.imageIndex : i) + 1;

                return (
                  <div
                    key={photo.id || i}
                    onClick={() => setActiveIndex(i)}
                    className="min-w-[280px] sm:min-w-[320px] md:min-w-[360px] max-w-[360px] snap-start bg-white border border-gray-200/80 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-gold/60 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                  >
                    <div>
                      {/* Image Stage with Photo Count & Date Badge */}
                      <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
                        <img
                          src={photo.src}
                          alt={photo.alt || photo.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Top Left: Departure Date Badge */}
                        {photo.departureDate && (
                          <span className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-md border border-gold/40 text-gold text-xs font-extrabold px-3 py-1 rounded-xl z-10 shadow-xs flex items-center gap-1.5">
                            <Calendar size={13} /> {photo.departureDate}
                          </span>
                        )}

                        {/* Top Right: Photo series indicator */}
                        {totalImg > 1 ? (
                          <span className="absolute top-3 right-3 bg-slate-950/85 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-2.5 py-1 rounded-xl z-10 shadow-xs flex items-center gap-1.5">
                            <Camera size={13} className="text-gold" /> Foto {imgNum}/{totalImg}
                          </span>
                        ) : (
                          <span className="absolute top-3 right-3 bg-slate-950/85 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-2.5 py-1 rounded-xl z-10 shadow-xs flex items-center gap-1.5">
                            <Layers size={13} className="text-gold" /> Galeri Foto
                          </span>
                        )}

                        {/* Hover Overlay Hint */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex items-end justify-between">
                          <span className="text-white text-xs font-bold flex items-center gap-1.5">
                            <Expand size={15} className="text-gold" /> Perbesar Foto
                          </span>
                          <span className="text-gold text-xs font-extrabold">Lihat Jelas →</span>
                        </div>
                      </div>

                      {/* Content Card Body */}
                      <div className="p-5">
                        <h3 className="font-heading font-extrabold text-slate-900 text-base leading-snug group-hover:text-gold transition-colors line-clamp-2">
                          {photo.title || photo.alt}
                        </h3>
                        {photo.description && (
                          <p className="text-slate-600 text-xs sm:text-sm mt-2 line-clamp-2 leading-relaxed">
                            {photo.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Card Footer Action */}
                    <div className="px-5 pb-5 pt-0">
                      <div className="w-full py-2.5 rounded-xl bg-slate-50 group-hover:bg-gold text-slate-700 group-hover:text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-2 border border-gray-100">
                        <Images size={15} /> Lihat Foto ({imgNum}/{totalImg})
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Scroll Hint indicator for mobile users */}
            <p className="text-center text-slate-400 text-xs mt-3 flex items-center justify-center gap-1.5 sm:hidden">
              <span>← Geser ke samping untuk melihat foto lainnya →</span>
            </p>
          </div>
        ) : (
          /* GRID VIEW MODE */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayPhotos.map((photo, i) => {
              const totalImg = photo.totalImages || 1;
              const imgNum = (photo.imageIndex !== undefined ? photo.imageIndex : i) + 1;

              return (
                <div
                  key={photo.id || i}
                  onClick={() => setActiveIndex(i)}
                  className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-gold/60 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
                      <img
                        src={photo.src}
                        alt={photo.alt || photo.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {photo.departureDate && (
                        <span className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-md border border-gold/40 text-gold text-xs font-extrabold px-3 py-1 rounded-xl z-10 shadow-xs flex items-center gap-1.5">
                          <Calendar size={13} /> {photo.departureDate}
                        </span>
                      )}
                      {totalImg > 1 ? (
                        <span className="absolute top-3 right-3 bg-slate-950/85 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-2.5 py-1 rounded-xl z-10 shadow-xs flex items-center gap-1.5">
                          <Camera size={13} className="text-gold" /> Foto {imgNum}/{totalImg}
                        </span>
                      ) : (
                        <span className="absolute top-3 right-3 bg-slate-950/85 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-2.5 py-1 rounded-xl z-10 shadow-xs flex items-center gap-1.5">
                          <Layers size={13} className="text-gold" /> Galeri Foto
                        </span>
                      )}
                    </div>

                    <div className="p-5">
                      <h3 className="font-heading font-extrabold text-slate-900 text-base leading-snug group-hover:text-gold transition-colors line-clamp-2">
                        {photo.title || photo.alt}
                      </h3>
                      {photo.description && (
                        <p className="text-slate-600 text-xs sm:text-sm mt-2 line-clamp-2 leading-relaxed">
                          {photo.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-0">
                    <div className="w-full py-2.5 rounded-xl bg-slate-50 group-hover:bg-gold text-slate-700 group-hover:text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-2 border border-gray-100">
                      <Images size={15} /> Lihat Foto ({imgNum}/{totalImg})
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Interactive Lightbox Viewer */}
      {activeIndex !== null && (
        <Lightbox
          photos={displayPhotos}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      )}
    </section>
  );
}
