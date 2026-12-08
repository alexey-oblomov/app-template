import site from './site.json';
import { isKnownPath } from './lib/path';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';

/**
 * Пока в шаблоне одна страница, маршрутизация сводится к проверке пути.
 * Неизвестный путь получает NotFound — это же поведение даёт 404.html,
 * который собирается копией index.html (см. scripts/postbuild.mjs).
 */
export function App() {
  return isKnownPath(window.location.pathname, site.routes) ? <Home /> : <NotFound />;
}
