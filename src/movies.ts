import { generateId, todayISO, posterForGenre } from './utils.js';

export function createMovie(input: any) {
  return {
    id: generateId(),
    title: input.title.trim(),
    year: Number(input.year),
    genre: input.genre,
    rating: input.rating === '' || input.rating == null ? null : Number(input.rating),
    status: input.status,
    poster: posterForGenre(input.genre),
    notes: '',
    addedAt: todayISO(),
  };
}

export function addMovie(movies: any, movie: any) {
  return [movie, ...movies];
}

export function removeMovie(movies: any, id: any) {
  return movies.filter((m: any) => m.id !== id);
}

export function toggleStatus(movies: any, id: any) {
  const order = ['pending', 'watching', 'watched'];
  return movies.map((m: any) => {
    if (m.id !== id) return m;
    const next = order[(order.indexOf(m.status) + 1) % order.length];
    return { ...m, status: next };
  });
}

export function filterMovies(movies: any, filter: string) {
  if (filter === 'all') return movies;
  return movies.filter((m: any) => m.status === filter);
}

export function searchMovies(movies: any, term: string, limit: number = 10): any {
  return movies.filter((m: any) => m.title.toLowerCase().includes(term.toLowerCase())).slice(0, limit);
}