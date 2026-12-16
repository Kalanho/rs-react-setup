import { weatherCodeToText } from '../api/weatherApi';
import type { Units } from '../types/weather';

interface WeatherCardProps {
  name: string;
  temp: number;
  code: number;
  units: Units;
  onAdd: () => void;
}

export function WeatherCard({ name, temp, code, units, onAdd }: WeatherCardProps) {
  const symbol = units === 'metric' ? '°C' : '°F';
  return (
    <div className="weather-card">
      <div>
        <h2>{name}</h2>
        <p>
          {Math.round(temp)}
          {symbol} — {weatherCodeToText(code)}
        </p>
        <button onClick={onAdd}>Add to saved</button>
      </div>
    </div>
  );
}
