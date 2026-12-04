import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { staticRoutes } from '../src/routes.ts';
import { resolveSiteOrigin } from './site-origin.mjs';

const siteOrigin = resolveSiteOrigin();
const built = await readFile('dist/index.html', 'utf8');
const escapeHtml = (value) => value.replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
function socialMetadata(route) {
  if (!siteOrigin) return '';
  const imageUrl = new URL('/img/catalogo-og.jpg', siteOrigin).href;
  const imageAlt = 'TIANU: zapatillas urbanas en una escalera de concreto.';
  const openGraph = {
    'og:title': route.title,
    'og:description': route.description,
    'og:type': 'website',
    'og:site_name': 'TIANU',
    'og:locale': 'es_PE',
    'og:url': new URL(route.path, siteOrigin).href,
    'og:image': imageUrl,
    'og:image:alt': imageAlt,
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:image:type': 'image/jpeg',
  };
  const twitter = {
    'twitter:card': 'summary_large_image',
    'twitter:title': route.title,
    'twitter:description': route.description,
    'twitter:image': imageUrl,
    'twitter:image:alt': imageAlt,
  };
  const tags = (values, attribute) => Object.entries(values).map(([key, value]) =>
    `<meta ${attribute}="${key}" content="${escapeHtml(value)}">`).join('');
  return tags(openGraph, 'property') + tags(twitter, 'name');
}

function withMetadata(route, canonical = true) {
  let html = built
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(route.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${escapeHtml(route.description)}">`);
  if (canonical) html = html.replace('</head>', `<link rel="canonical" href="${escapeHtml(route.path)}">${socialMetadata(route)}</head>`);
  return html;
}
for (const route of staticRoutes) {
  const directory = join('dist', route.path);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, 'index.html'), withMetadata(route));
}
await writeFile('dist/404.html', withMetadata({ title: 'Página no encontrada | TIANU', description: 'Vuelve al catálogo de TIANU.' }, false));
console.log(`Generated ${staticRoutes.length} static storefront routes and 404.html.`);
