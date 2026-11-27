export interface HomeSectionConfig {
  id: string;
  title: string;
  path: string;
  params?: Record<string, string | number | boolean>;
}

export const HOME_SECTION_CONFIGS: HomeSectionConfig[] = [
  {
    id: 'trending-now',
    title: 'Trending Now',
    path: '/trending/movie/week',
  },
  {
    id: 'popular-movies',
    title: 'Popular Movies',
    path: '/movie/popular',
  },
  {
    id: 'popular-tv',
    title: 'Popular TV Shows',
    path: '/tv/popular',
  },
  {
    id: 'top-rated',
    title: 'Top Rated Picks',
    path: '/movie/top_rated',
  },
  {
    id: 'action',
    title: 'Pulse Action',
    path: '/discover/movie',
    params: {
      with_genres: 28,
      sort_by: 'popularity.desc',
    },
  },
  {
    id: 'comedy',
    title: 'Dry Humor Cuts',
    path: '/discover/movie',
    params: {
      with_genres: 35,
      sort_by: 'popularity.desc',
    },
  },
  {
    id: 'sci-fi',
    title: 'Future Shock',
    path: '/discover/movie',
    params: {
      with_genres: 878,
      sort_by: 'popularity.desc',
    },
  },
];
