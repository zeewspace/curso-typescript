import { generateId, todayISO, posterForGenre } from './utils.js';
import type { Movie, MovieFilter, MovieInput, MovieStatus } from './types.js';

export function createMovie(input: MovieInput) {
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

export function addMovie(movies: Movie[], movie: Movie) {
  return [movie, ...movies];
}

export function removeMovie(movies: Movie[], id: string) {
  return movies.filter((m: Movie) => m.id !== id);
}

export function toggleStatus(movies: Movie[], id: string) {
  const order: Array<MovieStatus> = ['pending', 'watching', 'watched'];
  return movies.map((m) => {
    if (m.id !== id) return m;
    const next = order[(order.indexOf(m.status) + 1) % order.length] as MovieStatus;
    return { ...m, status: next };
  });
}

export function filterMovies(movies: Movie[], filter: MovieFilter) {
  if (filter === 'all') return movies;
  return movies.filter((m: Movie) => m.status === filter);
}

export function searchMovies(movies: Movie[], term: string, limit: number = 10): Movie[] {
  return movies.filter((m: Movie) => m.title.toLowerCase().includes(term.toLowerCase())).slice(0, limit);
}

// function rename(m: Movie, newTitle: string) {
//   m.id = '999'
// }

// rename({
//   id: '123',
//   title: 'Example Movie',
//   year: 2020,
//   genre: 'Action',
//   rating: 8,
//   status: 'pending',
//   poster: 'action.jpg',
//   addedAt: '2024-06-01T00:00:00Z',
// }, 'New Title');