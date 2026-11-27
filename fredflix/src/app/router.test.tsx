import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';

import { appRoutes } from '@/app/router';

describe('app routing smoke tests', () => {
  it('renders My List route', async () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ['/my-list'],
    });

    render(<RouterProvider router={router} />);
    expect(await screen.findByRole('heading', { name: 'My List' })).toBeInTheDocument();
  });

  it('renders not-found route for unknown paths', async () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ['/missing-route'],
    });

    render(<RouterProvider router={router} />);
    expect(await screen.findByRole('heading', { name: 'That page is off the radar.' })).toBeInTheDocument();
  });
});
