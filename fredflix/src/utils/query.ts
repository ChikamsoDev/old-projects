import type { MediaType } from '@/types/media';

export function parseMediaType(value: string | undefined): MediaType | null {
  if (value === 'movie' || value === 'tv') {
    return value;
  }

  return null;
}

export function parseNumericParam(value: string | undefined): number | null {
  if (!value) {
    return null;
  }

  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : null;
}
