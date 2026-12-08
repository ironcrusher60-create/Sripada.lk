import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  MapPin,
} from 'lucide-react';
import { GALLERY_CATEGORIES } from '../data/content';
import { GALLERY_PHOTOS } from '../data/media';
import {
  filterGalleryPhotos,
  stepLightboxIndex,
  type GalleryCategoryId,
  type Language,
} from '../utils/pilgrimage';

interface GallerySectionProps {
  language: Language;
}

export function GallerySection({ language }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visiblePhotos = filterGalleryPhotos(GALLERY_PHOTOS, activeCategory);
  const currentPhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : stepLightboxIndex(prev, visiblePhotos.length, 'next')
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : stepLightboxIndex(prev, visiblePhotos.length, 'prev')
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const handleSelectCategory = (category: GalleryCategoryId) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#0B1410] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D4A853]">
              {language === 'si'
                ? 'සිව්වන පරිච්ඡේදය · දෘශ්‍ය ගැලරිය'
                : 'Chapter IV · Photography Exhibition'}
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-tight text-[#F6F4EF] [text-wrap:balance]">
              {language === 'si'
                ? 'ශ්‍රී පාදයේ අසිරිමත් ඡායාරූප'
                : 'Moments Across the Sacred Peak'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#9CA8A2]">
              {language === 'si'
                ? 'හිරු උදාව, වලාකුළු මුහුද, රාත්‍රී පහන් ආලෝකය සහ උඩ මළුවේ භක්තිමත් දසුන්.'
                : 'Click any photograph to open the full-screen viewer with captions and keyboard or swipe navigation.'}
            </p>
          </div>
          <div className="text-xs sm:text-sm text-[#9CA8A2] tabular-nums">
            {visiblePhotos.length}{' '}
            {language === 'si' ? 'ඡායාරූප' : 'photographs'}
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label={
            language === 'si' ? 'ඡායාරූප කාණ්ඩ' : 'Gallery categories'
          }
          className="mt-8 flex flex-wrap gap-2 border-b border-white/10 pb-4"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectCategory(category.id)}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#D4A853] text-[#070B09] font-semibold'
                    : 'bg-[#070B09]/70 text-[#F6F4EF]/85 border border-white/10 hover:border-[#D4A853]/40 hover:text-[#F6F4EF]'
                }`}
              >
                {category.label[language]}
              </button>
            );
          })}
        </div>

        {/* Editorial Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiblePhotos.map((photo, index) => {
            const isFeatured =
              activeCategory === 'all' && (index === 0 || index === 3);
            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative overflow-hidden rounded-xl border border-white/10 bg-[#070B09] ${
                  isFeatured ? 'lg:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`${photo.title[language]} — ${
                    language === 'si' ? 'විශාල කර බලන්න' : 'Open full-screen photo'
                  }`}
                  className="block h-full w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
                >
                  <img
                    src={photo.src}
                    alt={photo.title[language]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-black/60 border border-white/15 text-[#F6F4EF] opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>

                  <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <div className="text-xs text-[#D4A853] flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{photo.location[language]}</span>
                    </div>
                    <h3 className="mt-1 text-sm sm:text-base font-semibold text-[#F6F4EF] leading-snug">
                      {photo.title[language]}
                    </h3>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {currentPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.title[language]}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (delta < -45) {
              setLightboxIndex((prev) =>
                prev === null
                  ? null
                  : stepLightboxIndex(prev, visiblePhotos.length, 'next')
              );
            } else if (delta > 45) {
              setLightboxIndex((prev) =>
                prev === null
                  ? null
                  : stepLightboxIndex(prev, visiblePhotos.length, 'prev')
              );
            }
            touchStartX.current = null;
          }}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 text-sm text-[#F6F4EF]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="tabular-nums text-xs sm:text-sm text-[#D4A853]">
              {lightboxIndex + 1} / {visiblePhotos.length}
              <span className="mx-2 text-white/30">·</span>
              <span className="text-[#9CA8A2]">
                {currentPhoto.location[language]}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={language === 'si' ? 'ඡායාරූපය වසන්න' : 'Close lightbox'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-[#F6F4EF] hover:border-[#D4A853] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev === null
                    ? null
                    : stepLightboxIndex(prev, visiblePhotos.length, 'prev')
                )
              }
              aria-label={language === 'si' ? 'පෙර ඡායාරූපය' : 'Previous photograph'}
              className="absolute left-1 sm:left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-[#F6F4EF] hover:border-[#D4A853] cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <img
              src={currentPhoto.src}
              alt={currentPhoto.title[language]}
              referrerPolicy="no-referrer"
              className="max-h-[72vh] max-w-full rounded-xl object-contain border border-white/10"
            />

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev === null
                    ? null
                    : stepLightboxIndex(prev, visiblePhotos.length, 'next')
                )
              }
              aria-label={language === 'si' ? 'ඊළඟ ඡායාරූපය' : 'Next photograph'}
              className="absolute right-1 sm:right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-[#F6F4EF] hover:border-[#D4A853] cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Caption */}
          <div
            className="mx-auto max-w-3xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base sm:text-lg font-semibold text-[#F6F4EF]">
              {currentPhoto.title[language]}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#9CA8A2]">
              {currentPhoto.caption[language]}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
