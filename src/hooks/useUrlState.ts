import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

const DEFAULT_PAGE = 1;

export interface UrlState {
  page: number;
  search: string;
  setPage: (page: number) => void;
  setSearch: (search: string) => void;
}

function parsePage(value: string | null): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 1 ? parsed : DEFAULT_PAGE;
}

export function useUrlState(): UrlState {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = parsePage(searchParams.get('page'));
  const search = searchParams.get('search') ?? '';

  const updateParams = useCallback(
    (patch: Record<string, string>, options?: { replace?: boolean }) => {
      const next = new URLSearchParams(searchParams);
      for (const [key, value] of Object.entries(patch)) {
        if (value === '') {
          next.delete(key);
        } else {
          next.set(key, value);
        }
      }
      setSearchParams(next, options);
    },
    [searchParams, setSearchParams],
  );

  const setPage = useCallback(
    (nextPage: number) => {
      updateParams({ page: String(nextPage) });
    },
    [updateParams],
  );

  const setSearch = useCallback(
    (nextSearch: string) => {
      updateParams({ search: nextSearch, page: String(DEFAULT_PAGE) }, { replace: true });
    },
    [updateParams],
  );

  return { page, search, setPage, setSearch };
}
