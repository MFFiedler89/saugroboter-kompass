// Run after building: offer outages must not de-index substantive buying guides.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
if (process.env.DEMO !== '1') {
  const files = [];
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) await walk(path);
      else if (entry.name === 'index.html') files.push(path);
    }
  }
  await walk('dist');
  let checked = 0;
  for (const path of files) {
    const html = await readFile(path, 'utf8');
    if (!html.includes('data-reader-article')) continue;
    checked++;
    if (/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
      throw new Error(`Editorial buying guide unexpectedly excluded from indexing: ${path}`);
    }
  }
  if (checked < 8) throw new Error('Missing editorial comparison pages in build');
  console.log(`${checked} editorial comparison pages remain indexable independently of offers.`);
}
