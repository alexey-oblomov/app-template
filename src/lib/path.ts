export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export function isKnownPath(pathname: string, routes: readonly { path: string }[]): boolean {
  const current = normalizePath(pathname);
  return routes.some((route) => normalizePath(route.path) === current);
}
