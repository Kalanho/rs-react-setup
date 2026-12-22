import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCharacters } from '../../hooks/useCharacters';
import { useUrlState } from '../../hooks/useUrlState';
import { CharacterList } from './CharacterList';
import { Pagination } from './Pagination';
import { SearchInput } from './SearchInput';
import './ListPage.css';

const DEFAULT_PAGE = 1;

export function ListPage() {
  const [searchParams] = useSearchParams();
  const { page, search, setPage, setSearch } = useUrlState();
  const { data, isLoading, error } = useCharacters(page, search);

  useEffect(() => {
    if (!searchParams.has('page')) {
      setPage(DEFAULT_PAGE);
    }
  }, [searchParams, setPage]);

  useEffect(() => {
    if (!data) return;
    if (data.info.pages > 0 && page > data.info.pages) {
      setPage(data.info.pages);
    }
  }, [data, page, setPage]);

  return (
    <section className="list-page">
      <header className="list-page__header">
        <h1>Characters</h1>
        <SearchInput value={search} onChange={setSearch} />
      </header>

      {isLoading && <output className="list-page__status">Loading characters...</output>}

      {!isLoading && error && (
        <p className="list-page__error" role="alert">
          Error: {error}
        </p>
      )}

      {!isLoading && !error && (
        <>
          <CharacterList characters={data?.results ?? []} />
          <Pagination
            currentPage={page}
            totalPages={data?.info.pages ?? 0}
            onPageChange={setPage}
          />
        </>
      )}
    </section>
  );
}
