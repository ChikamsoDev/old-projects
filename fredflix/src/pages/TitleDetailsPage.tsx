import { useMemo, useState } from 'react';

import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';

import { ErrorState } from '@/components/ErrorState';
import { PageSpinner } from '@/components/PageSpinner';
import { TrailerModal } from '@/components/TrailerModal';
import { useIsInWatchlist, useWatchlistActions } from '@/features/watchlist/watchlistSelectors';
import { pickTrailerKey } from '@/services/tmdb/mappers';
import { queryKeys } from '@/services/tmdb/queryKeys';
import { getMediaDetails, getMediaVideos } from '@/services/tmdb/tmdbService';
import { formatReleaseYear, formatRuntime, formatVoteAverage } from '@/utils/format';
import { buildTMDBImageUrl } from '@/utils/image';
import { parseMediaType, parseNumericParam } from '@/utils/query';

export function TitleDetailsPage() {
  const { mediaType: rawMediaType, id: rawId } = useParams();
  const mediaType = parseMediaType(rawMediaType);
  const id = parseNumericParam(rawId);
  const [isTrailerOpen, setTrailerOpen] = useState(false);
  const { addItem, removeItem } = useWatchlistActions();
  const inWatchlist = useIsInWatchlist(mediaType ?? 'movie', id ?? -1);

  const isValidRoute = Boolean(mediaType && id);

  const detailsQuery = useQuery({
    queryKey: mediaType && id ? queryKeys.mediaDetails(mediaType, id) : ['invalid-details'],
    queryFn: () => getMediaDetails(mediaType!, id!),
    enabled: isValidRoute,
  });

  const videosQuery = useQuery({
    queryKey: mediaType && id ? queryKeys.mediaVideos(mediaType, id) : ['invalid-videos'],
    queryFn: () => getMediaVideos(mediaType!, id!),
    enabled: isValidRoute,
  });

  const trailerKey = useMemo(() => pickTrailerKey(videosQuery.data ?? []), [videosQuery.data]);

  if (!isValidRoute) {
    return (
      <section className="container page-pad">
        <ErrorState
          title="Title route not found"
          message="The requested media path is invalid."
        />
      </section>
    );
  }

  if (detailsQuery.isPending) {
    return (
      <section className="container page-pad">
        <PageSpinner label="Loading title details..." />
      </section>
    );
  }

  if (detailsQuery.isError || !detailsQuery.data) {
    return (
      <section className="container page-pad">
        <ErrorState
          title="Unable to load title details"
          message={detailsQuery.error instanceof Error ? detailsQuery.error.message : 'Unknown title details error'}
          onAction={() => {
            void detailsQuery.refetch();
          }}
        />
      </section>
    );
  }

  const details = detailsQuery.data;
  const backgroundImage = buildTMDBImageUrl(details.backdropPath, 'original');
  function toggleWatchlist(): void {
    if (inWatchlist) {
      removeItem(details.mediaType, details.id);
      return;
    }

    addItem({
      id: details.id,
      mediaType: details.mediaType,
      title: details.title,
      posterPath: details.posterPath,
      backdropPath: details.backdropPath,
      voteAverage: details.voteAverage,
      releaseDate: details.releaseDate,
      overview: details.overview,
    });
  }

  return (
    <div className="details-page">
      <motion.section
        className="details-hero"
        style={
          backgroundImage
            ? {
                backgroundImage: `linear-gradient(170deg, rgba(6, 10, 18, 0.92), rgba(6, 10, 18, 0.5)), url(${backgroundImage})`,
              }
            : undefined
        }
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="container details-hero-content">
          <Link
            to="/"
            className="back-link"
          >
            ← Back to Browse
          </Link>
          <p className="eyebrow">Title Details</p>
          <h1>{details.title}</h1>
          {details.tagline && <p className="tagline">{details.tagline}</p>}
          <div className="details-meta">
            <span>{details.mediaType.toUpperCase()}</span>
            <span>{formatReleaseYear(details.releaseDate)}</span>
            <span>{formatVoteAverage(details.voteAverage)} rating</span>
            <span>{formatRuntime(details.runtimeMinutes)}</span>
            {details.numberOfSeasons && <span>{details.numberOfSeasons} seasons</span>}
          </div>
          <p className="details-overview">{details.overview || 'No overview available.'}</p>
          <div className="details-actions">
            <button
              type="button"
              className="button button-primary"
              onClick={() => setTrailerOpen(true)}
            >
              Play Trailer
            </button>
            <button
              type="button"
              className="button button-secondary"
              onClick={toggleWatchlist}
            >
              {inWatchlist ? 'Remove from My List' : 'Add to My List'}
            </button>
          </div>
          <div className="genre-chips">
            {details.genres.length > 0 ? (
              details.genres.map((genre) => <span key={genre.id}>{genre.name}</span>)
            ) : (
              <span>Genre unavailable</span>
            )}
          </div>
        </div>
      </motion.section>
      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setTrailerOpen(false)}
        title={details.title}
        youtubeKey={trailerKey}
      />
    </div>
  );
}
