import test from 'node:test';
import assert from 'node:assert/strict';
import { LOCATIONS } from '../data/locations';
import {
  buildHourlyCurveData,
  celsiusToFahrenheit,
  convertTempValue,
  describeWmoCode,
  filterLocations,
  formatTemp,
  getHeroBackdropInfo,
  getIndiaStatesSummary,
  getStatesForCountry,
  transformOpenMeteoResponse,
  type OpenMeteoResponse,
} from './weather';

test('India directory covers all 28 states and 8 union territories (36 total)', () => {
  const indianRegions = getStatesForCountry(LOCATIONS, 'IN');
  assert.equal(indianRegions.length, 36);
  assert.ok(indianRegions.includes('Maharashtra'));
  assert.ok(indianRegions.includes('Tamil Nadu'));
  assert.ok(indianRegions.includes('Ladakh'));
  assert.ok(indianRegions.includes('Delhi'));
  assert.ok(indianRegions.includes('Andaman and Nicobar Islands'));

  const summary = getIndiaStatesSummary(LOCATIONS);
  assert.equal(summary.states.length, 28);
  assert.equal(summary.unionTerritories.length, 8);
  assert.ok(summary.states.some((s) => s.state === 'Andhra Pradesh'));
  assert.ok(summary.states.some((s) => s.state === 'Telangana'));
});

test('UK and US directories have expected regions and cities', () => {
  const ukRegions = getStatesForCountry(LOCATIONS, 'GB');
  assert.deepEqual(ukRegions, ['England', 'Northern Ireland', 'Scotland', 'Wales']);

  const usRegions = getStatesForCountry(LOCATIONS, 'US');
  assert.ok(usRegions.includes('California'));
  assert.ok(usRegions.includes('New York'));
  assert.ok(usRegions.includes('Texas'));
});

test('temperature conversion and formatting are accurate', () => {
  assert.equal(celsiusToFahrenheit(0), 32);
  assert.equal(celsiusToFahrenheit(100), 212);
  assert.equal(convertTempValue(25.4, 'C'), 25);
  assert.equal(convertTempValue(25, 'F'), 77);
  assert.equal(formatTemp(20, 'C'), '20°C');
  assert.equal(formatTemp(20, 'F'), '68°F');
});

test('WMO weather codes map to expected condition labels and icons', () => {
  assert.deepEqual(describeWmoCode(0, true), { label: 'Clear Sky', icon: 'sun', tone: 'clear' });
  assert.deepEqual(describeWmoCode(0, false), { label: 'Clear Night', icon: 'moon', tone: 'clear' });
  assert.deepEqual(describeWmoCode(65, true), { label: 'Heavy Rain', icon: 'rain', tone: 'rain' });
  assert.deepEqual(describeWmoCode(95, true), { label: 'Thunderstorm', icon: 'thunder', tone: 'storm' });
});

test('filterLocations narrows by country, state, and search query', () => {
  const keralaCities = filterLocations(LOCATIONS, {
    country: 'IN',
    state: 'Kerala',
    query: '',
  });
  assert.equal(keralaCities.length, 3);
  assert.ok(keralaCities.every((c) => c.state === 'Kerala'));

  const londonMatches = filterLocations(LOCATIONS, {
    country: 'GB',
    state: 'ALL',
    query: 'lond',
  });
  assert.equal(londonMatches.length, 1);
  assert.equal(londonMatches[0].name, 'London');

  const noMatches = filterLocations(LOCATIONS, {
    country: 'US',
    state: 'ALL',
    query: 'zzzzzz',
  });
  assert.equal(noMatches.length, 0);
});

test('transformOpenMeteoResponse parses current weather and 5-day forecast', () => {
  const sampleLocation = LOCATIONS[0];
  const sampleApi: OpenMeteoResponse = {
    latitude: sampleLocation.lat,
    longitude: sampleLocation.lon,
    timezone: 'Asia/Kolkata',
    timezone_abbreviation: 'IST',
    current: {
      time: '2026-12-07T15:00',
      temperature_2m: 29.4,
      relative_humidity_2m: 62,
      apparent_temperature: 31.1,
      is_day: 1,
      precipitation: 0,
      weather_code: 2,
      surface_pressure: 1012.4,
      wind_speed_10m: 14.2,
    },
    hourly: {
      time: [
        '2026-12-07T15:00',
        '2026-12-07T16:00',
        '2026-12-07T17:00',
        '2026-12-07T18:00',
        '2026-12-07T19:00',
        '2026-12-07T20:00',
        '2026-12-07T21:00',
      ],
      temperature_2m: [29.4, 29.0, 28.1, 27.0, 26.2, 25.5, 24.9],
      weather_code: [2, 2, 1, 1, 0, 0, 0],
      precipitation_probability: [10, 10, 5, 5, 0, 0, 0],
    },
    daily: {
      time: ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12'],
      weather_code: [2, 0, 61, 3, 1, 0],
      temperature_2m_max: [30.1, 31.0, 27.2, 28.4, 29.5, 30.0],
      temperature_2m_min: [22.0, 21.8, 20.9, 21.1, 21.5, 22.0],
      precipitation_probability_max: [15, 5, 80, 20, 10, 5],
      wind_speed_10m_max: [16, 12, 24, 15, 11, 10],
      sunrise: ['2026-12-07T06:20', '2026-12-08T06:21', '2026-12-09T06:21', '2026-12-10T06:22', '2026-12-11T06:22', '2026-12-12T06:23'],
      sunset: ['2026-12-07T17:30', '2026-12-08T17:30', '2026-12-09T17:31', '2026-12-10T17:31', '2026-12-11T17:32', '2026-12-12T17:32'],
    },
  };

  const result = transformOpenMeteoResponse(sampleApi, sampleLocation);
  assert.equal(result.daily.length, 5);
  assert.equal(result.daily[0].dayName, 'Today');
  assert.equal(result.daily[2].condition.label, 'Rain Showers');
  assert.equal(result.current.temperatureC, 29.4);
  assert.equal(result.hourly[0].hourLabel, 'Now');
});

test('getHeroBackdropInfo picks correct atmospheric backdrop for condition and time', () => {
  assert.ok(getHeroBackdropInfo('clear', true).imageSrc.includes('sky_clear_day'));
  assert.ok(getHeroBackdropInfo('clear', false).imageSrc.includes('sky_clear_night'));
  assert.ok(getHeroBackdropInfo('rain', true).imageSrc.includes('sky_rain_storm'));
  assert.ok(getHeroBackdropInfo('cloudy', true).imageSrc.includes('sky_cloudy_overcast'));
  assert.ok(getHeroBackdropInfo('snow', true).imageSrc.includes('sky_snow_winter'));
});

test('buildHourlyCurveData computes SVG curve nodes and paths', () => {
  const curve = buildHourlyCurveData(
    [
      { timeIso: '2026-12-07T09:00', hourLabel: 'Now', temperatureC: 15, weatherCode: 0, precipitationProbability: 0 },
      { timeIso: '2026-12-07T12:00', hourLabel: '12 PM', temperatureC: 22, weatherCode: 1, precipitationProbability: 10 },
      { timeIso: '2026-12-07T15:00', hourLabel: '3 PM', temperatureC: 20, weatherCode: 2, precipitationProbability: 20 },
    ],
    'C',
    600,
    120,
  );
  assert.equal(curve.nodes.length, 3);
  assert.equal(curve.nodes[1].tempDisplay, 22);
  assert.ok(curve.nodes[1].y < curve.nodes[0].y);
  assert.ok(curve.linePath.startsWith('M '));
  assert.ok(curve.areaPath.endsWith(' Z'));
});

