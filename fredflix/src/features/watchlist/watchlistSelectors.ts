import type { MediaType, WatchlistItem } from '@/types/media';

import { useWatchlistStore } from '@/features/watchlist/watchlistStore';

export function useWatchlistItems(): WatchlistItem[] {
  return useWatchlistStore((state) => state.items);
}

export function useWatchlistActions() {
  const addItem = useWatchlistStore((state) => state.addItem);
  const removeItem = useWatchlistStore((state) => state.removeItem);

  return { addItem, removeItem };
}

export function useIsInWatchlist(mediaType: MediaType, id: number): boolean {
  return useWatchlistStore((state) =>
    state.items.some((item) => item.mediaType === mediaType && item.id === id)
  );
}
