import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import { useIsInWatchlist, useWatchlistActions } from '@/features/watchlist/watchlistSelectors';
import type { MediaType } from '@/types/media';
import { formatReleaseYear, formatVoteAverage } from '@/utils/format';
import { buildTMDBImageUrl } from '@/utils/image';

export interface CardMedia {
  id: number;
  mediaType: MediaType;
  title: string;
  overview: string;
  posterPath: string | null;
  backdropPath: string | null;
  voteAverage: number;
  releaseDate: string | null;
}

interface MediaCardProps {
  item: CardMedia;
}

export function MediaCard({ item }: MediaCardProps) {
  const { addItem, removeItem } = useWatchlistActions();
  const isSaved = useIsInWatchlist(item.mediaType, item.id);
  const posterUrl = buildTMDBImageUrl(item.posterPath, 'w500');

  function toggleWatchlist(): void {
    if (isSaved) {
      removeItem(item.mediaType, item.id);
      return;
    }

    addItem({
      id: item.id,
      mediaType: item.mediaType,
      title: item.title,
      posterPath: item.posterPath,
      backdropPath: item.backdropPath,
      voteAverage: item.voteAverage,
      releaseDate: item.releaseDate,
      overview: item.overview,
    });
  }

  return (
    <motion.article
      className="media-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
    >
      <Link
        to={`/title/${item.mediaType}/${item.id}`}
        className="media-card-link"
        aria-label={`Open details for ${item.title}`}
      >
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={`${item.title} poster`}
            loading="lazy"
          />
        ) : (
          <div className="media-card-fallback">
            <span>{item.title}</span>
          </div>
        )}
      </Link>
      <div className="media-card-overlay">
        <h3>{item.title}</h3>
        <p>
          {formatReleaseYear(item.releaseDate)} • {formatVoteAverage(item.voteAverage)}
        </p>
      </div>
      <button
        type="button"
        className="watchlist-toggle"
        onClick={toggleWatchlist}
        aria-label={isSaved ? `Remove ${item.title} from My List` : `Add ${item.title} to My List`}
      >
        {isSaved ? '−' : '+'}
      </button>
    </motion.article>
  );
}
