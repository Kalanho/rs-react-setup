import { useEffect, useState } from 'react';
import { fetchCharacters } from '../api/characters';
import type { CharactersResponse } from '../types/character';

interface UseCharactersResult {
  data: CharactersResponse | null;
  isLoading: boolean;
  error: string | null;
}

interface State {
  key: string;
  data: CharactersResponse | null;
  error: string | null;
}

export function useCharacters(page: number, search: string): UseCharactersResult {
  const key = `${page}:${search}`;

  const [state, setState] = useState<State>(() => ({
    key,
    data: null,
    error: null,
  }));

  useEffect(() => {
    const controller = new AbortController();

    fetchCharacters({ page, search, signal: controller.signal })
      .then((response) => {
        setState({ key, data: response, error: null });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setState({
          key,
          data: null,
          error: err instanceof Error ? err.message : 'Unknown error',
        });
      });

    return () => controller.abort();
  }, [key, page, search]);

  const isCurrent = state.key === key;

  return {
    data: isCurrent ? state.data : null,
    isLoading: !isCurrent,
    error: isCurrent ? state.error : null,
  };
}
