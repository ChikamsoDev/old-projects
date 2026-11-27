import { useMemo } from 'react';

import { useQuery } from '@tanstack/react-query';

import { ErrorState } from '@/components/ErrorState';
import { HeroBanner } from '@/components/HeroBanner';
import { HeroSkeleton, RowSkeleton } from '@/components/LoadingSkeleton';
import { MediaRow } from '@/components/MediaRow';
import { getHomeSections } from '@/services/tmdb/tmdbService';
import { queryKeys } from '@/services/tmdb/queryKeys';

export function HomePage() {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: queryKeys.homeSections,
    queryFn: getHomeSections,
  });

  const heroItem = useMemo(() => {
    if (!data) {
      return null;
    }

    const flattened = data.flatMap((section) => section.items);
    return flattened.find((item) => item.backdropPath) ?? flattened[0] ?? null;
  }, [data]);

  if (isError) {
    return (
      <section className="container page-pad">
        <ErrorState
          title="Unable to load FredFlix"
          message={error instanceof Error ? error.message : 'Unexpected error while loading sections.'}
          onAction={() => {
            void refetch();
          }}
        />
      </section>
    );
  }

  return (
    <div className="home-page page-enter">
      {isPending ? <HeroSkeleton /> : <HeroBanner item={heroItem} />}
      <section className="container section-stack">
        {isPending &&
          Array.from({ length: 5 }).map((_, index) => (
            <RowSkeleton
              key={index}
              title="Loading…"
            />
          ))}
        {!isPending &&
          data?.map((section) => (
            <MediaRow
              key={section.id}
              title={section.title}
              items={section.items}
              error={section.error}
            />
          ))}
      </section>
    </div>
  );
}
