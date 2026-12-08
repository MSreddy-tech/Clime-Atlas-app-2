import { useState } from 'react';
import {
  Bookmark,
  Droplets,
  Gauge,
  RefreshCw,
  Sunrise,
  Wind,
} from 'lucide-react';
import type { CityLocation } from '../data/locations';
import {
  convertTempValue,
  formatTemp,
  formatTimeOnly,
  formatWindSpeed,
  getHeroBackdropInfo,
  type TempUnit,
  type WeatherData,
} from '../utils/weather';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherPanelProps {
  location: CityLocation;
  weather: WeatherData | null;
  unit: TempUnit;
  isLoading: boolean;
  error: string | null;
  isSaved: boolean;
  onToggleSave: (location: CityLocation) => void;
  onRetry: () => void;
}

export function CurrentWeatherPanel({
  location,
  weather,
  unit,
  isLoading,
  error,
  isSaved,
  onToggleSave,
  onRetry,
}: CurrentWeatherPanelProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (error) {
    return (
      <section
        aria-label="Current weather"
        className="bg-[#111A2E] border border-slate-800 rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-50 tracking-tight">
              {location.name}
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              {location.state} · {location.countryName}
            </p>
            <p className="text-sm text-red-400 mt-4 font-medium">
              Unable to load live weather data: {error}
            </p>
          </div>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Retry
          </button>
        </div>
      </section>
    );
  }

  if (isLoading && !weather) {
    return (
      <section
        aria-label="Loading current weather"
        className="bg-[#111A2E] border border-slate-800 rounded-2xl p-6 sm:p-8 animate-pulse"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-800/80">
          <div className="space-y-3">
            <div className="h-4 w-48 bg-slate-800 rounded" />
            <div className="h-10 w-64 bg-slate-800 rounded" />
            <div className="h-4 w-72 bg-slate-800/70 rounded" />
          </div>
          <div className="h-20 w-44 bg-slate-800 rounded-xl" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="space-y-2">
              <div className="h-3.5 w-20 bg-slate-800/70 rounded" />
              <div className="h-6 w-24 bg-slate-800 rounded" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!weather) {
    return null;
  }

  const today = weather.daily[0];
  const currentTemp = convertTempValue(weather.current.temperatureC, unit);
  const feelsLike = formatTemp(weather.current.apparentTemperatureC, unit);
  const highTemp = today ? formatTemp(today.tempMaxC, unit) : '--';
  const lowTemp = today ? formatTemp(today.tempMinC, unit) : '--';
  const observedTime = formatTimeOnly(weather.current.observedAtIso);
  const backdrop = getHeroBackdropInfo(weather.condition.tone, weather.current.isDay);

  return (
    <section
      aria-label="Current weather conditions"
      className={`relative rounded-2xl overflow-hidden border border-slate-800 bg-gradient-to-br ${backdrop.fallbackGradient}`}
      data-testid="current-weather-panel"
    >
      {!imgFailed && (
        <img
          src={backdrop.imageSrc}
          alt={backdrop.alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/75 to-slate-950/60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/30"
      />

      <div className="relative z-10 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-7 border-b border-white/10">
          <div className="space-y-2 min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-300 flex-wrap">
              <span className="font-medium text-sky-300">{weather.location.state}</span>
              <span aria-hidden="true">·</span>
              <span>{weather.location.countryName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-slate-400">
                {weather.location.lat.toFixed(2)}°, {weather.location.lon.toFixed(2)}°
              </span>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {weather.location.name}
              </h1>

              <button
                type="button"
                aria-pressed={isSaved}
                onClick={() => onToggleSave(weather.location)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                  isSaved
                    ? 'bg-sky-400/20 border-sky-400/50 text-sky-200 hover:bg-sky-400/30'
                    : 'bg-white/10 border-white/15 text-slate-200 hover:bg-white/15'
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${isSaved ? 'fill-sky-300 text-sky-300' : ''}`}
                  aria-hidden="true"
                />
                <span>{isSaved ? 'Saved' : 'Save city'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-300 pt-0.5 flex-wrap">
              <span>
                Observed at {observedTime} {weather.timezoneAbbreviation}
              </span>
              <span aria-hidden="true">·</span>
              <span>Feels like {feelsLike}</span>
            </div>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-900/70 border border-white/15 flex items-center justify-center shrink-0">
              <WeatherIcon icon={weather.condition.icon} className="w-9 h-9 sm:w-11 sm:h-11" />
            </div>
            <div>
              <span
                className="block text-5xl sm:text-6xl font-semibold tracking-tight text-white font-mono tabular-nums"
                data-testid="current-temp"
              >
                {currentTemp}°{unit}
              </span>
              <div className="flex items-center gap-2 text-sm text-slate-200 mt-1.5">
                <span className="font-semibold text-white">{weather.condition.label}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-slate-300">
                  H {highTemp} / L {lowTemp}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <Droplets className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
              <span>Humidity</span>
            </div>
            <p className="text-xl font-semibold text-white font-mono tabular-nums">
              {weather.current.humidity}%
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <Wind className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
              <span>Wind Speed</span>
            </div>
            <p className="text-xl font-semibold text-white font-mono tabular-nums">
              {formatWindSpeed(weather.current.windSpeedKmh, unit)}
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <Gauge className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
              <span>Pressure</span>
            </div>
            <p className="text-xl font-semibold text-white font-mono tabular-nums">
              {Math.round(weather.current.pressureHpa)} hPa
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <Sunrise className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span>Sunrise / Sunset</span>
            </div>
            <p className="text-sm font-medium text-white font-mono tabular-nums pt-1">
              {formatTimeOnly(today?.sunrise)} · {formatTimeOnly(today?.sunset)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
