import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createServer } from 'vite';

const output = process.argv[2] ?? 'dist';
const entry = join(output, 'index.html');
const template = await readFile(entry, 'utf8');
const server = await createServer({
  mode: 'production',
  appType: 'custom',
  server: { middlewareMode: true, watch: null, ws: false, hmr: false },
  ssr: { noExternal: ['gsap', '@gsap/react'] },
});

try {
  const { renderHomepage } = await server.ssrLoadModule('/src/site/render.jsx');
  const { body, metadata, robots, sitemap } = renderHomepage();
  await Promise.all([
    writeFile(entry, template
      .replace(/<title>.*?<\/title>/s, () => metadata)
      .replace('<div id="root"></div>', () => `<div id="root" data-prerendered="/">${body}</div>`)),
    writeFile(join(output, 'robots.txt'), robots),
    writeFile(join(output, 'sitemap.xml'), sitemap),
  ]);
  console.log('Prerendered the Aranya homepage.');
} finally {
  await server.close();
}
