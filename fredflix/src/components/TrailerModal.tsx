import { useEffect, useRef } from 'react';

import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  youtubeKey: string | null;
}

const FOCUSABLE_SELECTOR =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function TrailerModal({ isOpen, onClose, title, youtubeKey }: TrailerModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first?.focus();

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && focusable.length > 1) {
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-label={`Trailer for ${title}`}
        onClick={(event) => event.stopPropagation()}
        ref={dialogRef}
      >
        <div className="modal-header">
          <h2>{title}</h2>
          <button
            type="button"
            className="button button-secondary compact"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        {youtubeKey ? (
          <div className="trailer-frame-wrap">
            <iframe
              title={`${title} trailer`}
              src={`https://www.youtube.com/embed/${youtubeKey}?autoplay=1`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <p className="modal-empty">No trailer was found for this title.</p>
        )}
      </div>
    </div>
  );
}
