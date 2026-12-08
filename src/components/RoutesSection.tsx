import { useState } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Clock,
  Footprints,
  Navigation,
  Map as MapIcon,
  X,
} from 'lucide-react';
import { ROUTES_DATA } from '../data/content';
import { ROUTE_REFERENCE_MAP_IMAGE } from '../data/media';
import type { Language } from '../utils/pilgrimage';

interface RoutesSectionProps {
  language: Language;
  onSelectMapLocation: (locationId: string) => void;
}

export function RoutesSection({
  language,
  onSelectMapLocation,
}: RoutesSectionProps) {
  const [selectedRouteId, setSelectedRouteId] = useState<string>(
    ROUTES_DATA[0].id
  );
  const [showRefMap, setShowRefMap] = useState(false);

  const activeRoute =
    ROUTES_DATA.find((r) => r.id === selectedRouteId) ?? ROUTES_DATA[0];

  const handleOpenOnMap = (routeId: string) => {
    const mappedMarker =
      routeId === 'maliboda' ? 'erathna' : routeId;
    onSelectMapLocation(mappedMarker);
    const el = document.getElementById('map');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="routes"
      className="relative bg-[#0B1410] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D4A853]">
              {language === 'si'
                ? 'දෙවන පරිච්ඡේදය · ප්‍රධාන වන්දනා මාර්ග'
                : 'Chapter II · Pilgrimage Trails'}
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-tight text-[#F6F4EF] [text-wrap:balance]">
              {language === 'si'
                ? 'ශ්‍රී පාදස්ථානයට පිවිසෙන වන්දනා මාර්ග'
                : 'Sacred Trails to the Summit'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#9CA8A2]">
              {language === 'si'
                ? 'දිවයිනේ විවිධ ප්‍රදේශවලින් සමනල ගිර කරා දිවෙන ප්‍රධාන වන්දනා මාර්ග හා සත්‍ය දුර ප්‍රමාණයන්.'
                : 'Explore the four recognized pilgrimage routes ascending through the Peak Wilderness Sanctuary.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowRefMap(true)}
            className="inline-flex min-h-[42px] items-center gap-2 self-start lg:self-auto rounded-lg border border-[#D4A853]/40 bg-[#0E2920]/70 px-4 py-2 text-xs sm:text-sm font-medium text-[#D4A853] hover:bg-[#0E2920] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MapIcon className="h-4 w-4" />
            <span>
              {language === 'si'
                ? 'මාර්ග දුර සිතියම බලන්න'
                : 'View Trail Distance Diagram'}
            </span>
          </button>
        </div>

        {/* Route Selector Tabs */}
        <div
          role="tablist"
          aria-label={
            language === 'si' ? 'වන්දනා මාර්ග තෝරන්න' : 'Select pilgrimage route'
          }
          className="mt-9 flex flex-wrap gap-2 border-b border-white/10 pb-4"
        >
          {ROUTES_DATA.map((route) => {
            const isSelected = route.id === activeRoute.id;
            return (
              <button
                key={route.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedRouteId(route.id)}
                className={`min-h-[42px] rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#D4A853] text-[#070B09] font-semibold'
                    : 'bg-[#070B09]/70 text-[#F6F4EF]/85 border border-white/10 hover:border-[#D4A853]/40 hover:text-[#F6F4EF]'
                }`}
              >
                <span>{route.name[language]}</span>
                <span className="ml-2 text-xs opacity-75 tabular-nums">
                  · {route.distance}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Route Detail Showcase */}
        <motion.div
          key={activeRoute.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-2xl border border-white/10 bg-[#070B09]/90 p-5 sm:p-8"
        >
          {/* Route Image */}
          <div className="lg:col-span-5 relative overflow-hidden rounded-xl border border-white/10 min-h-[260px] lg:min-h-[420px]">
            <img
              src={activeRoute.image}
              alt={activeRoute.name[language]}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4">
              <div className="text-xs text-[#D4A853]">
                {activeRoute.difficulty[language]}
              </div>
              <div className="mt-0.5 font-display text-lg font-semibold text-[#F6F4EF]">
                {activeRoute.name[language]}
              </div>
            </div>
          </div>

          {/* Route Details */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              {/* Unboxed Metadata Row */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#9CA8A2] border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-1.5 text-[#F6F4EF]">
                  <MapPin className="h-4 w-4 text-[#D4A853] shrink-0" />
                  <span>{activeRoute.startLocation[language]}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 tabular-nums text-[#D4A853] font-semibold">
                  <Footprints className="h-4 w-4 shrink-0" />
                  <span>{activeRoute.distance}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#D4A853] shrink-0" />
                  <span>{activeRoute.durationNote[language]}</span>
                </span>
              </div>

              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#F6F4EF]/88">
                {activeRoute.description[language]}
              </p>

              {/* Key Landmarks */}
              <div className="mt-6">
                <h3 className="text-xs sm:text-sm font-semibold text-[#D4A853]">
                  {language === 'si'
                    ? 'මාර්ගයේ ප්‍රධාන ස්ථාන'
                    : 'Key Landmarks Along the Ascent'}
                </h3>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-[#F6F4EF]/85">
                  {activeRoute.landmarks[language].map((landmark, i) => (
                    <span key={landmark} className="inline-flex items-center gap-2">
                      {i > 0 && (
                        <span aria-hidden="true" className="text-[#D4A853]/60">
                          →
                        </span>
                      )}
                      <span>{landmark}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Preparation Guidance */}
              <div className="mt-6 rounded-xl border border-white/10 bg-[#0E2920]/45 p-4">
                <h3 className="text-xs sm:text-sm font-semibold text-[#F6F4EF]">
                  {language === 'si'
                    ? 'පූර්ව සූදානම'
                    : 'Trail Preparation'}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#9CA8A2]">
                  {activeRoute.preparation[language]}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
              <span className="text-xs text-[#9CA8A2] tabular-nums">
                {activeRoute.coordinates.lat.toFixed(4)}° N,{' '}
                {activeRoute.coordinates.lng.toFixed(4)}° E
              </span>
              <button
                type="button"
                onClick={() => handleOpenOnMap(activeRoute.id)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D4A853] px-4 py-2 text-xs sm:text-sm font-semibold text-[#070B09] hover:bg-[#e1b866] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Navigation className="h-4 w-4" />
                <span>
                  {language === 'si'
                    ? 'සිතියමේ ස්ථානය බලන්න'
                    : 'Locate on Interactive Map'}
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Reference Route Map Modal */}
      {showRefMap && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            language === 'si'
              ? 'ශ්‍රී පාද වන්දනා මාර්ග සිතියම'
              : 'Sri Pada Trail Distance Map'
          }
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setShowRefMap(false)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl border border-white/15 bg-[#070B09] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
              <h3 className="text-base sm:text-lg font-semibold text-[#F6F4EF]">
                {language === 'si'
                  ? 'ශ්‍රී පාද ප්‍රධාන වන්දනා මාර්ග සහ දුර ප්‍රමාණ'
                  : 'Sri Pada Official Approach Trails & Distances'}
              </h3>
              <button
                type="button"
                onClick={() => setShowRefMap(false)}
                aria-label={language === 'si' ? 'වසන්න' : 'Close map preview'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-[#F6F4EF] hover:border-[#D4A853] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-white">
              <img
                src={ROUTE_REFERENCE_MAP_IMAGE}
                alt="Diagram showing Hatton Nallathanniya 5.0 km, Ratnapura Palabaddala 8.3 km, Kuruvita Erathna 12.8 km, and Maliboda 28.7 km routes to Sri Pada"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
