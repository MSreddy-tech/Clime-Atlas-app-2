import { useRef } from 'react';
import { Bookmark, ChevronLeft, ChevronRight } from 'lucide-react';
import type { CityLocation } from '../data/locations';
import {
  convertTempValue,
  type TempUnit,
  type WeatherData,
} from '../utils/weather';
import { WeatherIcon } from './WeatherIcon';

interface CitySpotlightRailProps {
  cities: CityLocation[];
  savedIds: Set<string>;
  selectedCityId: string;
  weatherCache: Record<string, WeatherData>;
  unit: TempUnit;
  onSelectCity: (city: CityLocation) => void;
}

export function CitySpotlightRail({
  cities,
  savedIds,
  selectedCityId,
  weatherCache,
  unit,
  onSelectCity,
}: CitySpotlightRailProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  if (cities.length === 0) {
    return null;
  }

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === 'left' ? -320 : 320,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-label="Saved and featured cities"
      className="space-y-3"
      data-testid="city-spotlight-rail"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <h2 className="text-base font-semibold text-white">
            Saved &amp; Featured Hubs
          </h2>
          <span className="text-xs text-slate-400">
            Quick switch across India, UK, and US
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            aria-label="Scroll cities left"
            className="w-8 h-8 rounded-lg bg-[#111A2E] border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            aria-label="Scroll cities right"
            className="w-8 h-8 rounded-lg bg-[#111A2E] border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex items-stretch gap-3 overflow-x-auto no-scrollbar pb-1"
      >
        {cities.map((city) => {
          const isSelected = city.id === selectedCityId;
          const isSaved = savedIds.has(city.id);
          const cached = weatherCache[city.id];

          return (
            <button
              key={city.id}
              type="button"
              onClick={() => onSelectCity(city)}
              aria-current={isSelected ? 'true' : undefined}
              className={`min-w-[205px] max-w-[220px] shrink-0 rounded-xl border p-3.5 text-left transition-all duration-150 hover:-translate-y-0.5 flex flex-col justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                isSelected
                  ? 'bg-[#172542] border-sky-400/60 text-white'
                  : 'bg-[#111A2E] border-slate-800 hover:border-slate-700 text-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {city.name}
                  </p>
                  <p className="text-xs text-slate-400 truncate mt-0.5">
                    {city.state} · {city.country}
                  </p>
                </div>
                {isSaved && (
                  <Bookmark
                    className="w-3.5 h-3.5 text-sky-400 fill-sky-400 shrink-0 mt-0.5"
                    aria-label="Saved"
                  />
                )}
              </div>

              {cached ? (
                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <WeatherIcon icon={cached.condition.icon} className="w-4 h-4 shrink-0" />
                    <span className="text-xs text-slate-300 truncate">
                      {cached.condition.label}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-white font-mono tabular-nums shrink-0">
                    {convertTempValue(cached.current.temperatureC, unit)}°{unit}
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs text-slate-400">
                  <span>View live forecast</span>
                  <span aria-hidden="true">→</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
