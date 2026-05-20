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
import type { Movie } from './types.js';

let movies: Movie[] = loadFromStorage<Movie[]>() ?? seedMovies;
let currentFilter = 'all';

const grid = document.getElementById('movie-grid') as HTMLElement;
const form = document.getElementById('form-add') as HTMLFormElement;
const filterButtons = document.querySelectorAll('.filter-btn');

const handlers = {
  onToggle: (id) => {
    movies = toggleStatus(movies, id);
    persistAndRender();
  },
  onRemove: (id) => {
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
    year: (document.getElementById('input-year') as HTMLInputElement).value,
    genre: (document.getElementById('input-genre') as HTMLSelectElement).value,
    rating: (document.getElementById('input-rating') as HTMLInputElement).value,
    status: (document.getElementById('input-status') as HTMLSelectElement).value,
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
    currentFilter = btn.dataset.filter;
    persistAndRender();
  });
});

persistAndRender();
