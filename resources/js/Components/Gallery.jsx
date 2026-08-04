import { useState } from "react";
import { Images, Expand } from "lucide-react";
import useReveal from "../hooks/useReveal";
import Lightbox from "./Lightbox";

export default function Gallery({ photos = [] }) {
  const containerRef = useReveal();
  const [activeIndex, setActiveIndex] = useState(null);

  const displayPhotos = photos.filter(
    (p) =>
      !p.src.toLowerCase().includes("logo_") &&
      !p.src.toLowerCase().includes("hero-")
  );

  return (
    <section id="galeri" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-gold text-xs font-semibold tracking-widest uppercase">
            Dokumentasi
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-2">
            Galeri Foto
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
          <p className="text-navy/60 mt-4 max-w-xl mx-auto text-sm">
            Momen keberangkatan dan perjalanan ibadah jamaah KSA Tour Travel ke
            Tanah Suci.
          </p>
        </div>

        {displayPhotos.length === 0 ? (
          <div className="max-w-lg mx-auto text-center bg-white rounded-2xl border border-navy/5 shadow-sm py-14 px-6">
            <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
              <Images size={26} className="text-gold" />
            </div>
            <p className="font-heading font-bold text-navy text-lg mb-2">
              Galeri masih kosong
            </p>
            <p className="text-navy/60 text-sm leading-relaxed">
              Tambahkan foto ke folder{" "}
              <code className="px-1.5 py-0.5 rounded bg-navy/5 text-navy/80 text-xs">
                public/images/album
              </code>{" "}
              lalu muat ulang halaman ini &mdash; foto akan otomatis tampil di
              sini.
            </p>
          </div>
        ) : (
          <div
            ref={containerRef}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
          >
            {displayPhotos.map((photo, i) => (
              <button
                key={photo.src}
                onClick={() => setActiveIndex(i)}
                className={`reveal group relative aspect-square rounded-xl overflow-hidden shadow-sm border border-navy/5 ${
                  i % 5 === 0 ? "sm:col-span-2 sm:row-span-2 aspect-square sm:aspect-auto" : ""
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/40 transition-colors flex items-center justify-center">
                  <Expand
                    size={22}
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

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
