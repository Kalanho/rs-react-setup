import { describe, it, expect } from 'vitest';
import {
  savedLocationsReducer,
  initialState,
  type SavedLocationsState,
} from './savedLocationsReducer';
import type { SavedLocation } from '../types/weather';

const makeLocation = (overrides: Partial<SavedLocation> = {}): SavedLocation => ({
  id: '1',
  name: 'Minsk',
  latitude: 53.9,
  longitude: 27.5,
  units: 'metric',
  status: 'idle',
  ...overrides,
});

describe('savedLocationsReducer — collection mutations', () => {
  it('returns initial state for unknown action', () => {
    const state: SavedLocationsState = initialState;
    // @ts-expect-error — testing default branch
    expect(savedLocationsReducer(state, { type: 'UNKNOWN' })).toBe(state);
  });

  it('adds a location', () => {
    const loc = makeLocation();
    const next = savedLocationsReducer(initialState, { type: 'ADD', payload: loc });
    expect(next.locations).toHaveLength(1);
    expect(next.locations[0]).toEqual(loc);
  });

  it('removes a location by id', () => {
    const loc = makeLocation();
    const state: SavedLocationsState = { locations: [loc] };
    const next = savedLocationsReducer(state, { type: 'REMOVE', payload: { id: '1' } });
    expect(next.locations).toHaveLength(0);
  });
});

describe('savedLocationsReducer — fetch lifecycle', () => {
  it('sets status to loading on REFETCH_START', () => {
    const loc = makeLocation({ status: 'idle' });
    const state: SavedLocationsState = { locations: [loc] };
    const next = savedLocationsReducer(state, {
      type: 'REFETCH_START',
      payload: { id: '1' },
    });
    expect(next.locations[0].status).toBe('loading');
    expect(next.locations[0].error).toBeUndefined();
  });

  it('sets weather and success on REFETCH_SUCCESS', () => {
    const loc = makeLocation({ status: 'loading' });
    const state: SavedLocationsState = { locations: [loc] };
    const weather = { tempC: 5, code: 3, fetchedAt: 123 };
    const next = savedLocationsReducer(state, {
      type: 'REFETCH_SUCCESS',
      payload: { id: '1', weather },
    });
    expect(next.locations[0].status).toBe('success');
    expect(next.locations[0].weather).toEqual(weather);
  });

  it('sets error on REFETCH_ERROR', () => {
    const loc = makeLocation({ status: 'loading' });
    const state: SavedLocationsState = { locations: [loc] };
    const next = savedLocationsReducer(state, {
      type: 'REFETCH_ERROR',
      payload: { id: '1', error: 'Network failed' },
    });
    expect(next.locations[0].status).toBe('error');
    expect(next.locations[0].error).toBe('Network failed');
  });
});
