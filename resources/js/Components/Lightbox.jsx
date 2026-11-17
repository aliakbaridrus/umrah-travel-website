import { useEffect, useCallback, useState, useRef } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Layers,
  Sparkles,
  Maximize2,
  Minimize2,
  Share2
} from "lucide-react";

export default function Lightbox({ photos, index, onClose, onNavigate }) {
  const currentAlbum = photos[index];
  const allImages = currentAlbum?.images && currentAlbum.images.length > 0
    ? currentAlbum.images
    : [currentAlbum?.src || ""];

  const [subIndex, setSubIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [slideDirection, setSlideDirection] = useState("next");
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Reset photo index when opening/switching album
  useEffect(() => {
    setSubIndex(0);
  }, [index]);

  const triggerSlide = (newIdx, dir) => {
    setSlideDirection(dir);
    setIsAnimating(true);
    setSubIndex(newIdx);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const goPrev = useCallback(() => {
    if (subIndex > 0) {
      triggerSlide(subIndex - 1, "prev");
    } else {
      const prevAlbumIdx = (index - 1 + photos.length) % photos.length;
      onNavigate(prevAlbumIdx);
      const prevAlbumImages = photos[prevAlbumIdx]?.images || [photos[prevAlbumIdx]?.src];
      setSubIndex(prevAlbumImages.length - 1);
    }
  }, [subIndex, index, photos, onNavigate]);

  const goNext = useCallback(() => {
    if (subIndex < allImages.length - 1) {
      triggerSlide(subIndex + 1, "next");
    } else {
      const nextAlbumIdx = (index + 1) % photos.length;
      onNavigate(nextAlbumIdx);
      setSubIndex(0);
    }
  }, [subIndex, allImages.length, index, photos, onNavigate]);

  // Keyboard navigation
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, goPrev, goNext]);

  // Touch Swipe Handlers for Mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goNext(); // Swipe left to next
      } else {
        goPrev(); // Swipe right to prev
      }
    }
  };

  if (!currentAlbum) return null;

  const currentImageSrc = allImages[subIndex] || currentAlbum.src;

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 select-none animate-fadeIn overflow-y-auto"
      onClick={onClose}
    >
      {/* Main Album Modal Container */}
      <div
        className="w-full max-w-6xl bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row my-auto max-h-[94vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* LEFT / TOP: Large Photo Stage */}
        <div
          className="relative flex-1 bg-slate-950 flex items-center justify-center min-h-[340px] sm:min-h-[480px] lg:min-h-[600px] p-4 sm:p-8 overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Floating Counter Badge on Mobile/Desktop */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
            <span className="bg-slate-900/90 backdrop-blur-md border border-gold/40 text-gold text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
              <Layers size={13} /> Foto {subIndex + 1} dari {allImages.length}
            </span>
          </div>

          {/* Mobile Close Button */}
          <button
            onClick={onClose}
            aria-label="Tutup Galeri"
            className="lg:hidden absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-900/90 border border-slate-700 hover:border-gold hover:bg-gold text-slate-300 hover:text-slate-950 flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg"
          >
            <X size={20} />
          </button>

          {/* Left Arrow Button */}
          <button
            onClick={goPrev}
            aria-label="Foto Sebelumnya"
            className="absolute left-3 sm:left-5 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-slate-900/80 hover:bg-gold text-white hover:text-slate-950 border border-white/15 hover:border-gold backdrop-blur-md flex items-center justify-center transition-all duration-300 shadow-2xl cursor-pointer hover:scale-105 active:scale-95"
          >
            <ChevronLeft size={26} />
          </button>

          {/* Main Photo — Scaled Larger */}
          <div className="w-full h-[46vh] sm:h-[60vh] lg:h-[72vh] flex items-center justify-center">
            <img
              key={`${index}-${subIndex}`}
              src={currentImageSrc}
              alt={currentAlbum.title || currentAlbum.alt}
              className={`w-full h-full max-h-[46vh] sm:max-h-[60vh] lg:max-h-[72vh] rounded-2xl object-contain transition-all duration-300 ${
                isAnimating
                  ? slideDirection === "next"
                    ? "opacity-50 scale-95 translate-x-4"
                    : "opacity-50 scale-95 -translate-x-4"
                  : "opacity-100 scale-100 translate-x-0"
              }`}
            />
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={goNext}
            aria-label="Foto Berikutnya"
            className="absolute right-3 sm:right-5 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-slate-900/80 hover:bg-gold text-white hover:text-slate-950 border border-white/15 hover:border-gold backdrop-blur-md flex items-center justify-center transition-all duration-300 shadow-2xl cursor-pointer hover:scale-105 active:scale-95"
          >
            <ChevronRight size={26} />
          </button>
        </div>

        {/* RIGHT / BOTTOM: Dedicated Album Explanation & Thumbnail Panel */}
        <div className="w-full lg:w-[390px] xl:w-[420px] bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-800 p-5 sm:p-7 flex flex-col justify-between overflow-y-auto">
          <div>
            {/* Top Bar with Date Badge & Close Button */}
            <div className="flex items-start justify-between gap-3 mb-4">
              {currentAlbum.departureDate ? (
                <span className="bg-gradient-to-r from-gold/20 to-amber-400/20 border border-gold/50 text-gold text-xs font-extrabold px-3.5 py-1.5 rounded-xl inline-flex items-center gap-1.5 shadow-sm">
                  <Calendar size={13} /> {currentAlbum.departureDate}
                </span>
              ) : (
                <span className="bg-gold/15 border border-gold/40 text-gold text-xs font-extrabold px-3.5 py-1.5 rounded-xl inline-flex items-center gap-1.5">
                  <Sparkles size={13} /> Dokumentasi Resmi
                </span>
              )}

              <button
                onClick={onClose}
                aria-label="Tutup Galeri"
                className="hidden lg:flex w-9 h-9 rounded-xl bg-slate-800/90 border border-slate-700 hover:border-gold hover:bg-gold text-slate-300 hover:text-slate-950 items-center justify-center transition-all duration-300 cursor-pointer shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            {/* Album Title */}
            <h3 className="font-heading text-white font-extrabold text-xl sm:text-2xl leading-snug">
              {currentAlbum.title || currentAlbum.alt}
            </h3>

            <div className="w-12 h-1 bg-gold rounded-full my-4" />

            {/* Album Explanation / Description Card */}
            <div className="bg-slate-950/70 border border-slate-800/90 rounded-2xl p-4 sm:p-5 mb-5">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-gold mb-2 flex items-center gap-1.5">
                <Sparkles size={12} /> Penjelasan & Keterangan Album
              </p>
              <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-line font-normal">
                {currentAlbum.description ||
                  "Dokumentasi perjalanan dan kebersamaan jamaah KSA Tour Travel selama menjalankan rangkaian ibadah di Tanah Suci."}
              </p>
            </div>
          </div>

          {/* Bottom Section: Thumbnail Strip & Navigation Hint */}
          <div className="pt-3 border-t border-slate-800/80">
            {allImages.length > 1 && (
              <div className="mb-3">
                <p className="text-xs font-bold text-slate-400 mb-2.5 flex items-center justify-between">
                  <span>Daftar Foto dalam Album Ini</span>
                  <span className="text-gold">{subIndex + 1}/{allImages.length}</span>
                </p>
                <div className="flex items-center gap-2.5 overflow-x-auto pb-2 pt-1 no-scrollbar">
                  {allImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => triggerSlide(i, i > subIndex ? "next" : "prev")}
                      className={`relative aspect-square w-14 sm:w-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all duration-300 cursor-pointer ${
                        subIndex === i
                          ? "border-gold scale-105 shadow-md shadow-gold/30"
                          : "border-transparent opacity-55 hover:opacity-100 hover:border-white/40"
                      }`}
                      aria-label={`Lihat foto ${i + 1}`}
                    >
                      <img src={img} alt={`thumb-${i}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="text-slate-400 text-[11px] font-medium flex items-center justify-between">
              <span>💡 Gunakan tombol panah / klik foto kecil untuk mengganti</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
