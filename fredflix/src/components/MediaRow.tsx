import { useMemo, useRef, type KeyboardEvent } from 'react';

import { ErrorState } from '@/components/ErrorState';
import { MediaCard, type CardMedia } from '@/components/MediaCard';
import type { AppError } from '@/types/api';

interface MediaRowProps {
  title: string;
  items: CardMedia[];
  error?: AppError | null;
}

const SCROLL_DELTA = 900;

export function MediaRow({ title, items, error = null }: MediaRowProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const safeItems = useMemo(() => items.slice(0, 20), [items]);

  function scrollTrack(direction: 'left' | 'right'): void {
    const node = trackRef.current;
    if (!node) {
      return;
    }

    node.scrollBy({
      left: direction === 'left' ? -SCROLL_DELTA : SCROLL_DELTA,
      behavior: 'smooth',
    });
  }

  function onRowKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollTrack('right');
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollTrack('left');
    }
  }

  return (
    <section className="media-row">
      <div className="row-header">
        <h2>{title}</h2>
        <div className="row-controls">
          <button
            type="button"
            className="row-arrow"
            onClick={() => scrollTrack('left')}
            aria-label={`Scroll ${title} left`}
          >
            ‹
          </button>
          <button
            type="button"
            className="row-arrow"
            onClick={() => scrollTrack('right')}
            aria-label={`Scroll ${title} right`}
          >
            ›
          </button>
        </div>
      </div>
      {error ? (
        <ErrorState
          title="Row unavailable"
          message={error.message}
        />
      ) : safeItems.length === 0 ? (
        <div className="row-empty">No titles available in this category.</div>
      ) : (
        <div
          className="row-track"
          tabIndex={0}
          ref={trackRef}
          onKeyDown={onRowKeyDown}
          aria-label={`${title} titles`}
        >
          {safeItems.map((item) => (
            <MediaCard
              key={`${item.mediaType}-${item.id}`}
              item={item}
            />
          ))}
        </div>
      )}
    </section>
  );
}
