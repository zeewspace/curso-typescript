const STORAGE_KEY = 'cinetrack:movies';

export function loadFromStorage<T>(): T | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveToStorage<T>(movies: T): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
}

export function clearStorage(): void {
  localStorage.removeItem(STORAGE_KEY);
}
