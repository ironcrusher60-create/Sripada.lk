import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { ExternalLink, MapPin, Mountain } from 'lucide-react';
import { MAP_MARKERS } from '../data/content';
import {
  buildGoogleMapsDirectionsUrl,
  buildOpenStreetMapUrl,
  type Language,
} from '../utils/pilgrimage';

interface MapSectionProps {
  language: Language;
  selectedLocationId: string;
  onSelectLocation: (id: string) => void;
}

export function MapSection({
  language,
  selectedLocationId,
  onSelectLocation,
}: MapSectionProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());

  const activeMarker =
    MAP_MARKERS.find((m) => m.id === selectedLocationId) ?? MAP_MARKERS[0];

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: [6.815, 80.475],
      zoom: 12,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const summit = MAP_MARKERS.find((m) => m.id === 'summit');

    // Draw trail corridor guidelines between verified trailheads and summit
    if (summit) {
      MAP_MARKERS.filter((m) => m.kind === 'trailhead').forEach((trailhead) => {
        L.polyline(
          [
            [trailhead.lat, trailhead.lng],
            [summit.lat, summit.lng],
          ],
          {
            color: '#D4A853',
            weight: 2,
            opacity: 0.65,
            dashArray: '6 6',
          }
        ).addTo(map);
      });
    }

    MAP_MARKERS.forEach((loc) => {
      const isSummit = loc.kind === 'summit';
      const circle = L.circleMarker([loc.lat, loc.lng], {
        radius: isSummit ? 10 : 7,
        color: '#070B09',
        weight: 2,
        fillColor: isSummit ? '#D4A853' : '#2E8B57',
        fillOpacity: 0.95,
      }).addTo(map);

      circle.bindPopup(
        `<div style="font-family: 'Noto Sans Sinhala', sans-serif; min-width: 180px;">
          <strong style="color:#D4A853; display:block; margin-bottom:4px;">${loc.name[language]}</strong>
          <span style="font-size:12px; color:#d1d5db;">${loc.subtitle[language]}</span>
        </div>`
      );

      circle.on('click', () => {
        onSelectLocation(loc.id);
      });

      markersRef.current.set(loc.id, circle);
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  // Update popup text on language change & pan when selection changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    MAP_MARKERS.forEach((loc) => {
      const marker = markersRef.current.get(loc.id);
      if (marker) {
        marker.setPopupContent(
          `<div style="font-family: 'Noto Sans Sinhala', sans-serif; min-width: 180px;">
            <strong style="color:#D4A853; display:block; margin-bottom:4px;">${loc.name[language]}</strong>
            <span style="font-size:12px; color:#d1d5db;">${loc.subtitle[language]}</span>
          </div>`
        );
      }
    });

    const target = MAP_MARKERS.find((m) => m.id === selectedLocationId);
    if (target) {
      map.setView([target.lat, target.lng], target.kind === 'summit' ? 13 : 13, {
        animate: true,
      });
      markersRef.current.get(target.id)?.openPopup();
    }
  }, [selectedLocationId, language]);

  return (
    <section
      id="map"
      className="relative bg-[#0B1410] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D4A853]">
            {language === 'si'
              ? 'හයවන පරිච්ඡේදය · අන්තර්ක්‍රියාකාරී සිතියම'
              : 'Chapter VI · Geographic Interactive Map'}
          </p>
          <h2 className="mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-tight text-[#F6F4EF] [text-wrap:balance]">
            {language === 'si'
              ? 'ශ්‍රී පාද මළුව හා ප්‍රවේශ ස්ථාන සිතියම'
              : 'Sri Pada Summit & Trailhead Locations'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#9CA8A2]">
            {language === 'si'
              ? 'සැබෑ භූගෝලීය ඛණ්ඩාංක මත පදනම්ව උඩ මළුව සහ ප්‍රධාන වන්දනා මාර්ග ආරම්භක ස්ථාන ගවේෂණය කරන්න.'
              : 'Select any point to inspect verified coordinates or open turn-by-turn directions in Google Maps or OpenStreetMap.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Location List */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              {MAP_MARKERS.map((loc) => {
                const isSelected = loc.id === activeMarker.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => onSelectLocation(loc.id)}
                    className={`w-full text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#D4A853] bg-[#0E2920]/70'
                        : 'border-white/10 bg-[#070B09]/80 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#070B09] border border-white/10 shrink-0">
                          {loc.kind === 'summit' ? (
                            <Mountain className="h-4 w-4 text-[#D4A853]" />
                          ) : (
                            <MapPin className="h-4 w-4 text-[#D4A853]" />
                          )}
                        </span>
                        <div>
                          <div className="text-sm sm:text-base font-semibold text-[#F6F4EF]">
                            {loc.name[language]}
                          </div>
                          <div className="mt-0.5 text-xs text-[#9CA8A2]">
                            {loc.subtitle[language]}
                          </div>
                        </div>
                      </div>
                      {loc.elevation && (
                        <span className="text-xs font-medium text-[#D4A853] tabular-nums shrink-0">
                          {loc.elevation}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* External Map App Launchers */}
            <div className="rounded-xl border border-white/10 bg-[#070B09] p-4 space-y-3">
              <div className="flex items-center justify-between text-xs text-[#9CA8A2] tabular-nums">
                <span>{activeMarker.name[language]}</span>
                <span>
                  {activeMarker.lat.toFixed(4)}° N, {activeMarker.lng.toFixed(4)}° E
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={buildGoogleMapsDirectionsUrl(
                    activeMarker.lat,
                    activeMarker.lng,
                    activeMarker.name.en
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#D4A853] px-4 py-2 text-xs sm:text-sm font-semibold text-[#070B09] hover:bg-[#e1b866] transition-colors whitespace-nowrap"
                >
                  <span>
                    {language === 'si'
                      ? 'Google Maps මගින් ගමන් මග'
                      : 'Directions in Google Maps'}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
                <a
                  href={buildOpenStreetMapUrl(activeMarker.lat, activeMarker.lng)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#0E2920]/60 px-4 py-2 text-xs sm:text-sm font-medium text-[#F6F4EF] hover:border-[#D4A853] transition-colors whitespace-nowrap"
                >
                  <span>OpenStreetMap</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          {/* Real Leaflet OpenStreetMap Canvas */}
          <div className="lg:col-span-7 relative min-h-[400px] lg:min-h-[500px] overflow-hidden rounded-2xl border border-white/15 bg-[#070B09]">
            <div
              ref={mapContainerRef}
              data-testid="sripada-leaflet-map"
              className="sripada-leaflet-container h-full w-full min-h-[400px] lg:min-h-[500px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
