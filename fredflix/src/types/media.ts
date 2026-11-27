import type { AppError } from '@/types/api';

export type MediaType = 'movie' | 'tv';

export interface Genre {
  id: number;
  name: string;
}

export interface MediaItem {
  id: number;
  mediaType: MediaType;
  title: string;
  overview: string;
  posterPath: string | null;
  backdropPath: string | null;
  voteAverage: number;
  releaseDate: string | null;
  genreIds: number[];
}

export interface MediaDetails extends MediaItem {
  genres: Genre[];
  runtimeMinutes: number | null;
  numberOfSeasons: number | null;
  tagline: string | null;
  homepage: string | null;
  status: string | null;
}

export interface VideoResult {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
  publishedAt: string | null;
}

export interface TMDBListResponse<T> {
  page: number;
  totalPages: number;
  totalResults: number;
  results: T[];
}

export interface HomeSection {
  id: string;
  title: string;
  items: MediaItem[];
  error: AppError | null;
}

export interface HeroItem {
  id: number;
  mediaType: MediaType;
  title: string;
  subtitle: string;
  overview: string;
  backdropPath: string | null;
}

export interface WatchlistItem {
  id: number;
  mediaType: MediaType;
  title: string;
  posterPath: string | null;
  backdropPath: string | null;
  voteAverage: number;
  releaseDate: string | null;
  overview: string;
}
