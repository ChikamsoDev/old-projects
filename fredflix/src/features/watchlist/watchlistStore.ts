import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { MediaDetails, MediaItem, WatchlistItem } from '@/types/media';

export const WATCHLIST_STORAGE_KEY = 'fredflix_watchlist_v1';

interface WatchlistState {
  items: WatchlistItem[];
  addItem: (item: WatchlistItem) => void;
  removeItem: (mediaType: WatchlistItem['mediaType'], id: number) => void;
  hasItem: (mediaType: WatchlistItem['mediaType'], id: number) => boolean;
  clear: () => void;
}

function itemKey(mediaType: WatchlistItem['mediaType'], id: number): string {
  return `${mediaType}-${id}`;
}

export function toWatchlistItem(
  media: Pick<
    MediaItem | MediaDetails,
    'id' | 'mediaType' | 'title' | 'posterPath' | 'backdropPath' | 'voteAverage' | 'releaseDate' | 'overview'
  >
): WatchlistItem {
  return {
    id: media.id,
    mediaType: media.mediaType,
    title: media.title,
    posterPath: media.posterPath,
    backdropPath: media.backdropPath,
    voteAverage: media.voteAverage,
    releaseDate: media.releaseDate,
    overview: media.overview,
  };
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const exists = state.items.some((entry) => itemKey(entry.mediaType, entry.id) === itemKey(item.mediaType, item.id));
          if (exists) {
            return state;
          }

          return { items: [item, ...state.items] };
        }),
      removeItem: (mediaType, id) =>
        set((state) => ({
          items: state.items.filter((entry) => itemKey(entry.mediaType, entry.id) !== itemKey(mediaType, id)),
        })),
      hasItem: (mediaType, id) => get().items.some((entry) => itemKey(entry.mediaType, entry.id) === itemKey(mediaType, id)),
      clear: () => set({ items: [] }),
    }),
    {
      name: WATCHLIST_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);
