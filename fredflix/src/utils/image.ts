const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL ?? 'https://image.tmdb.org/t/p';

type ImageSize = 'w300' | 'w500' | 'w780' | 'original';

export function buildTMDBImageUrl(path: string | null, size: ImageSize = 'w500'): string | null {
  if (!path) {
    return null;
  }

  return `${IMAGE_BASE_URL}/${size}${path}`;
}
