export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

/**
 * Срезает базовый путь сборки: при base = '/repo/' браузер отдаёт
 * pathname '/repo/', а маршруты в site.json записаны от корня.
 * Без этого проектный сайт открывается страницей 404.
 */
export function stripBase(pathname: string, base: string): string {
  if (!base || base === '/') return pathname;

  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;

  if (pathname === cleanBase) return '/';
  if (pathname.startsWith(`${cleanBase}/`)) return pathname.slice(cleanBase.length);

  return pathname;
}

export function isKnownPath(pathname: string, routes: readonly { path: string }[]): boolean {
  const current = normalizePath(pathname);
  return routes.some((route) => normalizePath(route.path) === current);
}