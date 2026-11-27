import { useEffect, useMemo, useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';

import { ErrorState } from '@/components/ErrorState';
import { MediaCard } from '@/components/MediaCard';
import { PageSpinner } from '@/components/PageSpinner';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { queryKeys } from '@/services/tmdb/queryKeys';
import { searchMedia } from '@/services/tmdb/tmdbService';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  const [queryInput, setQueryInput] = useState(urlQuery);
  const debouncedQuery = useDebouncedValue(queryInput.trim(), 450);

  useEffect(() => {
    setQueryInput(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    const currentQuery = searchParams.get('q') ?? '';
    if (debouncedQuery === currentQuery) {
      return;
    }

    const nextParams = new URLSearchParams(searchParams);
    if (debouncedQuery) {
      nextParams.set('q', debouncedQuery);
    } else {
      nextParams.delete('q');
    }

    setSearchParams(nextParams, { replace: true });
  }, [debouncedQuery, searchParams, setSearchParams]);

  const { data, isPending, isError, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: queryKeys.search(debouncedQuery),
    queryFn: ({ pageParam }) => searchMedia(debouncedQuery, Number(pageParam)),
    initialPageParam: 1,
    enabled: debouncedQuery.length > 0,
    getNextPageParam: (lastPage) => (lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined),
  });

  const results = useMemo(() => data?.pages.flatMap((page) => page.results) ?? [], [data]);

  return (
    <section className="container page-pad page-enter">
      <header className="page-header">
        <p className="eyebrow">Search Library</p>
        <h1>Find movies and series in real time</h1>
      </header>
      <div className="search-input-wrap">
        <label
          htmlFor="search-page-input"
          className="sr-only"
        >
          Search titles
        </label>
        <input
          id="search-page-input"
          type="search"
          value={queryInput}
          onChange={(event) => setQueryInput(event.target.value)}
          placeholder="Try: dune, dark, succession..."
          autoComplete="off"
        />
      </div>

      {debouncedQuery.length === 0 ? (
        <div className="empty-state">Start typing to search the FredFlix catalog.</div>
      ) : isPending ? (
        <PageSpinner label="Searching titles..." />
      ) : isError ? (
        <ErrorState message={error instanceof Error ? error.message : 'Search failed. Please try again.'} />
      ) : results.length === 0 ? (
        <div className="empty-state">No results for "{debouncedQuery}". Try another keyword.</div>
      ) : (
        <>
          <motion.div
            className="media-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {results.map((item) => (
              <MediaCard
                key={`${item.mediaType}-${item.id}`}
                item={item}
              />
            ))}
          </motion.div>
          {hasNextPage && (
            <div className="center-wrap">
              <button
                type="button"
                className="button button-primary"
                onClick={() => {
                  void fetchNextPage();
                }}
                disabled={isFetchingNextPage}
              >
                {isFetchingNextPage ? 'Loading…' : 'Load More'}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
