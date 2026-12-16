import { useEffect, useReducer } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { SavedLocations } from './components/SavedLocations';
import { ThrowError } from './components/ThrowError';
import { fetchWeather } from './api/weatherApi';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import { savedLocationsReducer } from './reducers/savedLocationsReducer';
import type { SavedLocation } from './types/weather';

export function App() {
  const [persisted, setPersisted] = useLocalStorage<SavedLocation[]>('saved-locations', []);
  const [state, dispatch] = useReducer(savedLocationsReducer, { locations: persisted });
  const { search, searchLoading, searchError, current, setCurrent } = useWeatherSearch();

  useEffect(() => {
    setPersisted(state.locations);
  }, [state.locations, setPersisted]);

  const handleAdd = () => {
    if (!current) return;
    dispatch({ type: 'ADD', payload: current });
    setCurrent(null);
  };

  const handleRemove = (id: string) => {
    dispatch({ type: 'REMOVE', payload: { id } });
  };

  const handleRefetch = async (id: string) => {
    const loc = state.locations.find((l) => l.id === id);
    if (!loc) return;
    dispatch({ type: 'REFETCH_START', payload: { id } });
    try {
      const weather = await fetchWeather(loc.latitude, loc.longitude, loc.units);
      dispatch({ type: 'REFETCH_SUCCESS', payload: { id, weather } });
    } catch (e) {
      dispatch({
        type: 'REFETCH_ERROR',
        payload: { id, error: e instanceof Error ? e.message : 'Unknown error' },
      });
    }
  };

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={search} isLoading={searchLoading} />
      {searchLoading && <p>Loading...</p>}
      {searchError && <p role="alert">{searchError}</p>}
      {current && (
        <WeatherCard
          name={current.name}
          temp={current.weather!.tempC}
          code={current.weather!.code}
          units={current.units}
          onAdd={handleAdd}
        />
      )}
      <SavedLocations
        locations={state.locations}
        onRemove={handleRemove}
        onRefetch={handleRefetch}
      />
      <ThrowError />
    </main>
  );
}
