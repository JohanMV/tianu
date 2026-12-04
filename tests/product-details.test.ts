import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { products, type Product } from '../src/features/catalog/catalog.ts';
import { galleryImages, recommendations } from '../src/features/catalog/productDetails.ts';

test('all products retain their ordered photos and every WebP exists', () => {
  for (const product of products) {
    const images = galleryImages(product);
    assert.deepEqual(images.map(image => image.id), [product.id, `${product.slug}-front`, `${product.slug}-rear`]);
    assert.equal(new Set(images.map(image => image.id)).size, images.length);
    images.forEach((image, index) => {
      assert.ok(existsSync(new URL(`../public/img/${image.id}.webp`, import.meta.url)));
      assert.equal(image.alt, `${product.name}, ${product.color}, foto ${index + 1}`);
    });
  }
});

test('gallery accepts one photo without inventing other views', () => {
  const product = { ...products[0]!, photos: ['solo-detalle'] } satisfies Product;
  assert.deepEqual(galleryImages(product).map(image => image.id), ['solo-detalle']);
});

test('gallery preserves custom order and numbering beyond three photos', () => {
  const photos = ['costura', 'lateral', 'suela', 'detalle-a', 'entorno'] as const;
  const product = { ...products[0]!, photos } satisfies Product;
  const images = galleryImages(product);
  assert.deepEqual(images.map(image => image.id), photos);
  assert.ok(images[4]?.alt.endsWith('foto 5'));
});

test('recommendations prefer genuine matching styles and exclude the open model', () => {
  for (const product of products) {
    const related = recommendations(products, product);
    assert.ok(related.items.every(item => item.id !== product.id));
    assert.equal(related.kind, products.some(item => item.id !== product.id && item.style === product.style) ? 'style' : 'audience');
    assert.ok(related.items.every(item => related.kind === 'style' ? item.style === product.style : item.audience === product.audience));
  }
  assert.deepEqual(recommendations(products, products.find(item => item.id === 'court')!).items.map(item => item.id), ['metro','district-court']);
  assert.deepEqual(recommendations(products, products.find(item => item.id === 'pulse')!).items.map(item => item.id), ['asphalt-runner']);
});

test('every product has a distinct short visual description', () => {
  assert.equal(new Set(products.map(product => product.description)).size, products.length);
  for (const product of products) {
    assert.ok(product.description.length > 35 && product.description.length < 125);
    assert.doesNotMatch(product.description, /(?:en stock|disponible|garantía|cuero genuino)/i);
  }
});
