import type { SavedLocation } from '../types/weather';
import { weatherCodeToText } from '../api/weatherApi';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefetch: (id: string) => void;
}

export function SavedLocations({ locations, onRemove, onRefetch }: SavedLocationsProps) {
  if (locations.length === 0) {
    return (
      <div className="saved-locations">
        <p>No saved locations yet.</p>
      </div>
    );
  }

  return (
    <div className="saved-locations">
      <ul>
        {locations.map((loc) => (
          <li key={loc.id}>
            <strong>{loc.name}</strong>
            {loc.status === 'loading' && <span> — Loading...</span>}
            {loc.status === 'error' && <span> — {loc.error ?? 'Failed'}</span>}
            {loc.status === 'success' && loc.weather && (
              <span>
                {' '}
                — {Math.round(loc.weather.tempC)}°{loc.units === 'metric' ? 'C' : 'F'} (
                {weatherCodeToText(loc.weather.code)})
              </span>
            )}
            <button onClick={() => onRefetch(loc.id)}>Refetch</button>
            <button onClick={() => onRemove(loc.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
