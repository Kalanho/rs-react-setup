import { useEffect, useRef, useState } from 'react';
import { searchCities } from '../api/weatherApi';
import type { GeocodingResult, Units } from '../types/weather';

interface SearchBarProps {
  onSearch: (city: string, units: Units) => void;
  isLoading: boolean;
}

export function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');
  const [suggestions, setSuggestions] = useState<GeocodingResult[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const query = city.trim();
    if (query.length < 2) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const timer = setTimeout(() => {
      searchCities(query, controller.signal)
        .then((results) => {
          setSuggestions(results);
          setShowSuggestions(true);
        })
        .catch(() => {});
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [city]);

  const handleChange = (value: string) => {
    setCity(value);
    if (value.trim().length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handlePick = (s: GeocodingResult) => {
    setCity(s.name);
    setShowSuggestions(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim(), units);
      setShowSuggestions(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <div className="search-input-wrapper">
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => handleChange(e.target.value)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          onFocus={() => city.trim().length >= 2 && setShowSuggestions(true)}
          disabled={isLoading}
          autoComplete="off"
        />
        {showSuggestions && suggestions.length > 0 && (
          <ul className="suggestions">
            {suggestions.map((s) => (
              <li key={s.id}>
                <button type="button" onMouseDown={() => handlePick(s)}>
                  {s.name}
                  {s.country ? `, ${s.country}` : ''}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <select
        value={units}
        onChange={(e) => setUnits(e.target.value as Units)}
        disabled={isLoading}
      >
        <option value="metric">Metric (°C)</option>
        <option value="imperial">Imperial (°F)</option>
      </select>
      <button type="submit" disabled={isLoading || !city.trim()}>
        {isLoading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}
