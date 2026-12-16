import { describe, it, expect, vi, beforeEach } from 'vitest';
import { geocodeCity, fetchWeather, weatherCodeToText } from './weatherApi';

const jsonResponse = (data: unknown) => ({
  ok: true,
  json: () => Promise.resolve(data),
});

describe('geocodeCity', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('returns first result', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        jsonResponse({
          results: [{ name: 'Minsk', latitude: 53.9, longitude: 27.5 }],
        }),
      ),
    );
    const res = await geocodeCity('Minsk');
    expect(res).toEqual({ name: 'Minsk', latitude: 53.9, longitude: 27.5 });
  });

  it('throws on HTTP error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
    await expect(geocodeCity('X')).rejects.toThrow(/Failed to find city/iu);
  });

  it('throws when city not found', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({ results: [] })));
    await expect(geocodeCity('X')).rejects.toThrow(/not found/iu);
  });
});

describe('fetchWeather', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('returns normalized data', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        jsonResponse({
          current: { temperature_2m: 5, weather_code: 3 },
        }),
      ),
    );
    const res = await fetchWeather(53.9, 27.5, 'metric');
    expect(res.tempC).toBe(5);
    expect(res.code).toBe(3);
    expect(typeof res.fetchedAt).toBe('number');
  });

  it('throws on HTTP error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
    await expect(fetchWeather(0, 0, 'metric')).rejects.toThrow(/unavailable/iu);
  });
});

describe('weatherCodeToText', () => {
  it('maps codes', () => {
    expect(weatherCodeToText(0)).toMatch(/clear/iu);
    expect(weatherCodeToText(3)).toMatch(/partly/iu);
    expect(weatherCodeToText(48)).toMatch(/fog/iu);
    expect(weatherCodeToText(67)).toMatch(/rain/iu);
    expect(weatherCodeToText(77)).toMatch(/snow/iu);
    expect(weatherCodeToText(82)).toMatch(/showers/iu);
    expect(weatherCodeToText(99)).toMatch(/thunder/iu);
    expect(weatherCodeToText(999)).toMatch(/unknown/iu);
  });
});
