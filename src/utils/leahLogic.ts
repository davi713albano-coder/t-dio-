export const MIN_DAILY_STARS = 100;
export const MAX_DAILY_STARS = 1000;

export function sanitizeMemberName(raw: string, fallback = 'Visitante'): string {
  const cleaned = raw.trim().replace(/\s+/g, ' ');
  return cleaned.length > 0 ? cleaned.slice(0, 32) : fallback;
}

export function formatWelcomeMessage(
  template: string,
  user: string,
  guild: string,
  total: number
): string {
  return template
    .replaceAll('{user}', user)
    .replaceAll('{guild}', guild)
    .replaceAll('{total}', String(total));
}

export function rollDailyStars(randomValue: number): number {
  const clamped = Math.min(Math.max(randomValue, 0), 0.999999);
  const span = MAX_DAILY_STARS - MIN_DAILY_STARS + 1;
  return MIN_DAILY_STARS + Math.floor(clamped * span);
}

export function getNextLetterIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return (current + 1) % total;
}

export function getMemberInitials(name: string): string {
  const safe = sanitizeMemberName(name, 'V');
  const parts = safe.split(' ').filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
