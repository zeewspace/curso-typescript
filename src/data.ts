import type { Movie, MovieGenre, MovieStatus } from "./types.js";

export const seedMovies: Movie[] = [
  {
    id: 'm1',
    title: 'Interstellar',
    year: 2014,
    genre: 'scifi',
    rating: 9.1,
    status: 'watched',
    poster: '🚀',
    notes: 'La escena del agujero negro es brutal.',
    addedAt: '2025-09-12',
  },
  {
    id: 'm2',
    title: 'The Grand Budapest Hotel',
    year: 2014,
    genre: 'comedy',
    rating: 8.5,
    status: 'watched',
    poster: '🏨',
    notes: '',
    addedAt: '2025-10-02',
  },
  {
    id: 'm3',
    title: 'Dune: Part Two',
    year: 2024,
    genre: 'scifi',
    rating: null,
    status: 'pending',
    poster: '🏜️',
    notes: '',
    addedAt: '2025-11-20',
  },
  {
    id: 'm4',
    title: 'Hereditary',
    year: 2018,
    genre: 'horror',
    rating: 8.2,
    status: 'watching',
    poster: '👁️',
    notes: 'Verla con luz encendida.',
    addedAt: '2026-01-04',
  },
  {
    id: 'm5',
    title: 'Whiplash',
    year: 2014,
    genre: 'drama',
    rating: 9.3,
    status: 'watched',
    poster: '🥁',
    notes: '',
    addedAt: '2025-08-30',
  },
  {
    id: 'm6',
    title: 'John Wick 4',
    year: 2023,
    genre: 'action',
    rating: null,
    status: 'pending',
    poster: '🔫',
    notes: '',
    addedAt: '2026-02-15',
  },
];

export const genreLabels: Record<MovieGenre, string> = {
  action: 'Acción',
  drama: 'Drama',
  comedy: 'Comedia',
  horror: 'Terror',
  scifi: 'Sci-Fi',
};

export const statusLabels: Record<MovieStatus, string> = {
  watched: 'Vista',
  pending: 'Pendiente',
  watching: 'Viendo',
};
