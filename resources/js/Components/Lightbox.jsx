import { useEffect, useCallback, useState } from "react";
import { X, ChevronLeft, ChevronRight, Calendar, Info } from "lucide-react";

export default function Lightbox({ photos, index, onClose, onNavigate }) {
  const currentBatch = photos[index];
  const allImages = currentBatch?.images && currentBatch.images.length > 0
    ? currentBatch.images
    : [currentBatch?.src || ""];

  const [subIndex, setSubIndex] = useState(0);

  // Reset subIndex when batch index changes
  useEffect(() => {
    setSubIndex(0);
  }, [index]);

  const goPrev = useCallback(() => {
    if (subIndex > 0) {
      setSubIndex((prev) => prev - 1);
    } else {
      const prevBatchIdx = (index - 1 + photos.length) % photos.length;
      onNavigate(prevBatchIdx);
      const prevBatchImages = photos[prevBatchIdx]?.images || [photos[prevBatchIdx]?.src];
      setSubIndex(prevBatchImages.length - 1);
    }
  }, [subIndex, index, photos, onNavigate]);

  const goNext = useCallback(() => {
    if (subIndex < allImages.length - 1) {
      setSubIndex((prev) => prev + 1);
    } else {
      const nextBatchIdx = (index + 1) % photos.length;
      onNavigate(nextBatchIdx);
      setSubIndex(0);
    }
  }, [subIndex, allImages.length, index, photos, onNavigate]);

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

  if (!currentBatch) return null;

  const currentImageSrc = allImages[subIndex] || currentBatch.src;

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 select-none"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between z-10 w-full" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3">
          {currentBatch.departureDate && (
            <span className="bg-gold/20 border border-gold/40 text-gold text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
              <Calendar size={13} /> {currentBatch.departureDate}
            </span>
          )}
          <span className="text-white font-extrabold text-sm sm:text-base truncate max-w-md">
            {currentBatch.title || currentBatch.alt}
          </span>
        </div>

        <button
          onClick={onClose}
          aria-label="Tutup"
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-gold/90 text-white hover:text-slate-950 flex items-center justify-center transition-all duration-300"
        >
          <X size={20} />
        </button>
      </div>

      {/* Main Center Image Stage with Navigation */}
      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={goPrev}
          aria-label="Foto Sebelumnya"
          className="absolute left-2 sm:left-6 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/40 hover:bg-gold/90 text-white hover:text-slate-950 border border-white/20 hover:border-gold backdrop-blur-md flex items-center justify-center transition-all duration-300 shadow-xl"
        >
          <ChevronLeft size={28} />
        </button>

        <img
          src={currentImageSrc}
          alt={currentBatch.title || currentBatch.alt}
          className="max-h-[72vh] max-w-[92vw] sm:max-w-[85vw] rounded-2xl shadow-2xl object-contain border border-white/10"
        />

        <button
          onClick={goNext}
          aria-label="Foto Berikutnya"
          className="absolute right-2 sm:right-6 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/40 hover:bg-gold/90 text-white hover:text-slate-950 border border-white/20 hover:border-gold backdrop-blur-md flex items-center justify-center transition-all duration-300 shadow-xl"
        >
          <ChevronRight size={28} />
        </button>
      </div>

      {/* Bottom Bar: Thumbnails & Description */}
      <div className="z-10 text-center w-full max-w-3xl mx-auto flex flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
        {currentBatch.description && (
          <p className="text-slate-300 text-xs sm:text-sm font-medium bg-black/40 px-4 py-2 rounded-xl border border-white/10 backdrop-blur-md max-w-xl">
            {currentBatch.description}
          </p>
        )}

        {/* Thumbnail Dots/Strip for Multiple Images in Current Departure Batch */}
        {allImages.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto py-1 px-3 bg-black/30 rounded-full border border-white/10 backdrop-blur-md">
            {allImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setSubIndex(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  subIndex === i
                    ? "w-8 bg-gold"
                    : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
                aria-label={`Lihat foto ${i + 1}`}
              />
            ))}
          </div>
        )}

        <p className="text-white/50 text-[11px]">
          Foto {subIndex + 1} dari {allImages.length} di rombongan ini • Kloter {index + 1} dari {photos.length}
        </p>
      </div>
    </div>
  );
}
