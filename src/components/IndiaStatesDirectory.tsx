import { MapPin, X } from 'lucide-react';
import type { StateCityGroup } from '../utils/weather';

interface IndiaStatesDirectoryProps {
  states: StateCityGroup[];
  unionTerritories: StateCityGroup[];
  selectedState: string;
  onSelectState: (state: string) => void;
  onClose: () => void;
}

export function IndiaStatesDirectory({
  states,
  unionTerritories,
  selectedState,
  onSelectState,
  onClose,
}: IndiaStatesDirectoryProps) {
  return (
    <section
      aria-label="All 28 Indian States and 8 Union Territories"
      data-testid="india-states-directory"
      className="bg-[#111A2E] border border-slate-800 rounded-2xl overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">
            All 28 Indian States &amp; 8 Union Territories
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Select any state or territory to view its live weather and 5-day forecast
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Indian states directory"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Close</span>
        </button>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <div className="flex items-baseline justify-between mb-3">
            <h3 className="text-sm font-semibold text-white">
              States ({states.length})
            </h3>
            <span className="text-xs text-slate-400">Alphabetical A–Z</span>
          </div>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5"
            data-testid="india-28-states-grid"
          >
            {states.map((group) => {
              const isActive = selectedState === group.state;
              return (
                <button
                  key={group.state}
                  type="button"
                  onClick={() => onSelectState(group.state)}
                  aria-pressed={isActive}
                  className={`p-3 rounded-xl border text-left transition-all duration-150 flex items-start justify-between gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-400 ${
                    isActive
                      ? 'bg-sky-500/15 border-sky-400/60 text-white'
                      : 'bg-[#0B1120] border-slate-800 hover:border-slate-700 hover:bg-slate-900 text-slate-100'
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold truncate ${
                        isActive ? 'text-sky-200' : 'text-slate-100'
                      }`}
                    >
                      {group.state}
                    </p>
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      {group.cities.map((c) => c.name).join(' · ')}
                    </p>
                  </div>
                  <MapPin
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isActive ? 'text-sky-400' : 'text-slate-600'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-5 border-t border-slate-800">
          <div className="flex items-baseline justify-between mb-3">
            <h3 className="text-sm font-semibold text-white">
              Union Territories ({unionTerritories.length})
            </h3>
          </div>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5"
            data-testid="india-ut-grid"
          >
            {unionTerritories.map((group) => {
              const isActive = selectedState === group.state;
              return (
                <button
                  key={group.state}
                  type="button"
                  onClick={() => onSelectState(group.state)}
                  aria-pressed={isActive}
                  className={`p-3 rounded-xl border text-left transition-all duration-150 flex items-start justify-between gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-400 ${
                    isActive
                      ? 'bg-sky-500/15 border-sky-400/60 text-white'
                      : 'bg-[#0B1120] border-slate-800 hover:border-slate-700 hover:bg-slate-900 text-slate-100'
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold truncate ${
                        isActive ? 'text-sky-200' : 'text-slate-100'
                      }`}
                    >
                      {group.state}
                    </p>
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      {group.cities.map((c) => c.name).join(' · ')}
                    </p>
                  </div>
                  <MapPin
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isActive ? 'text-sky-400' : 'text-slate-600'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
