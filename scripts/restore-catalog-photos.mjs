import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export function restoreCatalogPhotos() {
  const root = dirname(dirname(fileURLToPath(import.meta.url)));
  const source = join(root, 'assets-encoded', 'catalogo-2026-12-30.json');
  if (!existsSync(source)) return;
  const files = JSON.parse(readFileSync(source, 'utf8'));
  for (const [path, data] of Object.entries(files)) {
    if (!path.startsWith('public/fotos/catalogo/') || path.includes('..') || !path.endsWith('.webp')) {
      throw new Error('Invalid catalog photo path: ' + path);
    }
    const dest = join(root, path);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, Buffer.from(String(data), 'base64'));
  }
}
