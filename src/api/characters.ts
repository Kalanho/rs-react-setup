import { EMPTY_RESPONSE, type CharactersResponse } from '../types/character';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

export interface FetchCharactersParams {
  page: number;
  search: string;
  signal?: AbortSignal;
}

export async function fetchCharacters({
  page,
  search,
  signal,
}: FetchCharactersParams): Promise<CharactersResponse> {
  const params = new URLSearchParams({ page: String(page) });
  const query = search.trim();

  if (query.length > 0) {
    params.set('name', query);
  }

  const response = await fetch(`${BASE_URL}?${params.toString()}`, { signal });

  if (response.status === 404) {
    return EMPTY_RESPONSE;
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch characters (${response.status})`);
  }

  return (await response.json()) as CharactersResponse;
}
