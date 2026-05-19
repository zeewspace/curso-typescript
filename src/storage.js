const STORAGE_KEY = 'cinetrack:movies';

export function loadFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveToStorage(movies) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
}

export function clearStorage() {
  localStorage.removeItem(STORAGE_KEY);
}
