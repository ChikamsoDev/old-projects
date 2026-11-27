import type { Genre, MediaDetails, MediaItem, MediaType, TMDBListResponse, VideoResult } from '@/types/media';

interface TMDBListRaw<T> {
  page: number;
  total_pages: number;
  total_results: number;
  results: T[];
}

interface TMDBMediaRaw {
  id: number;
  media_type?: 'movie' | 'tv' | 'person';
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  vote_average?: number;
  release_date?: string;
  first_air_date?: string;
  genre_ids?: number[];
}

interface TMDBGenreRaw {
  id: number;
  name: string;
}

interface TMDBDetailsRaw extends TMDBMediaRaw {
  genres?: TMDBGenreRaw[];
  runtime?: number | null;
  episode_run_time?: number[];
  number_of_seasons?: number;
  tagline?: string;
  homepage?: string;
  status?: string;
}

interface TMDBVideoRaw {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official?: boolean;
  published_at?: string;
}

interface TMDBVideosRaw {
  id: number;
  results: TMDBVideoRaw[];
}

function isSupportedMediaType(mediaType: string | undefined): mediaType is MediaType {
  return mediaType === 'movie' || mediaType === 'tv';
}

export function resolveMediaType(raw: TMDBMediaRaw, hint?: MediaType): MediaType | null {
  if (hint) {
    return hint;
  }

  if (raw.media_type && !isSupportedMediaType(raw.media_type)) {
    return null;
  }

  if (isSupportedMediaType(raw.media_type)) {
    return raw.media_type;
  }

  if (raw.title || raw.original_title || raw.release_date) {
    return 'movie';
  }

  if (raw.name || raw.original_name || raw.first_air_date) {
    return 'tv';
  }

  return null;
}

export function mapTMDBMediaItem(raw: TMDBMediaRaw, hint?: MediaType): MediaItem | null {
  const mediaType = resolveMediaType(raw, hint);
  if (!mediaType) {
    return null;
  }

  const title = raw.title ?? raw.name ?? raw.original_title ?? raw.original_name ?? 'Untitled';
  const releaseDate = raw.release_date ?? raw.first_air_date ?? null;

  return {
    id: raw.id,
    mediaType,
    title,
    overview: raw.overview ?? '',
    posterPath: raw.poster_path ?? null,
    backdropPath: raw.backdrop_path ?? null,
    voteAverage: Number((raw.vote_average ?? 0).toFixed(1)),
    releaseDate,
    genreIds: raw.genre_ids ?? [],
  };
}

export function mapTMDBListResponse(
  raw: TMDBListRaw<TMDBMediaRaw>,
  hint?: MediaType
): TMDBListResponse<MediaItem> {
  return {
    page: raw.page,
    totalPages: raw.total_pages,
    totalResults: raw.total_results,
    results: raw.results
      .map((item) => mapTMDBMediaItem(item, hint))
      .filter((item): item is MediaItem => item !== null),
  };
}

function mapGenres(genres?: TMDBGenreRaw[]): Genre[] {
  return (genres ?? []).map((genre) => ({ id: genre.id, name: genre.name }));
}

export function mapTMDBMediaDetails(raw: TMDBDetailsRaw, mediaType: MediaType): MediaDetails {
  const baseItem = mapTMDBMediaItem(raw, mediaType);

  if (!baseItem) {
    throw new Error('Unable to map media details payload');
  }

  const runtimeFromTV = raw.episode_run_time?.[0] ?? null;
  const runtimeMinutes = mediaType === 'movie' ? (raw.runtime ?? null) : runtimeFromTV;

  return {
    ...baseItem,
    genres: mapGenres(raw.genres),
    runtimeMinutes,
    numberOfSeasons: mediaType === 'tv' ? (raw.number_of_seasons ?? null) : null,
    tagline: raw.tagline ?? null,
    homepage: raw.homepage ?? null,
    status: raw.status ?? null,
  };
}

export function mapTMDBVideos(raw: TMDBVideosRaw): VideoResult[] {
  return raw.results.map((video) => ({
    id: video.id,
    key: video.key,
    name: video.name,
    site: video.site,
    type: video.type,
    official: Boolean(video.official),
    publishedAt: video.published_at ?? null,
  }));
}

export function pickTrailerKey(videos: VideoResult[]): string | null {
  const youtubeVideos = videos.filter((video) => video.site.toLowerCase() === 'youtube' && video.key);

  const officialTrailer =
    youtubeVideos.find((video) => video.official && video.type.toLowerCase() === 'trailer') ??
    youtubeVideos.find((video) => video.type.toLowerCase() === 'trailer') ??
    youtubeVideos.find((video) => video.type.toLowerCase() === 'teaser') ??
    youtubeVideos[0];

  return officialTrailer?.key ?? null;
}

export type { TMDBDetailsRaw, TMDBListRaw, TMDBMediaRaw, TMDBVideosRaw };
