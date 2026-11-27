export function formatReleaseYear(date: string | null): string {
  if (!date) {
    return 'TBA';
  }

  return date.slice(0, 4);
}

export function formatVoteAverage(voteAverage: number): string {
  return Number.isFinite(voteAverage) ? voteAverage.toFixed(1) : '0.0';
}

export function formatRuntime(minutes: number | null): string {
  if (!minutes || minutes <= 0) {
    return 'Runtime unavailable';
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) {
    return `${remainingMinutes}m`;
  }

  return `${hours}h ${remainingMinutes}m`;
}
