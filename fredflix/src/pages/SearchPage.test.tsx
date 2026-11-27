import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { screen } from '@testing-library/react';

import { SearchPage } from '@/pages/SearchPage';
import { renderWithProviders } from '@/test/render';
import type { MediaItem, TMDBListResponse } from '@/types/media';

const searchMediaMock = vi.fn<(query: string, page?: number) => Promise<TMDBListResponse<MediaItem>>>();

vi.mock('@/services/tmdb/tmdbService', async () => {
  const actual = await vi.importActual<typeof import('@/services/tmdb/tmdbService')>(
    '@/services/tmdb/tmdbService'
  );

  return {
    ...actual,
    searchMedia: (query: string, page?: number) => searchMediaMock(query, page),
  };
});

describe('SearchPage', () => {
  beforeEach(() => {
    searchMediaMock.mockReset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders search results from query parameter', async () => {
    searchMediaMock.mockResolvedValue({
      page: 1,
      totalPages: 1,
      totalResults: 1,
      results: [
        {
          id: 1,
          mediaType: 'movie',
          title: 'Dune',
          overview: 'Spice and prophecy',
          posterPath: null,
          backdropPath: null,
          voteAverage: 8.2,
          releaseDate: '2021-10-22',
          genreIds: [878],
        },
      ],
    });

    renderWithProviders(<SearchPage />, { route: '/search?q=dune' });

    expect(await screen.findByRole('heading', { name: 'Dune' }, { timeout: 6000 })).toBeInTheDocument();
  });
});
