import { generateId, todayISO, posterForGenre } from './utils.js';

export function createMovie(input) {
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

export function addMovie(movies, movie) {
  return [movie, ...movies];
}

export function removeMovie(movies, id) {
  return movies.filter((m) => m.id !== id);
}

export function toggleStatus(movies, id) {
  const order = ['pending', 'watching', 'watched'];
  return movies.map((m) => {
    if (m.id !== id) return m;
    const next = order[(order.indexOf(m.status) + 1) % order.length];
    return { ...m, status: next };
  });
}

export function filterMovies(movies, filter) {
  if (filter === 'all') return movies;
  return movies.filter((m) => m.status === filter);
}
