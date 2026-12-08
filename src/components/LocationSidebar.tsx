import { useState } from 'react';
import { ChevronDown, MapPin, Search, X } from 'lucide-react';
import {
  COUNTRY_META,
  type CityLocation,
  type CountryCode,
} from '../data/locations';

interface LocationSidebarProps {
  country: CountryCode;
  onCountryChange: (country: CountryCode) => void;
  states: string[];
  selectedState: string;
  onStateChange: (state: string) => void;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  cities: CityLocation[];
  remoteCities: CityLocation[];
  isSearchingRemote: boolean;
  selectedCityId: string;
  onSelectCity: (city: CityLocation) => void;
  onOpenIndiaStates?: () => void;
}

const COUNTRY_TABS: CountryCode[] = ['IN', 'GB', 'US'];

export function LocationSidebar({
  country,
  onCountryChange,
  states,
  selectedState,
  onStateChange,
  searchQuery,
  onSearchQueryChange,
  cities,
  remoteCities,
  isSearchingRemote,
  selectedCityId,
  onSelectCity,
  onOpenIndiaStates,
}: LocationSidebarProps) {
  const [mobileListOpen, setMobileListOpen] = useState(false);
  const meta = COUNTRY_META[country];
  const mergedRemote = remoteCities.filter(
    (rc) =>
      !cities.some(
        (c) =>
          c.name.toLowerCase() === rc.name.toLowerCase() &&
          c.state.toLowerCase() === rc.state.toLowerCase(),
      ),
  );

  const allRegionsLabel =
    country === 'IN'
      ? `All States & UTs (${states.length})`
      : country === 'GB'
        ? `All Nations (${states.length})`
        : `All States (${states.length})`;

  const isListVisibleOnMobile = mobileListOpen || searchQuery.trim().length > 0;

  return (
    <aside
      aria-label="Location directory"
      className="bg-[#111A2E] border border-slate-800 rounded-2xl flex flex-col overflow-hidden"
    >
      <div className="p-4 border-b border-slate-800 space-y-3.5">
        <div>
          <span className="block text-xs font-medium text-slate-400 mb-2">
            Country
          </span>
          <div
            role="group"
            aria-label="Select country"
            className="grid grid-cols-3 gap-1 p-1 bg-[#0B1120] border border-slate-800 rounded-xl"
          >
            {COUNTRY_TABS.map((code) => {
              const active = country === code;
              const label = COUNTRY_META[code].shortLabel;
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onCountryChange(code)}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-400 ${
                    active
                      ? 'bg-sky-400 text-slate-950'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label
              htmlFor="region-select"
              className="block text-xs font-medium text-slate-400"
            >
              {meta.regionLabel}
            </label>
            {country === 'IN' && onOpenIndiaStates && (
              <button
                type="button"
                onClick={onOpenIndiaStates}
                className="text-xs font-semibold text-sky-400 hover:text-sky-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                View all 28 states
              </button>
            )}
          </div>
          <select
            id="region-select"
            value={selectedState}
            onChange={(e) => onStateChange(e.target.value)}
            className="w-full h-10 px-3 text-sm bg-[#0B1120] border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
          >
            <option value="ALL">{allRegionsLabel}</option>
            {states.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="city-search"
            className="block text-xs font-medium text-slate-400 mb-1.5"
          >
            Search city or state
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="city-search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder={`Search in ${meta.name}...`}
              className="w-full h-10 pl-9 pr-9 text-sm bg-[#0B1120] border border-slate-700 rounded-lg text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => onSearchQueryChange('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white rounded cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 border-b border-slate-800 bg-[#0D1526] flex items-center justify-between gap-2 text-xs text-slate-400">
        <span>
          {cities.length} {cities.length === 1 ? 'city' : 'cities'} in {meta.name}
        </span>
        <div className="flex items-center gap-3">
          {selectedState !== 'ALL' && (
            <button
              type="button"
              onClick={() => onStateChange('ALL')}
              className="text-sky-400 hover:text-sky-300 font-medium cursor-pointer whitespace-nowrap shrink-0"
            >
              Show all
            </button>
          )}
          <button
            type="button"
            aria-expanded={isListVisibleOnMobile}
            onClick={() => setMobileListOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-1 text-slate-200 font-medium cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{isListVisibleOnMobile ? 'Hide cities' : 'Browse cities'}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${
                isListVisibleOnMobile ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      <div
        className={`${
          isListVisibleOnMobile ? 'block' : 'hidden lg:block'
        } divide-y divide-slate-800/80 max-h-[300px] lg:max-h-[560px] overflow-y-auto`}
        data-testid="city-list"
      >
        {cities.map((city) => {
          const isSelected = city.id === selectedCityId;
          return (
            <button
              key={city.id}
              type="button"
              onClick={() => onSelectCity(city)}
              aria-current={isSelected ? 'true' : undefined}
              className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-400 ${
                isSelected
                  ? 'bg-sky-500/15 text-white'
                  : 'bg-transparent hover:bg-slate-800/50 text-slate-200'
              }`}
            >
              <div className="min-w-0">
                <span
                  className={`text-sm block truncate ${
                    isSelected ? 'font-semibold text-sky-200' : 'font-medium text-slate-100'
                  }`}
                >
                  {city.name}
                </span>
                <p className="text-xs text-slate-400 truncate mt-0.5">
                  {city.state}
                </p>
              </div>
              <MapPin
                className={`w-4 h-4 shrink-0 ${
                  isSelected ? 'text-sky-400' : 'text-slate-600'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}

        {mergedRemote.length > 0 && (
          <div className="bg-[#0D1526] px-4 py-2 text-xs font-medium text-slate-400">
            More matches in {meta.name}
          </div>
        )}

        {mergedRemote.map((city) => {
          const isSelected = city.id === selectedCityId;
          return (
            <button
              key={city.id}
              type="button"
              onClick={() => onSelectCity(city)}
              aria-current={isSelected ? 'true' : undefined}
              className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                isSelected ? 'bg-sky-500/15' : 'bg-transparent hover:bg-slate-800/50'
              }`}
            >
              <div className="min-w-0">
                <span className="text-sm font-medium text-slate-100 block truncate">
                  {city.name}
                </span>
                <p className="text-xs text-slate-400 truncate mt-0.5">
                  {city.state}
                </p>
              </div>
              <MapPin
                className={`w-4 h-4 shrink-0 ${
                  isSelected ? 'text-sky-400' : 'text-slate-600'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}

        {cities.length === 0 && mergedRemote.length === 0 && (
          <div className="px-4 py-10 text-center space-y-2">
            <p className="text-sm font-medium text-slate-200">
              {isSearchingRemote
                ? `Searching cities in ${meta.name}...`
                : 'No matching cities found'}
            </p>
            <p className="text-xs text-slate-400">
              Try a different city or select another state.
            </p>
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchQueryChange('');
                  onStateChange('ALL');
                }}
                className="mt-2 px-3 py-1.5 text-xs font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-md transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
