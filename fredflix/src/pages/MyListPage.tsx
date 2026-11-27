import { useMemo, useState } from 'react';

import { motion } from 'framer-motion';

import { MediaCard } from '@/components/MediaCard';
import { useWatchlistItems } from '@/features/watchlist/watchlistSelectors';
import type { MediaType } from '@/types/media';

type FilterMode = 'all' | MediaType;
type SortMode = 'recent' | 'rating' | 'title';

export function MyListPage() {
  const watchlist = useWatchlistItems();
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [sortMode, setSortMode] = useState<SortMode>('recent');

  const visibleItems = useMemo(() => {
    const filtered = filterMode === 'all' ? watchlist : watchlist.filter((item) => item.mediaType === filterMode);
    const sorted = [...filtered];

    if (sortMode === 'rating') {
      sorted.sort((left, right) => right.voteAverage - left.voteAverage);
    } else if (sortMode === 'title') {
      sorted.sort((left, right) => left.title.localeCompare(right.title));
    }

    return sorted;
  }, [watchlist, filterMode, sortMode]);

  return (
    <section className="container page-pad page-enter">
      <header className="page-header">
        <p className="eyebrow">Personal Queue</p>
        <h1>My List</h1>
        <p>{watchlist.length} saved titles</p>
      </header>
      <div className="toolbar">
        <label>
          Filter
          <select
            value={filterMode}
            onChange={(event) => setFilterMode(event.target.value as FilterMode)}
          >
            <option value="all">All</option>
            <option value="movie">Movies</option>
            <option value="tv">TV Shows</option>
          </select>
        </label>
        <label>
          Sort
          <select
            value={sortMode}
            onChange={(event) => setSortMode(event.target.value as SortMode)}
          >
            <option value="recent">Recently Added</option>
            <option value="rating">Top Rated</option>
            <option value="title">Title A-Z</option>
          </select>
        </label>
      </div>
      {visibleItems.length === 0 ? (
        <div className="empty-state">No titles in My List yet. Add some from Browse or Search.</div>
      ) : (
        <motion.div
          className="media-grid"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24 }}
        >
          {visibleItems.map((item) => (
            <MediaCard
              key={`${item.mediaType}-${item.id}`}
              item={item}
            />
          ))}
        </motion.div>
      )}
    </section>
  );
}
