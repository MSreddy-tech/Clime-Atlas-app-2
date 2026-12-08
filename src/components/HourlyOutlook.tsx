import { useState } from 'react';
import {
  buildHourlyCurveData,
  convertTempValue,
  describeWmoCode,
  type HourlyPoint,
  type TempUnit,
} from '../utils/weather';
import { WeatherIcon } from './WeatherIcon';

interface HourlyOutlookProps {
  hourly: HourlyPoint[];
  unit: TempUnit;
}

export function HourlyOutlook({ hourly, unit }: HourlyOutlookProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (hourly.length === 0) {
    return null;
  }

  const safeIndex = activeIndex < hourly.length ? activeIndex : 0;
  const activeSlot = hourly[safeIndex];
  const activeCondition = describeWmoCode(activeSlot.weatherCode, true);
  const width = 760;
  const height = 116;
  const curve = buildHourlyCurveData(hourly, unit, width, height);

  return (
    <section
      aria-label="Next 24 hours outlook"
      className="bg-[#111A2E] border border-slate-800 rounded-2xl overflow-hidden"
      data-testid="hourly-outlook"
    >
      <div className="px-6 py-4 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-white">24-Hour Temperature Curve</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Select any interval to inspect projected temperature and rain chance
          </p>
        </div>
        <div
          aria-live="polite"
          className="text-xs font-mono tabular-nums text-sky-300 whitespace-nowrap shrink-0"
        >
          {activeSlot.hourLabel} · {convertTempValue(activeSlot.temperatureC, unit)}°{unit} ·{' '}
          {activeCondition.label} · {activeSlot.precipitationProbability}% rain
        </div>
      </div>

      <div className="px-4 sm:px-6 pt-4 pb-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-28 overflow-visible"
          role="img"
          aria-label="24-hour temperature trend chart"
        >
          <defs>
            <linearGradient id="hourlyAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          <path d={curve.areaPath} fill="url(#hourlyAreaFill)" />
          <path
            d={curve.linePath}
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {curve.nodes.map((node, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <g key={node.point.timeIso}>
                <text
                  x={node.x}
                  y={node.y - 10}
                  textAnchor="middle"
                  className={`text-[12px] font-mono tabular-nums ${
                    isSelected ? 'fill-white font-semibold' : 'fill-slate-300'
                  }`}
                >
                  {node.tempDisplay}°
                </text>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isSelected ? 5.5 : 3.5}
                  className={
                    isSelected
                      ? 'fill-amber-400 stroke-slate-950 stroke-2'
                      : 'fill-sky-400 stroke-[#111A2E] stroke-2'
                  }
                />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-8 border-t border-slate-800/80 divide-x divide-y sm:divide-y-0 divide-slate-800/80">
        {hourly.map((slot, idx) => {
          const condition = describeWmoCode(slot.weatherCode, true);
          const tempVal = convertTempValue(slot.temperatureC, unit);
          const isSelected = idx === safeIndex;

          return (
            <button
              key={slot.timeIso}
              type="button"
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
              aria-pressed={isSelected}
              className={`px-2 py-3.5 flex flex-col items-center justify-between gap-2 text-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-400 ${
                isSelected
                  ? 'bg-sky-500/12 text-white'
                  : 'bg-transparent hover:bg-slate-800/40 text-slate-300'
              }`}
            >
              <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                {slot.hourLabel}
              </span>
              <WeatherIcon icon={condition.icon} className="w-5 h-5" />
              <span className="text-sm font-semibold text-white font-mono tabular-nums">
                {tempVal}°{unit}
              </span>
              <span className="text-[11px] text-slate-400 font-mono tabular-nums whitespace-nowrap">
                {slot.precipitationProbability}% rain
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
