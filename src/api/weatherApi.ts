import type { GeocodingResponse, GeocodingResult, ForecastResponse, Units } from '../types/weather';
const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export async function geocodeCity(name: string): Promise<{
  name: string;
  latitude: number;
  longitude: number;
}> {
  const res = await fetch(
    `${GEO_URL}?name=${encodeURIComponent(name)}&count=1&language=en&format=json`,
  );
  if (!res.ok) throw new Error('Failed to find city. Please try again.');
  const data = (await res.json()) as GeocodingResponse;
  const first = data.results?.[0];
  if (!first) throw new Error(`City "${name}" not found.`);
  return { name: first.name, latitude: first.latitude, longitude: first.longitude };
}

export async function fetchWeather(
  latitude: number,
  longitude: number,
  units: Units,
): Promise<{ tempC: number; code: number; fetchedAt: number }> {
  const tempUnit = units === 'metric' ? 'celsius' : 'fahrenheit';
  const res = await fetch(
    `${FORECAST_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=${tempUnit}`,
  );
  if (!res.ok) throw new Error('Weather service is unavailable. Please try again later.');
  const data = (await res.json()) as ForecastResponse;
  return {
    tempC: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}

export function weatherCodeToText(code: number): string {
  if (code === 0) return 'Clear sky';
  if (code <= 3) return 'Partly cloudy';
  if (code <= 48) return 'Fog';
  if (code <= 67) return 'Rain';
  if (code <= 77) return 'Snow';
  if (code <= 82) return 'Showers';
  if (code <= 99) return 'Thunderstorm';
  return 'Unknown';
}
export async function searchCities(
  query: string,
  signal?: AbortSignal,
): Promise<GeocodingResult[]> {
  const url = `${GEO_URL}?name=${encodeURIComponent(query)}&count=5&language=en&format=json`;
  const res = await fetch(url, { signal });
  if (!res.ok) return [];
  const data = (await res.json()) as GeocodingResponse;
  return data.results ?? [];
}
