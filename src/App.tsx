import site from './site.json';
import { isKnownPath, stripBase } from './lib/path';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';

/**
 * Пока в шаблоне одна страница, маршрутизация сводится к проверке пути.
 * Неизвестный путь получает NotFound — это же поведение даёт 404.html,
 * который собирается копией index.html (см. scripts/postbuild.mjs).
 *
 * stripBase обязателен: у проектного сайта GitHub Pages адрес выглядит как
 * /<repo>/, а маршруты описаны от корня.
 */
export function App() {
  const route = stripBase(window.location.pathname, import.meta.env.BASE_URL);

  return isKnownPath(route, site.routes) ? <Home /> : <NotFound />;
}