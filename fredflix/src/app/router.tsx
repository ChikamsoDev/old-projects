import { createBrowserRouter, type RouteObject } from 'react-router-dom';

import { AppLayout } from '@/app/Layout';
import { HomePage } from '@/pages/HomePage';
import { MyListPage } from '@/pages/MyListPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { SearchPage } from '@/pages/SearchPage';
import { TitleDetailsPage } from '@/pages/TitleDetailsPage';

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'search',
        element: <SearchPage />,
      },
      {
        path: 'title/:mediaType/:id',
        element: <TitleDetailsPage />,
      },
      {
        path: 'my-list',
        element: <MyListPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
];

export function createAppRouter() {
  return createBrowserRouter(appRoutes);
}

export const appRouter = createAppRouter();
