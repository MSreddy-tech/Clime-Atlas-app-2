import { useCallback, useEffect, useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import {
  COUNTRY_META,
  LOCATIONS,
  getDefaultCityForCountry,
  type CityLocation,
  type CountryCode,
} from './data/locations';
import {
  fetchWeatherForLocation,
  filterLocations,
  getIndiaStatesSummary,
  getStatesForCountry,
  searchRemoteLocations,
  type TempUnit,
  type WeatherData,
} from './utils/weather';
import { LocationSidebar } from './components/LocationSidebar';
import { CurrentWeatherPanel } from './components/CurrentWeatherPanel';
import { FiveDayForecast } from './components/FiveDayForecast';
import { HourlyOutlook } from './components/HourlyOutlook';
import { IndiaStatesDirectory } from './components/IndiaStatesDirectory';
import { CitySpotlightRail } from './components/CitySpotlightRail';

const FEATURED_CITY_IDS = [
  'in-dl-newdelhi',
  'in-mh-mumbai',
  'in-tg-hyderabad',
  'in-ap-visakhapatnam',
  'in-ka-bengaluru',
  'in-tn-chennai',
  'gb-eng-london',
  'gb-sct-edinburgh',
  'us-ny-nyc',
  'us-ca-sanfrancisco',
];

const SAVED_CITIES_STORAGE_KEY = 'clime_atlas_saved_cities_v1';

function loadInitialSavedCities(): CityLocation[] {
  try {
    const raw = window.localStorage.getItem(SAVED_CITIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CityLocation[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [country, setCountry] = useState<CountryCode>('IN');
  const [selectedState, setSelectedState] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<CityLocation>(() =>
    getDefaultCityForCountry('IN'),
  );
  const [unit, setUnit] = useState<TempUnit>('C');
  const [showIndiaStates, setShowIndiaStates] = useState<boolean>(false);

  const [savedCities, setSavedCities] = useState<CityLocation[]>(loadInitialSavedCities);
  const [weatherCache, setWeatherCache] = useState<Record<string, WeatherData>>({});
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<number>(0);

  const [remoteCities, setRemoteCities] = useState<CityLocation[]>([]);
  const [isSearchingRemote, setIsSearchingRemote] = useState<boolean>(false);

  const statesForCountry = useMemo(
    () => getStatesForCountry(LOCATIONS, country),
    [country],
  );

  const indiaSummary = useMemo(() => getIndiaStatesSummary(LOCATIONS), []);

  const filteredCities = useMemo(
    () =>
      filterLocations(LOCATIONS, {
        country,
        state: selectedState,
        query: searchQuery,
      }),
    [country, selectedState, searchQuery],
  );

  const savedCityIds = useMemo(
    () => new Set(savedCities.map((c) => c.id)),
    [savedCities],
  );

  const spotlightCities = useMemo(() => {
    const featured = FEATURED_CITY_IDS.map((id) =>
      LOCATIONS.find((loc) => loc.id === id),
    ).filter((loc): loc is CityLocation => Boolean(loc));

    const combined: CityLocation[] = [];
    const seen = new Set<string>();

    for (const item of [...savedCities, selectedCity, ...featured]) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        combined.push(item);
      }
    }
    return combined;
  }, [savedCities, selectedCity]);

  const handleToggleSaveCity = useCallback((city: CityLocation) => {
    setSavedCities((prev) => {
      const exists = prev.some((c) => c.id === city.id);
      const next = exists ? prev.filter((c) => c.id !== city.id) : [city, ...prev];
      try {
        window.localStorage.setItem(SAVED_CITIES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  const handleCountryChange = useCallback((nextCountry: CountryCode) => {
    setCountry(nextCountry);
    setSelectedState('ALL');
    setSearchQuery('');
    setRemoteCities([]);
    setSelectedCity(getDefaultCityForCountry(nextCountry));
    if (nextCountry !== 'IN') {
      setShowIndiaStates(false);
    }
  }, []);

  const handleOpenIndiaStates = useCallback(() => {
    setCountry('IN');
    setSearchQuery('');
    setRemoteCities([]);
    setShowIndiaStates(true);
  }, []);

  const handleStateChange = useCallback(
    (nextState: string) => {
      setSelectedState(nextState);
      if (nextState !== 'ALL') {
        const firstInState = LOCATIONS.find(
          (loc) => loc.country === country && loc.state === nextState,
        );
        if (firstInState) {
          setSelectedCity(firstInState);
        }
      }
    },
    [country],
  );

  const handlePickIndianStateFromGrid = useCallback((stateName: string) => {
    setCountry('IN');
    setSelectedState(stateName);
    setSearchQuery('');
    const firstInState = LOCATIONS.find(
      (loc) => loc.country === 'IN' && loc.state === stateName,
    );
    if (firstInState) {
      setSelectedCity(firstInState);
    }
    setShowIndiaStates(false);
  }, []);

  const handleSelectCityAny = useCallback((city: CityLocation) => {
    setCountry(city.country);
    setSelectedState('ALL');
    setSelectedCity(city);
    setShowIndiaStates(false);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    fetchWeatherForLocation(selectedCity, controller.signal)
      .then((data) => {
        setWeather(data);
        setWeatherCache((prev) => ({ ...prev, [selectedCity.id]: data }));
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message =
          err instanceof Error ? err.message : 'Network error while fetching forecast';
        setError(message);
        setIsLoading(false);
      });

    return () => controller.abort();
  }, [selectedCity, refreshToken]);

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (trimmed.length < 2) {
      setRemoteCities([]);
      setIsSearchingRemote(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setIsSearchingRemote(true);
      searchRemoteLocations(trimmed, country, controller.signal)
        .then((results) => {
          if (!controller.signal.aborted) {
            setRemoteCities(results);
            setIsSearchingRemote(false);
          }
        })
        .catch(() => {
          if (!controller.signal.aborted) {
            setIsSearchingRemote(false);
          }
        });
    }, 260);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery, country]);

  const handleRefresh = () => {
    setRefreshToken((n) => n + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1120] text-slate-100">
      <header className="bg-[#0E1629]/95 backdrop-blur-md border-b border-slate-800/90 sticky top-0 z-30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 font-display"
          >
            Clime Atlas
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
          >
            <button
              type="button"
              onClick={handleOpenIndiaStates}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                country === 'IN' ? 'text-sky-400 font-semibold' : ''
              }`}
            >
              India States
            </button>
            <button
              type="button"
              onClick={() => handleCountryChange('GB')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                country === 'GB' ? 'text-sky-400 font-semibold' : ''
              }`}
            >
              United Kingdom
            </button>
            <button
              type="button"
              onClick={() => handleCountryChange('US')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                country === 'US' ? 'text-sky-400 font-semibold' : ''
              }`}
            >
              United States
            </button>
            <a
              href="#five-day-forecast"
              onClick={() => setShowIndiaStates(false)}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              5-Day Forecast
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleRefresh}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              Refresh
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="text-sm text-slate-400 flex items-center gap-2 flex-wrap">
            <span>{COUNTRY_META[country].name}</span>
            <span aria-hidden="true">/</span>
            <span>{selectedCity.state}</span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-white">{selectedCity.name}</span>
          </div>

          <div
            role="group"
            aria-label="Temperature unit"
            className="inline-flex items-center gap-1 p-1 bg-[#111A2E] border border-slate-800 rounded-xl self-start sm:self-auto"
          >
            <button
              type="button"
              aria-pressed={unit === 'C'}
              onClick={() => setUnit('C')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                unit === 'C'
                  ? 'bg-sky-400 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Celsius (°C)
            </button>
            <button
              type="button"
              aria-pressed={unit === 'F'}
              onClick={() => setUnit('F')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                unit === 'F'
                  ? 'bg-sky-400 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Fahrenheit (°F)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[330px_1fr] gap-6 items-start">
          <LocationSidebar
            country={country}
            onCountryChange={handleCountryChange}
            states={statesForCountry}
            selectedState={selectedState}
            onStateChange={handleStateChange}
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            cities={filteredCities}
            remoteCities={remoteCities}
            isSearchingRemote={isSearchingRemote}
            selectedCityId={selectedCity.id}
            onSelectCity={(city) => {
              setSelectedCity(city);
              setShowIndiaStates(false);
            }}
            onOpenIndiaStates={handleOpenIndiaStates}
          />

          <div className="space-y-6 min-w-0">
            {showIndiaStates && (
              <IndiaStatesDirectory
                states={indiaSummary.states}
                unionTerritories={indiaSummary.unionTerritories}
                selectedState={selectedState}
                onSelectState={handlePickIndianStateFromGrid}
                onClose={() => setShowIndiaStates(false)}
              />
            )}

            <CurrentWeatherPanel
              location={selectedCity}
              weather={weather}
              unit={unit}
              isLoading={isLoading}
              error={error}
              isSaved={savedCityIds.has(selectedCity.id)}
              onToggleSave={handleToggleSaveCity}
              onRetry={handleRefresh}
            />

            <CitySpotlightRail
              cities={spotlightCities}
              savedIds={savedCityIds}
              selectedCityId={selectedCity.id}
              weatherCache={weatherCache}
              unit={unit}
              onSelectCity={handleSelectCityAny}
            />

            <HourlyOutlook hourly={weather?.hourly ?? []} unit={unit} />

            <FiveDayForecast
              daily={weather?.daily ?? []}
              unit={unit}
              isLoading={isLoading}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800/90 bg-[#0E1629] mt-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>Clime Atlas · Real-time weather for all Indian states, the UK, and the US</span>
          <span>Live meteorological data via Open-Meteo</span>
        </div>
      </footer>
    </div>
  );
}
