import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import { useIsInWatchlist, useWatchlistActions } from '@/features/watchlist/watchlistSelectors';
import type { MediaItem } from '@/types/media';
import { formatReleaseYear, formatVoteAverage } from '@/utils/format';
import { buildTMDBImageUrl } from '@/utils/image';

interface HeroBannerProps {
  item: MediaItem | null;
}

export function HeroBanner({ item }: HeroBannerProps) {
  const { addItem, removeItem } = useWatchlistActions();
  const inWatchlist = useIsInWatchlist(item?.mediaType ?? 'movie', item?.id ?? -1);

  if (!item) {
    return (
      <section className="hero hero-empty">
        <div className="hero-content container">
          <p className="hero-kicker">FredFlix Spotlight</p>
          <h1>No featured title available right now.</h1>
          <p>Check your TMDB token and refresh to load live content.</p>
        </div>
      </section>
    );
  }

  const featuredItem = item;
  const imageUrl = buildTMDBImageUrl(featuredItem.backdropPath ?? featuredItem.posterPath, 'original');
  function toggleWatchlist(): void {
    if (inWatchlist) {
      removeItem(featuredItem.mediaType, featuredItem.id);
      return;
    }

    addItem({
      id: featuredItem.id,
      mediaType: featuredItem.mediaType,
      title: featuredItem.title,
      posterPath: featuredItem.posterPath,
      backdropPath: featuredItem.backdropPath,
      voteAverage: featuredItem.voteAverage,
      releaseDate: featuredItem.releaseDate,
      overview: featuredItem.overview,
    });
  }

  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      style={
        imageUrl
          ? {
              backgroundImage: `linear-gradient(110deg, rgba(6, 10, 18, 0.94) 18%, rgba(6, 10, 18, 0.6) 58%, rgba(6, 10, 18, 0.25) 100%), url(${imageUrl})`,
            }
          : undefined
      }
    >
      <div className="hero-content container">
        <p className="hero-kicker">FredFlix Spotlight</p>
        <h1>{featuredItem.title}</h1>
        <div className="hero-meta">
          <span>{featuredItem.mediaType.toUpperCase()}</span>
          <span>{formatReleaseYear(featuredItem.releaseDate)}</span>
          <span>{formatVoteAverage(featuredItem.voteAverage)} rating</span>
        </div>
        <p className="hero-overview">{featuredItem.overview || 'No overview available.'}</p>
        <div className="hero-actions">
          <Link
            className="button button-primary"
            to={`/title/${featuredItem.mediaType}/${featuredItem.id}`}
          >
            View Details
          </Link>
          <button
            type="button"
            onClick={toggleWatchlist}
            className="button button-secondary"
          >
            {inWatchlist ? 'Remove from My List' : 'Add to My List'}
          </button>
        </div>
      </div>
    </motion.section>
  );
}
