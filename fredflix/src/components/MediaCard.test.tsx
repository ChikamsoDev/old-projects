import { describe, expect, it, beforeEach } from 'vitest';
import userEvent from '@testing-library/user-event';
import { screen } from '@testing-library/react';

import { MediaCard } from '@/components/MediaCard';
import { useWatchlistStore } from '@/features/watchlist/watchlistStore';
import { renderWithProviders } from '@/test/render';

const cardItem = {
  id: 42,
  mediaType: 'movie' as const,
  title: 'Interstellar',
  overview: 'Exploration beyond the stars',
  posterPath: null,
  backdropPath: null,
  voteAverage: 8.6,
  releaseDate: '2014-11-07',
};

describe('MediaCard', () => {
  beforeEach(() => {
    useWatchlistStore.setState((state) => ({ ...state, items: [] }), true);
  });

  it('adds and removes a title from watchlist via toggle button', async () => {
    const user = userEvent.setup();
    renderWithProviders(<MediaCard item={cardItem} />);

    const addButton = screen.getByLabelText('Add Interstellar to My List');
    await user.click(addButton);
    expect(useWatchlistStore.getState().items).toHaveLength(1);

    const removeButton = screen.getByLabelText('Remove Interstellar from My List');
    await user.click(removeButton);
    expect(useWatchlistStore.getState().items).toHaveLength(0);
  });
});
