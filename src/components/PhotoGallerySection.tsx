import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { WEDDING_CONFIG, type GalleryPhoto } from '../data/weddingData';
import { TornPaperDivider } from './TornPaperDivider';

export const PhotoGallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const photos = WEDDING_CONFIG.gallery;

  const bannerOne = photos.find((p) => p.id === 'banner-1');
  const bannerTwo = photos.find((p) => p.id === 'banner-2');
  const gridPhotos = photos.filter((p) => p.layout === 'grid');

  const openById = (id: string) => {
    const idx = photos.findIndex((p) => p.id === id);
    if (idx !== -1) setSelectedIndex(idx);
  };

  const closeModal = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const activePhoto: GalleryPhoto | null =
    selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section aria-labelledby="gallery-heading" className="bg-[#F7F4EF]">
      {/* Section Header */}
      <div className="paper-texture px-6 pt-4 pb-6 text-center">
        <div className="reveal-group">
          <p
            id="gallery-heading"
            className="reveal-item font-sans text-[10px] font-medium tracking-[0.26em] uppercase text-[#6E6A63]"
          >
            CAPTURED MOMENTS
          </p>
          <h2 className="reveal-item mt-2 font-serif italic text-[1.9rem] text-[#2C2B29]">
            Our Story in Film
          </h2>
        </div>
      </div>

      {/* Full-bleed horizontal photo 1 framed by torn paper edges */}
      {bannerOne && (
        <div className="relative w-full overflow-hidden bg-[#2C2B29]">
          <div className="relative z-10">
            <TornPaperDivider fill="#F7F4EF" position="top" variant={2} />
          </div>

          <button
            type="button"
            onClick={() => openById(bannerOne.id)}
            aria-label={`Open full-screen photo: ${bannerOne.caption}`}
            className="group relative block w-full min-h-[44px] -my-7 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white cursor-zoom-in"
          >
            <img
              src={bannerOne.src}
              alt={bannerOne.alt}
              loading="lazy"
              className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="sr-only">Tap to enlarge photo</span>
          </button>

          <div className="relative z-10">
            <TornPaperDivider fill="#F7F4EF" position="bottom" variant={1} />
          </div>
        </div>
      )}

      {/* Editorial 2-column grid */}
      <div className="paper-texture px-5 py-8">
        <div className="reveal-group grid grid-cols-2 gap-3">
          {gridPhotos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => openById(photo.id)}
              aria-label={`Open full-screen photo: ${photo.caption}`}
              className="reveal-item group relative overflow-hidden rounded-[2px] bg-[#E8E3DA] min-h-[44px] min-w-[44px] aspect-[3/4] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E8264] cursor-zoom-in"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#2C2B29]/0 group-hover:bg-[#2C2B29]/10 transition-colors"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Full-bleed horizontal photo 2 framed by torn paper edges */}
      {bannerTwo && (
        <div className="relative w-full overflow-hidden bg-[#2C2B29]">
          <div className="relative z-10">
            <TornPaperDivider fill="#F7F4EF" position="top" variant={3} />
          </div>

          <button
            type="button"
            onClick={() => openById(bannerTwo.id)}
            aria-label={`Open full-screen photo: ${bannerTwo.caption}`}
            className="group relative block w-full min-h-[44px] -my-7 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white cursor-zoom-in"
          >
            <img
              src={bannerTwo.src}
              alt={bannerTwo.alt}
              loading="lazy"
              className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </button>

          <div className="relative z-10">
            <TornPaperDivider fill="#F7F4EF" position="bottom" variant={2} />
          </div>
        </div>
      )}

      {/* Full-screen Lightbox Modal (portaled to body so it sits cleanly above the floating music pill) */}
      {activePhoto &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-[#1B1A18]/92 backdrop-blur-sm flex flex-col items-center justify-between p-4 sm:p-6"
          >
            {/* Top bar */}
            <div
              className="w-full max-w-[430px] flex items-center justify-between text-white/85"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-sans text-[10px] tracking-[0.22em] uppercase">
                {(selectedIndex ?? 0) + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close lightbox"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path d="M6 6L18 18M18 6L6 18" />
                </svg>
              </button>
            </div>

            {/* Center image */}
            <div
              className="relative flex-1 w-full max-w-[540px] flex items-center justify-center my-3"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-[2px] shadow-2xl"
              />
            </div>

            {/* Caption & Prev/Next controls */}
            <div
              className="w-full max-w-[430px] flex flex-col items-center gap-4 pb-2"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-serif italic text-base text-white/90 text-center">
                {activePhoto.caption}
              </p>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="min-h-[44px] min-w-[44px] px-5 rounded-full border border-white/25 text-white font-sans text-[11px] tracking-widest uppercase hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="min-h-[44px] min-w-[44px] px-5 rounded-full border border-white/25 text-white font-sans text-[11px] tracking-widest uppercase hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
