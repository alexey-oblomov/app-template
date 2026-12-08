import { describe, expect, it } from 'vitest';
import { isKnownPath, normalizePath } from './path';

describe('normalizePath', () => {
  it('корень остаётся корнем', () => {
    expect(normalizePath('/')).toBe('/');
  });

  it('пустая строка считается корнем', () => {
    expect(normalizePath('')).toBe('/');
  });

  it('убирает хвостовой слэш', () => {
    expect(normalizePath('/oferta/')).toBe('/oferta');
  });

  it('убирает несколько хвостовых слэшей', () => {
    expect(normalizePath('/oferta//')).toBe('/oferta');
  });
});

describe('isKnownPath', () => {
  const routes = [{ path: '/' }, { path: '/oferta/' }];

  it('узнаёт корень', () => {
    expect(isKnownPath('/', routes)).toBe(true);
  });

  it('узнаёт маршрут, записанный со слэшем', () => {
    expect(isKnownPath('/oferta', routes)).toBe(true);
    expect(isKnownPath('/oferta/', routes)).toBe(true);
  });

  it('не пропускает неизвестный путь', () => {
    expect(isKnownPath('/net-takoy', routes)).toBe(false);
  });

  it('с пустым списком маршрутов не пропускает ничего', () => {
    expect(isKnownPath('/', [])).toBe(false);
  });

  it('сравнивает с учётом регистра', () => {
    expect(isKnownPath('/OFERTA', routes)).toBe(false);
  });
});
