import { useState } from 'react';
import { ChevronDown, Droplets, Sunrise, Sunset, Wind } from 'lucide-react';
import {
  convertTempValue,
  formatTimeOnly,
  formatWindSpeed,
  type DailyForecast,
  type TempUnit,
} from '../utils/weather';
import { WeatherIcon } from './WeatherIcon';

interface FiveDayForecastProps {
  daily: DailyForecast[];
  unit: TempUnit;
  isLoading: boolean;
}

export function FiveDayForecast({ daily, unit, isLoading }: FiveDayForecastProps) {
  const [expandedDate, setExpandedDate] = useState<string | null>(null);

  if (isLoading && daily.length === 0) {
    return (
      <section
        id="five-day-forecast"
        aria-label="5-Day Forecast"
        className="bg-[#111A2E] border border-slate-800 rounded-2xl p-6 animate-pulse"
      >
        <div className="h-5 w-40 bg-slate-800 rounded mb-5" />
        <div className="space-y-3">
          {[0, 1, 2, 3, 4].map((idx) => (
            <div key={idx} className="h-14 bg-slate-800/70 rounded-xl" />
          ))}
        </div>
      </section>
    );
  }

  if (daily.length === 0) {
    return null;
  }

  const minOverall = Math.min(...daily.map((d) => d.tempMinC));
  const maxOverall = Math.max(...daily.map((d) => d.tempMaxC));
  const span = Math.max(1, maxOverall - minOverall);

  return (
    <section
      id="five-day-forecast"
      aria-label="5-Day Weather Forecast"
      className="bg-[#111A2E] border border-slate-800 rounded-2xl overflow-hidden"
      data-testid="five-day-forecast"
    >
      <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">5-Day Forecast</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Click any day to inspect sunrise, sunset, and wind outlook
          </p>
        </div>
        <span className="text-xs font-mono text-slate-400 tabular-nums whitespace-nowrap shrink-0">
          {daily[0].shortDate} – {daily[daily.length - 1].shortDate}
        </span>
      </div>

      <div className="divide-y divide-slate-800/80">
        {daily.map((day) => {
          const leftPct = ((day.tempMinC - minOverall) / span) * 100;
          const widthPct = Math.max(8, ((day.tempMaxC - day.tempMinC) / span) * 100);
          const lowVal = convertTempValue(day.tempMinC, unit);
          const highVal = convertTempValue(day.tempMaxC, unit);
          const isExpanded = expandedDate === day.date;

          return (
            <div key={day.date} data-testid="forecast-day-row">
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() =>
                  setExpandedDate((curr) => (curr === day.date ? null : day.date))
                }
                className={`w-full px-6 py-4 grid grid-cols-1 sm:grid-cols-[110px_1fr_148px_200px_24px] items-center gap-3 sm:gap-4 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-400 ${
                  isExpanded ? 'bg-slate-800/45' : 'hover:bg-slate-800/30'
                }`}
              >
                <div className="flex sm:block items-baseline justify-between">
                  <p className="text-sm font-semibold text-white">{day.dayName}</p>
                  <p className="text-xs text-slate-400 font-mono tabular-nums">
                    {day.shortDate}
                  </p>
                </div>

                <div className="flex items-center gap-3 min-w-0">
                  <WeatherIcon icon={day.condition.icon} className="w-6 h-6 shrink-0" />
                  <span className="text-sm text-slate-200 font-medium truncate">
                    {day.condition.label}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-xs text-slate-300 font-mono tabular-nums whitespace-nowrap">
                  <span
                    className="inline-flex items-center gap-1 whitespace-nowrap"
                    title="Precipitation chance"
                  >
                    <Droplets className="w-3.5 h-3.5 text-sky-400 shrink-0" aria-hidden="true" />
                    {day.precipitationProbabilityMax}%
                  </span>
                  <span
                    className="inline-flex items-center gap-1 whitespace-nowrap"
                    title="Max wind"
                  >
                    <Wind className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                    {formatWindSpeed(day.windSpeedMaxKmh, unit)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-10 text-right text-sm font-mono tabular-nums text-slate-400">
                    {lowVal}°
                  </span>
                  <div className="flex-1 h-2 bg-slate-800 rounded-full relative overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-amber-400"
                      style={{
                        left: `${leftPct}%`,
                        width: `${Math.min(100 - leftPct, widthPct)}%`,
                      }}
                    />
                  </div>
                  <span className="w-10 text-left text-sm font-semibold font-mono tabular-nums text-white">
                    {highVal}°
                  </span>
                </div>

                <ChevronDown
                  className={`hidden sm:block w-4 h-4 text-slate-400 transition-transform ${
                    isExpanded ? 'rotate-180 text-sky-400' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isExpanded && (
                <div className="px-6 py-3.5 bg-slate-900/60 border-t border-slate-800/80 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-slate-300 font-mono tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <Sunrise className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                    Sunrise: {formatTimeOnly(day.sunrise)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Sunset className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                    Sunset: {formatTimeOnly(day.sunset)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Wind className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                    Peak Wind: {formatWindSpeed(day.windSpeedMaxKmh, unit)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                    Rain Probability: {day.precipitationProbabilityMax}%
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
