# FredFlix

FredFlix is a Netflix-inspired streaming discovery app built with React, TypeScript, and live TMDB data.  
It is designed as a portfolio-grade frontend project with production-minded architecture, responsive UX, and testing.

## Highlights

- Live movie/TV data from TMDB.
- Home feed with hero banner + horizontally scrollable category rails.
- URL-driven search with debounced query and pagination.
- Detailed title pages with metadata and trailer modal.
- Persistent `My List` watchlist via Zustand + localStorage.
- Error handling, loading states, accessibility basics, and responsive design.
- Core tests with Vitest + React Testing Library.

## Tech Stack

- React + TypeScript + Vite
- React Router
- TanStack Query
- Zustand
- Axios
- Framer Motion
- Vitest + React Testing Library
- ESLint (type-aware config)

## Project Structure

```text
fredflix/
  src/
    app/                # Providers, router, layout, error boundary
    pages/              # Route-level pages
    components/         # Reusable UI components
    features/
      browse/           # Home section catalog config
      watchlist/        # Zustand store and selectors
    services/tmdb/      # TMDB client, mappers, API services, query keys
    types/              # Shared interfaces and contracts
    utils/              # Formatting/image/query helpers
    hooks/              # Custom hooks
    styles/             # Design tokens, animations, global styles
    test/               # Test setup and rendering helpers
```

## Environment Variables

Copy `.env.example` to `.env` and add your token:

```bash
VITE_TMDB_READ_ACCESS_TOKEN=your_tmdb_read_access_token_here
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
VITE_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
```

TMDB read token is required for API requests.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Scripts

- `npm run dev` start Vite dev server.
- `npm run build` type-check and build production bundle.
- `npm run preview` preview production build.
- `npm run lint` run ESLint.
- `npm run test` run Vitest in watch mode.
- `npm run test:run` run Vitest once (CI mode).

## Deployment (Vercel)

1. Import repository into Vercel.
2. Set environment variable `VITE_TMDB_READ_ACCESS_TOKEN`.
3. Use default Vite build command (`npm run build`) and output directory (`dist`).
4. Deploy.

`vercel.json` includes SPA rewrite support for deep client-side routes.

## QA Checklist

- Home route loads hero and rows.
- Search route updates with `?q=` and returns results.
- Details route loads metadata and opens trailer modal.
- `My List` add/remove works and persists across refresh.
- Unknown routes render custom 404 page.
- `npm run lint`, `npm run test:run`, and `npm run build` succeed.

## Portfolio Talking Points

- Clear separation of server state (React Query) vs client state (Zustand).
- Typed API mapping layer to normalize external payloads.
- Progressive UX states (loading, empty, error, fallback media handling).
- Accessible modal behavior and keyboard-friendly row navigation.
- CI pipeline enforcing lint, test, and build quality gates.

## Credits

- Data source: [The Movie Database (TMDB)](https://www.themoviedb.org/).
- This product uses the TMDB API but is not endorsed or certified by TMDB.
