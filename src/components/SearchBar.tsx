import { useState } from 'react';
import type { Units } from '../types/weather';

interface SearchBarProps {
  onSearch: (city: string, units: Units) => void;
  isLoading: boolean;
}

export function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (city.trim()) onSearch(city.trim(), units);
      }}
    >
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        disabled={isLoading}
      />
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
