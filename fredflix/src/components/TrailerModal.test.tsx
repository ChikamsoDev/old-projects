import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';

import { TrailerModal } from '@/components/TrailerModal';

describe('TrailerModal', () => {
  it('closes when Escape is pressed', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <TrailerModal
        isOpen
        onClose={onClose}
        title="Inception"
        youtubeKey="abcd1234"
      />
    );

    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('shows fallback copy when no trailer exists', () => {
    render(
      <TrailerModal
        isOpen
        onClose={() => undefined}
        title="Unknown Title"
        youtubeKey={null}
      />
    );

    expect(screen.getByText('No trailer was found for this title.')).toBeInTheDocument();
  });
});
