import type { MediaType } from '@/types/media';

export const queryKeys = {
  homeSections: ['home-sections'] as const,
  mediaDetails: (mediaType: MediaType, id: number) => ['media-details', mediaType, id] as const,
  mediaVideos: (mediaType: MediaType, id: number) => ['media-videos', mediaType, id] as const,
  search: (query: string) => ['search', query] as const,
};
