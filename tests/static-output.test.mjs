import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { test } from 'node:test';
import { staticRoutes } from '../src/routes.ts';
import { resolveSiteOrigin } from '../scripts/site-origin.mjs';

test('all 15 route files are physically deployed with different canonical metadata and resolved assets', async () => {
  const titles = new Set();
  for (const route of staticRoutes) {
    const html = await readFile(join('dist', route.path, 'index.html'), 'utf8');
    assert.ok(html.includes(`<title>${route.title}</title>`));
    assert.ok(html.includes(`rel="canonical" href="${route.path}"`));
    assert.ok(html.includes('<meta name="description" content="'));
    const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)];
    assert.equal(assets.length, 2);
    for (const asset of assets) await access(join('dist', asset[1]));
    assert.doesNotMatch(route.title + " " + route.description, /dem(?:o|ostración)|referencial|de muestra/i);
    titles.add(route.title);
  }
  assert.equal(titles.size, staticRoutes.length);
  const missing = await readFile('dist/404.html', 'utf8');
  assert.match(missing, /Página no encontrada/);
  const notices = await readFile('dist/THIRD-PARTY-NOTICES.txt', 'utf8');
  assert.match(notices, /The MIT License/);
  assert.match(notices, /The Bootstrap Authors/);
});


test('social origin uses the selected HTTPS domain and rejects malformed settings', () => {
  const automatic = { VITE_VERCEL_PROJECT_PRODUCTION_URL: 'shop.example.com', VERCEL_PROJECT_PRODUCTION_URL: 'fallback.example.com' };
  assert.equal(resolveSiteOrigin({ ...automatic, SITE_URL: 'https://explicit.example.com/' }), 'https://explicit.example.com');
  assert.equal(resolveSiteOrigin(automatic), 'https://shop.example.com');
  assert.equal(resolveSiteOrigin({ SITE_URL: ' ', VERCEL_PROJECT_PRODUCTION_URL: 'fallback.example.com' }), 'https://fallback.example.com');
  assert.equal(resolveSiteOrigin({}), null);
  for (const SITE_URL of ['http://shop.example.com', 'https://shop.example.com/path', 'shop.example.com', 'https://user@shop.example.com', 'https://shop.example.com?preview', 'https://shop.example.com/#preview']) {
    assert.throws(() => resolveSiteOrigin({ ...automatic, SITE_URL }), /Invalid SITE_URL/);
  }
  assert.throws(() => resolveSiteOrigin({ VITE_VERCEL_PROJECT_PRODUCTION_URL: 'https://wrong.example.com' }), /Invalid VITE_VERCEL_PROJECT_PRODUCTION_URL/);
});

test('shareable routes emit complete social previews only with a configured origin', async () => {
  const origin = resolveSiteOrigin();
  const imagePath = '/img/catalogo-og.jpg';
  const image = await readFile(join('dist', imagePath));
  assert.equal(image.readUInt16BE(0), 0xffd8, 'expected JPEG signature');
  assert.ok(image.length < 250_000, 'expected compact preview image');
  const missing = await readFile('dist/404.html', 'utf8');
  assert.doesNotMatch(missing, /(?:og:|twitter:)/);
  for (const route of staticRoutes) {
    const html = await readFile(join('dist', route.path, 'index.html'), 'utf8');
    if (!origin) {
      assert.doesNotMatch(html, /(?:og:|twitter:)/);
      continue;
    }
    const tags = Object.fromEntries([...html.matchAll(/<meta (?:property|name)="((?:og|twitter):[^"]+)" content="([^"]*)">/g)].map(([, key, value]) => [key, value]));
    assert.equal(tags['og:title'], route.title);
    assert.equal(tags['og:description'], route.description);
    assert.equal(tags['og:type'], 'website');
    assert.equal(tags['og:site_name'], 'TIANU');
    assert.equal(tags['og:locale'], 'es_PE');
    assert.equal(tags['og:url'], new URL(route.path, origin).href);
    assert.equal(tags['og:image'], new URL(imagePath, origin).href);
    assert.equal(tags['og:image:width'], '1200');
    assert.equal(tags['og:image:height'], '630');
    assert.equal(tags['og:image:type'], 'image/jpeg');
    assert.match(tags['og:image:alt'], /^TIANU:/);
    assert.equal(tags['twitter:card'], 'summary_large_image');
    assert.equal(tags['twitter:title'], tags['og:title']);
    assert.equal(tags['twitter:description'], tags['og:description']);
    assert.equal(tags['twitter:image'], tags['og:image']);
    assert.equal(tags['twitter:image:alt'], tags['og:image:alt']);
  }
});
