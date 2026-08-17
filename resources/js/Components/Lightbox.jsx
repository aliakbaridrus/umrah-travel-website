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
      className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 select-none animate-fadeIn"
      onClick={onClose}
    >
      {/* Top Header Bar */}
      <div
        className="flex items-center justify-between z-20 w-full max-w-6xl mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          {currentAlbum.departureDate && (
            <span className="bg-gradient-to-r from-gold/20 to-amber-400/20 border border-gold/50 text-gold text-xs font-extrabold px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
              <Calendar size={13} /> {currentAlbum.departureDate}
            </span>
          )}
          <div className="hidden sm:block">
            <h4 className="text-white font-extrabold text-sm sm:text-base leading-snug truncate max-w-md">
              {currentAlbum.title || currentAlbum.alt}
            </h4>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="bg-slate-900 border border-slate-700 text-gold text-xs font-black px-3 py-1 rounded-full">
            {subIndex + 1} / {allImages.length} Foto
          </span>

          <button
            onClick={onClose}
            aria-label="Tutup Galeri"
            className="w-10 h-10 rounded-full bg-slate-900/90 border border-slate-700 hover:border-gold hover:bg-gold text-slate-300 hover:text-slate-950 flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg active:scale-95"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Center Image Stage with Animated Transitions & Touch Swiper */}
      <div
        className="relative flex-1 flex items-center justify-center my-3 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Left Arrow Button */}
        <button
          onClick={goPrev}
          aria-label="Foto Sebelumnya"
          className="absolute left-2 sm:left-6 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-slate-950/70 hover:bg-gold text-white hover:text-slate-950 border border-white/20 hover:border-gold backdrop-blur-md flex items-center justify-center transition-all duration-300 shadow-2xl cursor-pointer hover:scale-105 active:scale-95"
        >
          <ChevronLeft size={28} />
        </button>

        {/* Main Photo with Dynamic Fade/Slide Animation */}
        <div className="relative max-h-[68vh] max-w-[94vw] sm:max-w-[82vw] flex items-center justify-center">
          <img
            key={`${index}-${subIndex}`}
            src={currentImageSrc}
            alt={currentAlbum.title || currentAlbum.alt}
            className={`max-h-[68vh] max-w-full rounded-2xl sm:rounded-3xl shadow-2xl object-contain border border-white/15 transition-all duration-300 ${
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
          className="absolute right-2 sm:right-6 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-slate-950/70 hover:bg-gold text-white hover:text-slate-950 border border-white/20 hover:border-gold backdrop-blur-md flex items-center justify-center transition-all duration-300 shadow-2xl cursor-pointer hover:scale-105 active:scale-95"
        >
          <ChevronRight size={28} />
        </button>
      </div>

      {/* Bottom Bar: Thumbnail Reel & Caption */}
      <div
        className="z-20 w-full max-w-4xl mx-auto flex flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Caption Banner */}
        {currentAlbum.description && (
          <p className="text-slate-300 text-xs sm:text-sm font-medium bg-slate-900/80 border border-slate-800 backdrop-blur-md px-5 py-2.5 rounded-2xl text-center max-w-2xl leading-relaxed shadow-lg">
            {currentAlbum.description}
          </p>
        )}

        {/* Interactive Thumbnail Reel (Bisa Diklik & Geser) */}
        {allImages.length > 1 && (
          <div className="flex items-center gap-2.5 overflow-x-auto py-2 px-3 bg-slate-900/90 rounded-2xl border border-slate-800 backdrop-blur-md max-w-full no-scrollbar">
            {allImages.map((img, i) => (
              <button
                key={i}
                onClick={() => triggerSlide(i, i > subIndex ? "next" : "prev")}
                className={`relative aspect-square w-12 sm:w-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all duration-300 cursor-pointer ${
                  subIndex === i
                    ? "border-gold scale-110 shadow-lg shadow-gold/30"
                    : "border-transparent opacity-60 hover:opacity-100 hover:border-white/40"
                }`}
                aria-label={`Lihat foto ${i + 1}`}
              >
                <img src={img} alt={`thumb-${i}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Indicator subtext */}
        <p className="text-slate-500 text-[11px] font-semibold">
          💡 Tips: Geser foto ke samping atau gunakan tombol panah untuk melihat foto lainnya.
        </p>
      </div>
    </div>
  );
}
