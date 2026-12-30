"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import type { ProductImage } from "@/data/products";

interface ProductGalleryProps {
  images: ProductImage[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export function ProductGallery({
  images,
  activeIndex,
  onSelectIndex,
}: ProductGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const safeIndex = Math.max(0, Math.min(activeIndex, images.length - 1));
  const current = images[safeIndex];

  const handlePrev = () => {
    onSelectIndex((safeIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    onSelectIndex((safeIndex + 1) % images.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || images.length <= 1) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 50) handlePrev();
    if (delta < -50) handleNext();
    touchStartX.current = null;
  };

  return (
    <div className="lg:sticky lg:top-24 self-start">
      <div className="flex flex-col-reverse lg:flex-row gap-3 lg:gap-4">
        {/* Thumbnails (left column on desktop, horizontal scroll row on mobile) */}
        {images.length > 1 && (
          <div className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible no-scrollbar lg:w-20 shrink-0">
            {images.map((img, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={`${img.url}-${idx}`}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  aria-label={`View image ${idx + 1}${img.colorName ? ` — ${img.colorName}` : ""}`}
                  className={`relative w-16 lg:w-20 aspect-[3/4] bg-[#efebe2] shrink-0 overflow-hidden border transition-all cursor-pointer ${
                    isActive
                      ? "border-[#0b4c25] ring-1 ring-[#0b4c25]"
                      : "border-[#e5ded0] opacity-75 hover:opacity-100 hover:border-[#b79456]"
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </button>
              );
            })}
          </div>
        )}

        {/* Main Image Container */}
        <div
          className="relative flex-1 aspect-[3/4] bg-[#efebe2] overflow-hidden group cursor-zoom-in"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={() => setLightboxOpen(true)}
        >
          <Image
            src={current.url}
            alt={current.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="object-cover object-[center_18%] transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {/* Zoom Hint */}
          <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#fbf9f4]/90 text-[#0b4c25] text-[10px] uppercase tracking-[0.14em] pointer-events-none">
            <ZoomIn className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Zoom</span>
          </span>

          {/* Colour Tag on image if associated with a variation */}
          {current.colorName && (
            <span className="absolute top-3.5 left-3.5 px-3 py-1 bg-[#fbf9f4]/92 border border-[#e5ded0] text-[11px] text-[#0b4c25] tracking-[0.06em] pointer-events-none">
              {current.colorName}
            </span>
          )}

          {/* Mobile Prev/Next arrows & dots */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous image"
                className="lg:hidden absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 flex items-center justify-center text-[#0b4c25]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next image"
                className="lg:hidden absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 flex items-center justify-center text-[#0b4c25]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="lg:hidden absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectIndex(idx);
                    }}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === safeIndex ? "w-5 bg-[#0b4c25]" : "w-1.5 bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Fullscreen Zoom Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-[#041808]/92 flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
              aria-label="Close zoom view"
            >
              <X className="w-5 h-5" />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <div
              className="relative w-full max-w-2xl aspect-[3/4] max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.url}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
