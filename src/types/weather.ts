export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';
export interface WeatherData {
  tempC: number;
  code: number;
  fetchedAt: number;
}
export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: WeatherData;
  status: Status;
  error?: string;
}
export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
}
export interface GeocodingResponse {
  results?: GeocodingResult[];
  generationtime_ms?: number;
}
export interface ForecastCurrent {
  temperature_2m: number;
  weather_code: number;
  time: string;
}
export interface ForecastResponse {
  latitude: number;
  longitude: number;
  current: ForecastCurrent;
  current_units?: {
    temperature_2m: string;
    weather_code: string;
  };
}
