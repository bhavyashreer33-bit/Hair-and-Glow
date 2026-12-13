import React, {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {GALLERY_PHOTOS, SALON_INFO} from '../data/salonData';
import {BotanicalSprig, ResilientImage} from './BotanicalElements';

/**
 * Authentic salon gallery using ONLY the genuine Hair & Glow Salon & Spa photographs
 * supplied by the owner (distinct from the About Us photo, zero repetition).
 * Includes responsive masonry/organic presentation and an accessible Lightbox.
 */
export const GallerySection: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-[#F3EBDB] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header matching Pinterest "SELECTED PROJECTS — Recent Work" */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-[12px] tracking-[0.18em] text-[#646A4A] uppercase mb-2.5">
              <span>Inside Our Salon</span>
              <BotanicalSprig className="w-3.5 h-3.5" />
            </div>
            <h2 className="font-serif font-normal text-[#3D3B2F] text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.12]">
              Salon <span className="italic text-[#646A4A]">Gallery</span>
            </h2>
          </div>

          <a
            href={SALON_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium tracking-[0.1em] uppercase text-[#67614D] hover:text-[#3D3B2F] border-b border-[#C6BBA4] hover:border-[#3D3B2F] pb-1 transition-colors self-start sm:self-end whitespace-nowrap"
          >
            <span>Follow {SALON_INFO.instagramHandle}</span>
            <span aria-hidden="true">›</span>
          </a>
        </div>

        {/* Sophisticated Masonry-Style Organic Photo Showcase */}
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
          {GALLERY_PHOTOS.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.45, delay: index * 0.06}}
              className="break-inside-avoid group"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="w-full text-left focus-visible:rounded-3xl"
                aria-label={`View full photo: ${photo.title}`}
              >
                <div
                  className={`relative overflow-hidden ${photo.shapeClass} ${photo.aspectClass} bg-[#E3D8BE] shadow-[0_14px_34px_-16px_rgba(61,59,47,0.25)]`}
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    fallbackTitle={photo.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#3D3B2F]/0 group-hover:bg-[#3D3B2F]/25 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-10 h-10 rounded-full bg-[#F3EBDB]/95 text-[#3D3B2F] flex items-center justify-center shadow-sm">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                <figcaption className="mt-4 text-center px-1">
                  <p className="font-sans text-[12.5px] font-medium tracking-[0.12em] uppercase text-[#3D3B2F] group-hover:text-[#646A4A] transition-colors">
                    {photo.title}
                  </p>
                  <p className="mt-1 font-serif italic text-[15px] text-[#67614D]">
                    {photo.subtitle}
                  </p>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Interactive Accessible Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#2C2A21]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Controls */}
            <div className="w-full flex items-center justify-between text-[#F3EBDB] mb-3 px-1">
              <span className="text-xs tracking-[0.12em] uppercase tabular-nums text-[#E3D8BE]">
                {lightboxIndex + 1} / {GALLERY_PHOTOS.length} · {activePhoto.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery lightbox"
                className="w-10 h-10 rounded-full bg-[#F3EBDB]/12 hover:bg-[#F3EBDB]/25 text-[#FAF6ED] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Container */}
            <div className="relative w-full flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                  )
                }
                aria-label="Previous salon photograph"
                className="absolute left-2 sm:-left-14 z-10 w-11 h-11 rounded-full bg-[#3D3B2F]/80 hover:bg-[#646A4A] text-[#FAF6ED] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] max-w-full rounded-2xl object-contain shadow-2xl bg-[#1F1E18]"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length)
                }
                aria-label="Next salon photograph"
                className="absolute right-2 sm:-right-14 z-10 w-11 h-11 rounded-full bg-[#3D3B2F]/80 hover:bg-[#646A4A] text-[#FAF6ED] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 font-serif italic text-lg text-[#F3EBDB] text-center">
              {activePhoto.subtitle}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
