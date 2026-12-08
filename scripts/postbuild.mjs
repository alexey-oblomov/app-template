import { copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * GitHub Pages отдаёт 404.html на неизвестные пути и сам ставит код 404.
 * Делаем 404.html копией index.html, чтобы отработала своя логика NotFound,
 * а не служебная страница Pages.
 */
export async function copyIndexToNotFound(distDir) {
  const source = path.join(distDir, 'index.html');

  try {
    await copyFile(source, path.join(distDir, '404.html'));
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new Error(`Не найден ${source}: сначала собери сайт командой vite build`);
    }
    throw error;
  }
}

async function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  await copyIndexToNotFound(path.join(root, 'dist'));
  console.log('404.html собран копией index.html');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
