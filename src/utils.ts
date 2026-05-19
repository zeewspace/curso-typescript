export function generateId() {
  return 'm' + Math.random().toString(36).slice(2, 9);
}

export function formatRating(rating: number) {
  if (rating === null || rating === undefined) return '—';
  return rating.toFixed(1);
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function posterForGenre(genre: string) {
  const map: Record<string, string> = {
    action: '💥',
    drama: '🎭',
    comedy: '🎉',
    horror: '👻',
    scifi: '🛸',
  };
  return map[genre] || '🎬';
}
