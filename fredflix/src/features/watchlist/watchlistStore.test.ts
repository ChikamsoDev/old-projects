import { describe, expect, it, beforeEach } from 'vitest';

import { useWatchlistStore, WATCHLIST_STORAGE_KEY } from '@/features/watchlist/watchlistStore';

const sampleItem = {
  id: 7,
  mediaType: 'movie' as const,
  title: 'Blade Runner',
  posterPath: '/poster.jpg',
  backdropPath: '/backdrop.jpg',
  voteAverage: 8.1,
  releaseDate: '1982-06-25',
  overview: 'Replicants and detectives.',
};

describe('watchlistStore', () => {
  beforeEach(() => {
    window.localStorage.removeItem(WATCHLIST_STORAGE_KEY);
    useWatchlistStore.setState((state) => ({ ...state, items: [] }), true);
  });

  it('adds items and prevents duplicates', () => {
    const addItem = useWatchlistStore.getState().addItem;
    addItem(sampleItem);
    addItem(sampleItem);

    expect(useWatchlistStore.getState().items).toHaveLength(1);
  });

  it('removes items by media type and id', () => {
    const { addItem, removeItem } = useWatchlistStore.getState();
    addItem(sampleItem);

    removeItem('movie', 7);
    expect(useWatchlistStore.getState().items).toHaveLength(0);
  });

  it('hasItem reflects current list membership', () => {
    const { addItem, hasItem } = useWatchlistStore.getState();
    expect(hasItem('movie', 7)).toBe(false);

    addItem(sampleItem);
    expect(hasItem('movie', 7)).toBe(true);
  });
});
