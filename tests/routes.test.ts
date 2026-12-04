import assert from 'node:assert/strict';
import {test} from 'node:test';
import { products } from '../src/features/catalog/catalog.ts';
import { catalogHref, productHref, readPage, staticRoutes } from '../src/routes.ts';

test('only home, catalog/category and known product slugs resolve', () => {
  assert.deepEqual(readPage('/'), {kind:'home'});
  assert.deepEqual(readPage('/catalogo'), {kind:'catalog',audience:'Todos', style:'Todos los estilos', query:''});
  assert.deepEqual(readPage('/catalogo/hombres/'), {kind:'catalog',audience:'Hombres', style:'Todos los estilos', query:''});
  assert.deepEqual(readPage('/catalogo/mujeres'), {kind:'catalog',audience:'Mujeres', style:'Todos los estilos', query:''});
  assert.deepEqual(readPage('/catalogo/unisex/'), {kind:'catalog',audience:'Unisex', style:'Todos los estilos', query:''});
  assert.deepEqual(readPage('/catalogo/producto/no-existe'), {kind:'missing'});
  assert.deepEqual(readPage('/catalogo/constructor/'), {kind:'missing'});
  assert.deepEqual(readPage('/otra-ruta'), {kind:'missing'});
});

test('style and query round-trip in a real catalog URL; unknown values are discarded', () => {
  const url = new URL(catalogHref('Mujeres','Running urbano','azul & crema'), 'https://example.test');
  assert.equal(url.pathname, '/catalogo/mujeres/');
  assert.deepEqual(readPage(url.pathname,url.search), {kind:'catalog',audience:'Mujeres',style:'Running urbano',query:'azul & crema'});
  assert.deepEqual(readPage('/catalogo/?wrong/', '?estilo=__proto__'), {kind:'missing'});
  assert.deepEqual(readPage('/catalogo','?estilo=__proto__'), {kind:'catalog',audience:'Todos',style:'Todos los estilos',query:''});
});

test('each product has one canonical static route and retains category context for returning', () => {
  assert.equal(staticRoutes.length, 15);
  assert.equal(new Set(staticRoutes.map(route => route.path)).size, staticRoutes.length);
  for (const product of products) {
    const canonical = productHref(product);
    assert.equal(staticRoutes.filter(route => route.path === canonical).length, 1);
    const from = {audience: product.audience, style: product.style, query: 'urbano'};
    const url = new URL(productHref(product, from), 'https://example.test');
    assert.equal(url.pathname, canonical);
    assert.deepEqual(readPage(url.pathname,url.search), {kind:'product',product,from});
  }
});
