import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { LUXURY_EASE } from './MotionPrimitives.jsx';

export default function ImageGallery({ images = [], title = 'Property' }) {
  const safeImages =
    images.length > 0
      ? images
      : [
          {
            url: 'https://images.unsplash.com/photo-1758448755952-42b404bc6f39?auto=format&fit=crop&w=1600&q=82',
            alt: title,
          },
        ];

  const [active, setActive] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    setActive(0);
  }, [title]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') {
        setActive((prev) => (prev + 1) % safeImages.length);
      } else if (e.key === 'ArrowLeft') {
        setActive((prev) => (prev - 1 + safeImages.length) % safeImages.length);
      } else if (e.key === 'Escape') {
        setFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [safeImages.length]);

  const goNext = () => setActive((prev) => (prev + 1) % safeImages.length);
  const goPrev = () => setActive((prev) => (prev - 1 + safeImages.length) % safeImages.length);

  return (
    <div className="space-y-4">
      {/* Main Stage */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[#ECE5DA] border border-[#E3DBCD] shadow-editorial group">
        <AnimatePresence mode="wait">
          <motion.img
            key={safeImages[active]?.url || active}
            src={safeImages[active]?.url}
            alt={safeImages[active]?.alt || `${title} photo ${active + 1}`}
            initial={{ opacity: 0.25, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25, scale: 0.99 }}
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
            className="h-full w-full object-cover cursor-zoom-in"
            onClick={() => setFullscreen(true)}
          />
        </AnimatePresence>

        {/* Controls */}
        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 h-11 w-11 flex items-center justify-center bg-[#FBF9F5]/90 text-[#133227] border border-[#C0A573]/60 hover:bg-[#133227] hover:text-[#D9C398] transition-colors shadow-soft"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 flex items-center justify-center bg-[#FBF9F5]/90 text-[#133227] border border-[#C0A573]/60 hover:bg-[#133227] hover:text-[#D9C398] transition-colors shadow-soft"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Bottom bar */}
        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          <span className="px-3 py-1.5 text-[11px] font-medium tracking-[0.18em] bg-[#0B241B]/80 text-[#FBF9F5] border border-[#C0A573]/35 tabular-nums">
            {active + 1} / {safeImages.length}
          </span>
          <button
            type="button"
            onClick={() => setFullscreen(true)}
            aria-label="View image fullscreen"
            className="p-2 bg-[#0B241B]/80 text-[#D9C398] border border-[#C0A573]/35 hover:bg-[#133227] transition-colors"
          >
            <Expand className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Thumbnail Strip */}
      {safeImages.length > 1 && (
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-3">
          {safeImages.map((img, idx) => (
            <button
              key={`${img.url}-${idx}`}
              type="button"
              onClick={() => setActive(idx)}
              className={`relative aspect-[4/3] overflow-hidden border-2 transition-all duration-300 ${
                idx === active
                  ? 'border-[#C0A573] shadow-soft scale-[1.01]'
                  : 'border-[#E3DBCD] opacity-70 hover:opacity-100 hover:border-[#133227]/40'
              }`}
              aria-label={`View photograph ${idx + 1}`}
            >
              <img
                src={img.url}
                alt={img.alt || `${title} thumbnail ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Viewer */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-[#0B241B]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-10"
            onClick={() => setFullscreen(false)}
          >
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              aria-label="Close fullscreen view"
              className="absolute top-6 right-6 p-3 text-[#FBF9F5] border border-[#C0A573]/50 hover:bg-[#C0A573] hover:text-[#0B241B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.img
              key={`fs-${active}`}
              src={safeImages[active]?.url}
              alt={safeImages[active]?.alt || title}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[92vw] object-contain border border-[#C0A573]/30 shadow-2xl"
            />

            {safeImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous image"
                  className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 bg-[#133227] text-[#D9C398] border border-[#C0A573]/50"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next image"
                  className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 bg-[#133227] text-[#D9C398] border border-[#C0A573]/50"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
