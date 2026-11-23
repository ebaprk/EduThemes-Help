import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { helpAssets } from './src/site.mjs';

const buildDirectory = new URL('./dist/', import.meta.url);
await rm(buildDirectory, { recursive: true, force: true });
await cp(new URL('./public/', import.meta.url), buildDirectory, { recursive: true });
for (const [path, content] of await helpAssets()) {
  const file = new URL(path.slice(1), buildDirectory);
  await mkdir(dirname(fileURLToPath(file)), { recursive: true });
  await writeFile(file, content);
}
