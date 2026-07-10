import { useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Lightbox({ photos, index, onClose, onNavigate }) {
  const photo = photos[index];

  const goPrev = useCallback(
    () => onNavigate((index - 1 + photos.length) % photos.length),
    [index, photos.length, onNavigate],
  );
  const goNext = useCallback(
    () => onNavigate((index + 1) % photos.length),
    [index, photos.length, onNavigate],
  );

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

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-navy/95 backdrop-blur-sm flex items-center justify-center px-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Tutup"
        className="absolute top-5 right-5 text-white/80 hover:text-gold transition-colors"
      >
        <X size={28} />
      </button>

      {photos.length > 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="Sebelumnya"
          className="absolute left-3 sm:left-6 text-white/70 hover:text-gold transition-colors"
        >
          <ChevronLeft size={36} />
        </button>
      )}

      <img
        src={photo.src}
        alt={photo.alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] max-w-full rounded-lg shadow-2xl object-contain"
      />

      {photos.length > 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          aria-label="Berikutnya"
          className="absolute right-3 sm:right-6 text-white/70 hover:text-gold transition-colors"
        >
          <ChevronRight size={36} />
        </button>
      )}

      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/50 text-xs">
        {index + 1} / {photos.length}
      </p>
    </div>
  );
}
