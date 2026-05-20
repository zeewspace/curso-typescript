import { seedMovies } from './data.js';
import { loadFromStorage, saveToStorage } from './storage.js';
import {
  createMovie,
  addMovie,
  removeMovie,
  toggleStatus,
  filterMovies,
} from './movies.js';
import { computeStats } from './stats.js';
import { renderMovies, renderStats } from './ui.js';
import type { Movie, MovieFilter, MovieGenre, MovieStatus } from './types.js';

let movies: Movie[] = loadFromStorage<Movie[]>() ?? seedMovies;
let currentFilter: MovieFilter = 'all';

const grid = document.getElementById('movie-grid') as HTMLElement;
const form = document.getElementById('form-add') as HTMLFormElement;
const filterButtons = document.querySelectorAll('.filter-btn');

const handlers = {
  onToggle: (id: string) => {
    movies = toggleStatus(movies, id);
    persistAndRender();
  },
  onRemove: (id: string) => {
    movies = removeMovie(movies, id);
    persistAndRender();
  },
};

function persistAndRender() {
  saveToStorage(movies);
  renderStats(computeStats(movies));
  renderMovies(grid, filterMovies(movies, currentFilter), handlers);
}

form.addEventListener('submit', (event: SubmitEvent) => {
  event.preventDefault();

  const input = {
    title: ( document.getElementById('input-title') as HTMLInputElement).value,
    year: Number((document.getElementById('input-year') as HTMLInputElement).value),
    genre: (document.getElementById('input-genre') as HTMLSelectElement).value as MovieGenre,
    rating: (document.getElementById('input-rating') as HTMLInputElement).value,
    status: (document.getElementById('input-status') as HTMLSelectElement).value as MovieStatus,
  };

  if (!input.title || !input.year || !input.genre) return;

  const movie = createMovie(input);
  movies = addMovie(movies, movie);
  persistAndRender();
  form.reset();
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = (btn as HTMLElement).dataset.filter as MovieFilter;
    persistAndRender();
  });
});

persistAndRender();
