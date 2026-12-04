import assert from 'node:assert/strict';
import { test } from 'node:test';
import { changeCart, featuredProducts, filterProducts, getCart, getTotal, orderUrl, products, resolveCart, saveCart, shippingInquiryUrl } from '../src/features/catalog/catalog.ts';

test('search filters combine audience, style, brand, accents and case', () => {
  assert.equal(filterProducts(products,'Todos','Todos los estilos','').length, 10);
  assert.deepEqual(filterProducts(products,'Mujeres','Clásicas',' PÚMA  plata ').map(p => p.id), ['metro']);
  assert.equal(filterProducts(products,'Hombres','Skate','nike').length, 0);
  assert.deepEqual(filterProducts(products,'Unisex','Skate','').map(p => p.id), ['canvas']);
  assert.deepEqual(filterProducts(products,'Todos','Retro','CREMA VERDE').map(p => p.id), ['retro']);
});
test('each style includes the expected full-catalog results', () => {
  assert.deepEqual(filterProducts(products,'Todos','Clásicas','').map(p => p.id), ['court','metro','district-court']);
  assert.deepEqual(filterProducts(products,'Todos','Retro','').map(p => p.id), ['retro','blush-retro']);
  assert.deepEqual(filterProducts(products,'Todos','Running urbano','').map(p => p.id), ['pulse','asphalt-runner']);
  assert.deepEqual(filterProducts(products,'Todos','Skate','').map(p => p.id), ['canvas','shift','luna-street']);
  assert.equal(filterProducts(products,'Todos','Todos los estilos','').length, 10);
});
test('shipping inquiry uses authorized WhatsApp and asks about the zone', () => {
  const url = new URL(shippingInquiryUrl());
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, '/51916842610');
  assert.match(url.searchParams.get('text') ?? '', /envío y pago contra entrega para mi zona/);
  assert.doesNotMatch(url.searchParams.get('text') ?? '', /dem(?:o|ostración)|probando|muestra/i);
});
test('home keeps its original six highlights, and new models match gender, brand and size', () => {
  assert.deepEqual(featuredProducts.map(p => p.id), ['court','metro','retro','pulse','canvas','shift']);
  assert.deepEqual(filterProducts(products, 'Hombres', 'Todos los estilos', 'colección urbana 44').map(p => p.id), ['district-court','asphalt-runner']);
  assert.deepEqual(filterProducts(products, 'Mujeres', 'Todos los estilos', 'colección urbana 35').map(p => p.id), ['blush-retro','luna-street']);
  assert.deepEqual(filterProducts(products, 'Unisex', 'Todos los estilos', 'colección urbana'), []);
});

test('cart quantities group by SKU and size, validate sizes, and remove only selected line', () => {
  let cart = changeCart([], 'court', 37, 1);
  cart = changeCart(cart, 'court', 37, 1);
  cart = changeCart(cart, 'court', 38, 1);
  cart = changeCart(cart, 'court', 9, 5);
  const lines = resolveCart(cart);
  assert.equal(lines.length, 2);
  assert.deepEqual(lines.map(line => [line.size,line.qty]), [[37,2],[38,1]]);
  assert.equal(getTotal(lines), 839.7);
  assert.deepEqual(changeCart(cart,'court',37,-2), [{id:'court',size:38,qty:1}]);
  assert.equal(changeCart(cart,'court',37,150)[0]?.qty, 99);
});
test('WhatsApp targets the authorized number and encodes the order without a testing label', () => {
  const url = new URL(orderUrl(resolveCart(changeCart([], 'metro', 36, 2))));
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, '/51916842610');
  const body = url.searchParams.get('text') ?? '';
  assert.match(body, /Quisiera hacer este pedido:/);
  assert.doesNotMatch(body, /dem(?:o|ostración)|probar|referencial|muestra/i);
  assert.match(body, /2 × Metro Club \(Puma\), talla EU 36/);
  assert.match(body, /479[.,]80/);
});
test('cart storage round-trips, merges duplicates and ignores invalid data', () => {
  const storage = new Map<string,string>();
  Object.defineProperty(globalThis,'localStorage',{ configurable:true, value: {
    getItem: (key:string) => storage.get(key) ?? null,
    setItem: (key:string, value:string) => storage.set(key,value),
  }});
  storage.set(['pisada-de', 'mo-cart-v1'].join(''), JSON.stringify([{id:'court',size:37,qty:1}]));
  assert.deepEqual(getCart(),[{id:'court',size:37,qty:1}]);
  storage.clear();
  saveCart([{id:'court',size:36,qty:2},{id:'court',size:36,qty:1},{id:'court',size:1,qty:5}]);
  assert.deepEqual(getCart(),[{id:'court',size:36,qty:3}]);
  const key = [...storage.keys()][0]!;
  storage.set(key,'{');
  assert.deepEqual(getCart(),[]);
});
