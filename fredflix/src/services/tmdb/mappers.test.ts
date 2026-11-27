import { describe, expect, it } from 'vitest';

import { mapTMDBListResponse, mapTMDBMediaItem, pickTrailerKey } from '@/services/tmdb/mappers';

describe('mapTMDBMediaItem', () => {
  it('maps movie payloads and keeps optional fields nullable', () => {
    const mapped = mapTMDBMediaItem({
      id: 1,
      media_type: 'movie',
      title: 'Heat',
      overview: 'Story',
      poster_path: null,
      backdrop_path: '/backdrop.jpg',
      vote_average: 8.4,
      release_date: '1995-12-15',
      genre_ids: [80],
    });

    expect(mapped).toEqual({
      id: 1,
      mediaType: 'movie',
      title: 'Heat',
      overview: 'Story',
      posterPath: null,
      backdropPath: '/backdrop.jpg',
      voteAverage: 8.4,
      releaseDate: '1995-12-15',
      genreIds: [80],
    });
  });

  it('maps tv payloads using name/first_air_date fields', () => {
    const mapped = mapTMDBMediaItem({
      id: 99,
      media_type: 'tv',
      name: 'Dark',
      first_air_date: '2017-12-01',
    });

    expect(mapped?.mediaType).toBe('tv');
    expect(mapped?.title).toBe('Dark');
    expect(mapped?.releaseDate).toBe('2017-12-01');
  });
});

describe('mapTMDBListResponse', () => {
  it('filters unsupported media types from list results', () => {
    const mapped = mapTMDBListResponse({
      page: 1,
      total_pages: 1,
      total_results: 3,
      results: [
        { id: 1, media_type: 'movie', title: 'A' },
        { id: 2, media_type: 'person', name: 'Actor' },
        { id: 3, media_type: 'tv', name: 'Series' },
      ],
    });

    expect(mapped.results).toHaveLength(2);
    expect(mapped.results.map((item) => item.id)).toEqual([1, 3]);
  });
});

describe('pickTrailerKey', () => {
  it('prefers official trailers before other video types', () => {
    const picked = pickTrailerKey([
      {
        id: '1',
        key: 'teaser-key',
        name: 'Teaser',
        site: 'YouTube',
        type: 'Teaser',
        official: false,
        publishedAt: null,
      },
      {
        id: '2',
        key: 'official-key',
        name: 'Official Trailer',
        site: 'YouTube',
        type: 'Trailer',
        official: true,
        publishedAt: null,
      },
    ]);

    expect(picked).toBe('official-key');
  });
});
