import type { Movie } from "./types.js";

export function computeStats(movies: Movie[]) {
  const total = movies.length;
  const watched = movies.filter((m) => m.status === 'watched').length;
  const pending = movies.filter((m) => m.status === 'pending').length;

  const rated = movies.filter((m): m is Movie & { rating: number } => typeof m.rating === 'number');
  const avg =
    rated.length === 0
      ? null
      : rated.reduce((sum, m) => sum + m.rating, 0) / rated.length;

  return { total, watched, pending, avg };
}
