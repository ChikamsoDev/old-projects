import { HOME_SECTION_CONFIGS } from '@/features/browse/homeSections';
import { normalizeTMDBError, tmdbClient } from '@/services/tmdb/client';
import {
  mapTMDBListResponse,
  mapTMDBMediaDetails,
  mapTMDBVideos,
  type TMDBDetailsRaw,
  type TMDBListRaw,
  type TMDBMediaRaw,
  type TMDBVideosRaw,
} from '@/services/tmdb/mappers';
import type {
  HomeSection,
  MediaDetails,
  MediaItem,
  MediaType,
  TMDBListResponse,
  VideoResult,
} from '@/types/media';

export async function fetchMediaList(
  path: string,
  mediaTypeHint?: MediaType,
  params?: Record<string, string | number | boolean>
): Promise<TMDBListResponse<MediaItem>> {
  const response = await tmdbClient.get<TMDBListRaw<TMDBMediaRaw>>(path, {
    params: {
      page: 1,
      include_adult: false,
      ...params,
    },
  });

  return mapTMDBListResponse(response.data, mediaTypeHint);
}

async function fetchSection(config: (typeof HOME_SECTION_CONFIGS)[number]): Promise<HomeSection> {
  try {
    const list = await fetchMediaList(config.path, undefined, config.params);
    return {
      id: config.id,
      title: config.title,
      items: list.results.slice(0, 20),
      error: null,
    };
  } catch (error) {
    return {
      id: config.id,
      title: config.title,
      items: [],
      error: normalizeTMDBError(error),
    };
  }
}

export async function getHomeSections(): Promise<HomeSection[]> {
  return Promise.all(HOME_SECTION_CONFIGS.map((config) => fetchSection(config)));
}

export async function searchMedia(query: string, page = 1): Promise<TMDBListResponse<MediaItem>> {
  const trimmedQuery = query.trim();
  if (!trimmedQuery) {
    return {
      page: 1,
      totalPages: 0,
      totalResults: 0,
      results: [],
    };
  }

  const response = await tmdbClient.get<TMDBListRaw<TMDBMediaRaw>>('/search/multi', {
    params: {
      query: trimmedQuery,
      page,
      include_adult: false,
    },
  });

  return mapTMDBListResponse(response.data);
}

export async function getMediaDetails(mediaType: MediaType, id: number): Promise<MediaDetails> {
  const response = await tmdbClient.get<TMDBDetailsRaw>(`/${mediaType}/${id}`);
  return mapTMDBMediaDetails(response.data, mediaType);
}

export async function getMediaVideos(mediaType: MediaType, id: number): Promise<VideoResult[]> {
  const response = await tmdbClient.get<TMDBVideosRaw>(`/${mediaType}/${id}/videos`);
  return mapTMDBVideos(response.data);
}
