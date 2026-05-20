import { genreLabels, statusLabels } from './data.js';
import type { Movie, MovieHandler } from './types.js';
import { formatRating } from './utils.js';

export function renderMovies(container: HTMLElement, movies: Movie[], handlers: MovieHandler) {
  container.innerHTML = '';

  if (movies.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = 'No hay películas para mostrar. ¡Añade la primera!';
    container.appendChild(empty);
    return;
  }

  for (const movie of movies) {
    const card = buildMovieCard(movie, handlers);
    container.appendChild(card);
  }
}

function buildMovieCard(movie: Movie, handlers: MovieHandler) {
  const card = document.createElement('article');
  card.className = 'movie-card';

  card.innerHTML = `
    <div class="movie-poster">${movie.poster}</div>
    <div class="movie-body">
      <h3 class="movie-title">${escapeHtml(movie.title)}</h3>
      <div class="movie-meta">
        <span>${movie.year}</span>
        <span>•</span>
        <span>${genreLabels[movie.genre]}</span>
      </div>
      <div class="movie-meta">
        <span class="badge badge-${movie.status}">${statusLabels[movie.status]}</span>
        <span class="movie-rating">★ ${formatRating(movie.rating!)}</span>
      </div>
      <div class="movie-actions">
        <button class="btn-icon" data-action="toggle">Cambiar estado</button>
        <button class="btn-icon danger" data-action="remove">Eliminar</button>
      </div>
    </div>
  `;

  (card.querySelector('[data-action="toggle"]') as HTMLElement).addEventListener('click', () => {
    handlers.onToggle(movie.id);
  });
  (card.querySelector('[data-action="remove"]') as HTMLElement).addEventListener('click', () => {
    handlers.onRemove(movie.id);
  });

  return card;
}

export function renderStats(stats: any) {
  (document.getElementById('stat-total') as HTMLElement).textContent = String(stats.total);
  (document.getElementById('stat-watched') as HTMLElement).textContent = String(stats.watched);
  (document.getElementById('stat-pending') as HTMLElement).textContent = String(stats.pending);
  (document.getElementById('stat-avg') as HTMLElement).textContent =
    stats.avg === null ? '—' : stats.avg.toFixed(1);
}

function escapeHtml(str: string) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
