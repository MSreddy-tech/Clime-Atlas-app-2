import { type CityLocation, type CountryCode } from '../data/locations';

export type TempUnit = 'C' | 'F';

export type WeatherIconType =
  | 'sun'
  | 'moon'
  | 'partly-cloudy'
  | 'cloud'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'thunder';

export interface WeatherConditionInfo {
  label: string;
  icon: WeatherIconType;
  tone: 'clear' | 'cloudy' | 'rain' | 'storm' | 'snow';
}

export interface CurrentWeather {
  temperatureC: number;
  apparentTemperatureC: number;
  humidity: number;
  windSpeedKmh: number;
  pressureHpa: number;
  precipitationMm: number;
  weatherCode: number;
  isDay: boolean;
  observedAtIso: string;
}

export interface DailyForecast {
  date: string;
  dayName: string;
  shortDate: string;
  weatherCode: number;
  condition: WeatherConditionInfo;
  tempMaxC: number;
  tempMinC: number;
  precipitationProbabilityMax: number;
  windSpeedMaxKmh: number;
  sunrise: string;
  sunset: string;
}

export interface HourlyPoint {
  timeIso: string;
  hourLabel: string;
  temperatureC: number;
  weatherCode: number;
  precipitationProbability: number;
}

export interface WeatherData {
  location: CityLocation;
  timezone: string;
  timezoneAbbreviation: string;
  fetchedAtIso: string;
  current: CurrentWeather;
  condition: WeatherConditionInfo;
  daily: DailyForecast[];
  hourly: HourlyPoint[];
}

export interface OpenMeteoResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  timezone_abbreviation: string;
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    is_day: number;
    precipitation: number;
    weather_code: number;
    surface_pressure: number;
    wind_speed_10m: number;
  };
  hourly?: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
    precipitation_probability?: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max?: number[];
    wind_speed_10m_max?: number[];
    sunrise?: string[];
    sunset?: string[];
  };
}

export function celsiusToFahrenheit(c: number): number {
  return (c * 9) / 5 + 32;
}

export function convertTempValue(tempC: number, unit: TempUnit): number {
  const raw = unit === 'F' ? celsiusToFahrenheit(tempC) : tempC;
  return Math.round(raw);
}

export function formatTemp(tempC: number, unit: TempUnit): string {
  return `${convertTempValue(tempC, unit)}°${unit}`;
}

export function formatWindSpeed(kmh: number, unit: TempUnit): string {
  if (unit === 'F') {
    const mph = Math.round(kmh * 0.621371);
    return `${mph} mph`;
  }
  return `${Math.round(kmh)} km/h`;
}

export function describeWmoCode(code: number, isDay = true): WeatherConditionInfo {
  if (code === 0) {
    return { label: isDay ? 'Clear Sky' : 'Clear Night', icon: isDay ? 'sun' : 'moon', tone: 'clear' };
  }
  if (code === 1) {
    return { label: 'Mainly Clear', icon: 'partly-cloudy', tone: 'clear' };
  }
  if (code === 2) {
    return { label: 'Partly Cloudy', icon: 'partly-cloudy', tone: 'cloudy' };
  }
  if (code === 3) {
    return { label: 'Overcast', icon: 'cloud', tone: 'cloudy' };
  }
  if (code === 45 || code === 48) {
    return { label: 'Fog & Mist', icon: 'fog', tone: 'cloudy' };
  }
  if (code >= 51 && code <= 57) {
    return { label: 'Light Drizzle', icon: 'drizzle', tone: 'rain' };
  }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    if (code === 65 || code === 82) {
      return { label: 'Heavy Rain', icon: 'rain', tone: 'rain' };
    }
    return { label: 'Rain Showers', icon: 'rain', tone: 'rain' };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { label: 'Snowfall', icon: 'snow', tone: 'snow' };
  }
  if (code >= 95 && code <= 99) {
    return { label: 'Thunderstorm', icon: 'thunder', tone: 'storm' };
  }
  return { label: 'Cloudy', icon: 'cloud', tone: 'cloudy' };
}

export function getStatesForCountry(locations: CityLocation[], country: CountryCode): string[] {
  const unique = new Set<string>();
  for (const loc of locations) {
    if (loc.country === country) {
      unique.add(loc.state);
    }
  }
  return Array.from(unique).sort((a, b) => a.localeCompare(b));
}

export interface StateCityGroup {
  state: string;
  cities: CityLocation[];
}

export function getIndiaStatesSummary(locations: CityLocation[]): {
  states: StateCityGroup[];
  unionTerritories: StateCityGroup[];
} {
  const stateMap = new Map<string, CityLocation[]>();
  const utMap = new Map<string, CityLocation[]>();

  for (const loc of locations) {
    if (loc.country !== 'IN') continue;
    const target = loc.stateType === 'Union Territory' ? utMap : stateMap;
    const existing = target.get(loc.state);
    if (existing) {
      existing.push(loc);
    } else {
      target.set(loc.state, [loc]);
    }
  }

  const toSortedGroups = (map: Map<string, CityLocation[]>): StateCityGroup[] =>
    Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([state, cities]) => ({ state, cities }));

  return {
    states: toSortedGroups(stateMap),
    unionTerritories: toSortedGroups(utMap),
  };
}

export function filterLocations(
  locations: CityLocation[],
  options: {
    country: CountryCode;
    state: string;
    query: string;
  },
): CityLocation[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  return locations.filter((loc) => {
    if (loc.country !== options.country) {
      return false;
    }
    if (options.state !== 'ALL' && loc.state !== options.state) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      loc.name.toLowerCase().includes(normalizedQuery) ||
      loc.state.toLowerCase().includes(normalizedQuery)
    );
  });
}

function formatDayAndShortDate(isoDate: string, index: number): { dayName: string; shortDate: string } {
  const [year, month, day] = isoDate.split('-').map(Number);
  const utcDate = new Date(Date.UTC(year, (month || 1) - 1, day || 1));

  const shortDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(utcDate);

  if (index === 0) {
    return { dayName: 'Today', shortDate };
  }

  const dayName = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    timeZone: 'UTC',
  }).format(utcDate);

  return { dayName, shortDate };
}

function formatHourLabel(timeIso: string): string {
  const parts = timeIso.split('T');
  const hhmm = parts[1] ?? '00:00';
  const [hourStr] = hhmm.split(':');
  const hour = Number(hourStr);
  if (Number.isNaN(hour)) return hhmm;
  const period = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12} ${period}`;
}

export function formatTimeOnly(isoDateTime: string | undefined): string {
  if (!isoDateTime) return '--';
  const timePart = isoDateTime.split('T')[1];
  if (!timePart) return '--';
  const [hStr, mStr] = timePart.split(':');
  const hour = Number(hStr);
  const minute = mStr ?? '00';
  if (Number.isNaN(hour)) return timePart;
  const period = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}:${minute} ${period}`;
}

export function transformOpenMeteoResponse(
  raw: OpenMeteoResponse,
  location: CityLocation,
): WeatherData {
  const isDay = raw.current.is_day === 1;
  const currentCondition = describeWmoCode(raw.current.weather_code, isDay);

  const dailyCount = Math.min(5, raw.daily.time.length);
  const daily: DailyForecast[] = [];

  for (let i = 0; i < dailyCount; i += 1) {
    const dateStr = raw.daily.time[i];
    const { dayName, shortDate } = formatDayAndShortDate(dateStr, i);
    const code = raw.daily.weather_code[i] ?? 0;

    daily.push({
      date: dateStr,
      dayName,
      shortDate,
      weatherCode: code,
      condition: describeWmoCode(code, true),
      tempMaxC: raw.daily.temperature_2m_max[i] ?? raw.current.temperature_2m,
      tempMinC: raw.daily.temperature_2m_min[i] ?? raw.current.temperature_2m,
      precipitationProbabilityMax: raw.daily.precipitation_probability_max?.[i] ?? 0,
      windSpeedMaxKmh: raw.daily.wind_speed_10m_max?.[i] ?? raw.current.wind_speed_10m,
      sunrise: raw.daily.sunrise?.[i] ?? '',
      sunset: raw.daily.sunset?.[i] ?? '',
    });
  }

  const hourly: HourlyPoint[] = [];
  if (raw.hourly && raw.hourly.time.length > 0) {
    const currentPrefix = raw.current.time.slice(0, 13);
    let startIdx = raw.hourly.time.findIndex((t) => t.startsWith(currentPrefix));
    if (startIdx < 0) startIdx = 0;

    for (let offset = 0; offset < 24 && startIdx + offset < raw.hourly.time.length; offset += 3) {
      const idx = startIdx + offset;
      hourly.push({
        timeIso: raw.hourly.time[idx],
        hourLabel: offset === 0 ? 'Now' : formatHourLabel(raw.hourly.time[idx]),
        temperatureC: raw.hourly.temperature_2m[idx],
        weatherCode: raw.hourly.weather_code[idx] ?? 0,
        precipitationProbability: raw.hourly.precipitation_probability?.[idx] ?? 0,
      });
    }
  }

  return {
    location,
    timezone: raw.timezone,
    timezoneAbbreviation: raw.timezone_abbreviation,
    fetchedAtIso: raw.current.time,
    current: {
      temperatureC: raw.current.temperature_2m,
      apparentTemperatureC: raw.current.apparent_temperature,
      humidity: raw.current.relative_humidity_2m,
      windSpeedKmh: raw.current.wind_speed_10m,
      pressureHpa: raw.current.surface_pressure,
      precipitationMm: raw.current.precipitation,
      weatherCode: raw.current.weather_code,
      isDay,
      observedAtIso: raw.current.time,
    },
    condition: currentCondition,
    daily,
    hourly,
  };
}

export async function fetchWeatherForLocation(
  location: CityLocation,
  signal?: AbortSignal,
): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(location.lat),
    longitude: String(location.lon),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'surface_pressure',
      'wind_speed_10m',
    ].join(','),
    hourly: 'temperature_2m,weather_code,precipitation_probability',
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_probability_max',
      'wind_speed_10m_max',
      'sunrise',
      'sunset',
    ].join(','),
    timezone: 'auto',
    forecast_days: '5',
  });

  const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Weather service returned status ${response.status}`);
  }

  const raw = (await response.json()) as OpenMeteoResponse;
  return transformOpenMeteoResponse(raw, location);
}

interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country_code?: string;
  country?: string;
  admin1?: string;
  feature_code?: string;
}

export async function searchRemoteLocations(
  query: string,
  country: CountryCode,
  signal?: AbortSignal,
): Promise<CityLocation[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) {
    return [];
  }

  const params = new URLSearchParams({
    name: trimmed,
    count: '15',
    language: 'en',
    format: 'json',
    countryCode: country,
  });

  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?${params.toString()}`,
    { signal },
  );

  if (!response.ok) {
    return [];
  }

  const payload = (await response.json()) as { results?: GeocodingResult[] };
  if (!payload.results) {
    return [];
  }

  const countryNameMap: Record<CountryCode, string> = {
    IN: 'India',
    GB: 'United Kingdom',
    US: 'United States',
  };
  const qLower = trimmed.toLowerCase();

  return payload.results
    .filter(
      (item) =>
        item.country_code === country &&
        item.name.toLowerCase().includes(qLower) &&
        (!item.feature_code || item.feature_code.startsWith('PPL')),
    )
    .slice(0, 6)
    .map((item) => ({
      id: `geo-${item.id}`,
      name: item.name,
      state: item.admin1 || countryNameMap[country],
      country,
      countryName: countryNameMap[country],
      lat: item.latitude,
      lon: item.longitude,
    }));
}

export interface HeroBackdropInfo {
  imageSrc: string;
  alt: string;
  fallbackGradient: string;
}

export function getHeroBackdropInfo(
  tone: WeatherConditionInfo['tone'],
  isDay: boolean,
): HeroBackdropInfo {
  if (tone === 'snow') {
    return {
      imageSrc: '/src/assets/images/sky_snow_winter_1796650443567.jpg',
      alt: 'Winter snow clouds over mountain ridges',
      fallbackGradient: 'from-slate-800 via-sky-950 to-slate-950',
    };
  }
  if (tone === 'rain' || tone === 'storm') {
    return {
      imageSrc: '/src/assets/images/sky_rain_storm_1796650443441.jpg',
      alt: 'Dramatic rain clouds over a dark coastal horizon',
      fallbackGradient: 'from-slate-900 via-slate-800 to-slate-950',
    };
  }
  if (!isDay) {
    return {
      imageSrc: '/src/assets/images/sky_clear_night_1796650444475.jpg',
      alt: 'Starry deep indigo night sky over distant mountains',
      fallbackGradient: 'from-indigo-950 via-slate-900 to-slate-950',
    };
  }
  if (tone === 'cloudy') {
    return {
      imageSrc: '/src/assets/images/sky_cloudy_overcast_1796650443420.jpg',
      alt: 'Layered overcast clouds drifting over a calm sea horizon',
      fallbackGradient: 'from-slate-700 via-slate-800 to-slate-950',
    };
  }
  return {
    imageSrc: '/src/assets/images/sky_clear_day_1796650444499.jpg',
    alt: 'Clear golden-blue daytime sky above mountain silhouettes',
    fallbackGradient: 'from-sky-900 via-blue-950 to-slate-950',
  };
}

export interface HourlyChartNode {
  x: number;
  y: number;
  tempDisplay: number;
  point: HourlyPoint;
}

export interface HourlyCurveGeometry {
  nodes: HourlyChartNode[];
  linePath: string;
  areaPath: string;
}

export function buildHourlyCurveData(
  hourly: HourlyPoint[],
  unit: TempUnit,
  width = 760,
  height = 120,
): HourlyCurveGeometry {
  if (hourly.length === 0) {
    return { nodes: [], linePath: '', areaPath: '' };
  }

  const padX = 36;
  const padTop = 26;
  const padBottom = 16;
  const usableW = Math.max(1, width - padX * 2);
  const usableH = Math.max(1, height - padTop - padBottom);

  const values = hourly.map((h) => convertTempValue(h.temperatureC, unit));
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const range = Math.max(1, maxVal - minVal);

  const nodes: HourlyChartNode[] = hourly.map((point, idx) => {
    const x =
      hourly.length === 1
        ? width / 2
        : padX + (idx / (hourly.length - 1)) * usableW;
    const normalized = (values[idx] - minVal) / range;
    const y = padTop + usableH - normalized * usableH;
    return {
      x: Number(x.toFixed(1)),
      y: Number(y.toFixed(1)),
      tempDisplay: values[idx],
      point,
    };
  });

  if (nodes.length === 1) {
    const { x, y } = nodes[0];
    return {
      nodes,
      linePath: `M ${x} ${y}`,
      areaPath: `M ${x} ${y} L ${x} ${height} Z`,
    };
  }

  let linePath = `M ${nodes[0].x} ${nodes[0].y}`;
  for (let i = 0; i < nodes.length - 1; i += 1) {
    const curr = nodes[i];
    const next = nodes[i + 1];
    const midX = Number(((curr.x + next.x) / 2).toFixed(1));
    linePath += ` C ${midX} ${curr.y}, ${midX} ${next.y}, ${next.x} ${next.y}`;
  }

  const last = nodes[nodes.length - 1];
  const first = nodes[0];
  const areaPath = `${linePath} L ${last.x} ${height} L ${first.x} ${height} Z`;

  return { nodes, linePath, areaPath };
}
