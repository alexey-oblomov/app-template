import { describe, expect, it } from 'vitest';
import { isKnownPath, normalizePath, stripBase } from './path';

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

describe('stripBase', () => {
  it('без базового пути ничего не меняет', () => {
    expect(stripBase('/', '/')).toBe('/');
    expect(stripBase('/oferta/', '/')).toBe('/oferta/');
    expect(stripBase('/oferta/', '')).toBe('/oferta/');
  });

  it('корень проектного сайта превращает в слэш', () => {
    expect(stripBase('/test-tips/', '/test-tips/')).toBe('/');
    expect(stripBase('/test-tips', '/test-tips/')).toBe('/');
  });

  it('срезает префикс у вложенного пути', () => {
    expect(stripBase('/test-tips/oferta/', '/test-tips/')).toBe('/oferta/');
  });

  it('не трогает путь, который только похож на префикс', () => {
    expect(stripBase('/test-tips-other/', '/test-tips/')).toBe('/test-tips-other/');
  });

  it('работает с базой без хвостового слэша', () => {
    expect(stripBase('/repo/', '/repo')).toBe('/');
    expect(stripBase('/repo/x', '/repo')).toBe('/x');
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

  it('после stripBase корень проектного сайта считается известным', () => {
    expect(isKnownPath(stripBase('/test-tips/', '/test-tips/'), routes)).toBe(true);
  });
});