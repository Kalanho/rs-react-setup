import { useState } from 'react';
import { fetchWeather, geocodeCity } from '../api/weatherApi';
import type { SavedLocation, Units } from '../types/weather';

export function useWeatherSearch() {
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [current, setCurrent] = useState<SavedLocation | null>(null);

  const search = async (city: string, units: Units) => {
    setSearchLoading(true);
    setSearchError(null);
    setCurrent(null);
    try {
      const geo = await geocodeCity(city);
      const weather = await fetchWeather(geo.latitude, geo.longitude, units);
      setCurrent({
        id: crypto.randomUUID(),
        name: geo.name,
        latitude: geo.latitude,
        longitude: geo.longitude,
        units,
        weather,
        status: 'success',
      });
    } catch (e) {
      setSearchError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setSearchLoading(false);
    }
  };

  return { search, searchLoading, searchError, current, setCurrent };
}
