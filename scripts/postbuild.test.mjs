import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { copyIndexToNotFound } from './postbuild.mjs';

async function withTempDir(run) {
  const dir = await mkdtemp(path.join(tmpdir(), 'app-template-'));
  try {
    await run(dir);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

describe('copyIndexToNotFound', () => {
  it('копирует index.html в 404.html', async () => {
    await withTempDir(async (dir) => {
      await writeFile(path.join(dir, 'index.html'), '<html>app</html>', 'utf8');

      await copyIndexToNotFound(dir);

      expect(await readFile(path.join(dir, '404.html'), 'utf8')).toBe('<html>app</html>');
    });
  });

  it('падает с понятным сообщением, если сборки нет', async () => {
    await withTempDir(async (dir) => {
      await expect(copyIndexToNotFound(dir)).rejects.toThrow(/index\.html/);
    });
  });
});
