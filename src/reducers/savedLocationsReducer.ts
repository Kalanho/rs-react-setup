import type { SavedLocation } from '../types/weather';

export interface SavedLocationsState {
  locations: SavedLocation[];
}

export type SavedLocationsAction =
  | { type: 'ADD'; payload: SavedLocation }
  | { type: 'REMOVE'; payload: { id: string } }
  | { type: 'REFETCH_START'; payload: { id: string } }
  | {
      type: 'REFETCH_SUCCESS';
      payload: {
        id: string;
        weather: { tempC: number; code: number; fetchedAt: number };
      };
    }
  | { type: 'REFETCH_ERROR'; payload: { id: string; error: string } };

export const initialState: SavedLocationsState = { locations: [] };

export function savedLocationsReducer(
  state: SavedLocationsState,
  action: SavedLocationsAction,
): SavedLocationsState {
  switch (action.type) {
    case 'ADD':
      return { locations: [...state.locations, action.payload] };

    case 'REMOVE':
      return {
        locations: state.locations.filter((loc) => loc.id !== action.payload.id),
      };

    case 'REFETCH_START':
      return {
        locations: state.locations.map((loc) =>
          loc.id === action.payload.id ? { ...loc, status: 'loading', error: undefined } : loc,
        ),
      };

    case 'REFETCH_SUCCESS':
      return {
        locations: state.locations.map((loc) =>
          loc.id === action.payload.id
            ? { ...loc, status: 'success', weather: action.payload.weather, error: undefined }
            : loc,
        ),
      };

    case 'REFETCH_ERROR':
      return {
        locations: state.locations.map((loc) =>
          loc.id === action.payload.id
            ? { ...loc, status: 'error', error: action.payload.error }
            : loc,
        ),
      };

    default:
      return state;
  }
}
