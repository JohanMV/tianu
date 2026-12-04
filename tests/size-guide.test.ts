import assert from 'node:assert/strict';
import test from 'node:test';
import { getSizeGuide } from '../src/features/catalog/sizeGuide.ts';
import { products } from '../src/features/catalog/catalog.ts';

test('guide only displays listed sizes with documented lengths', () => {
  const court = products.find(product => product.slug === 'court-low')!;
  const nike = getSizeGuide(court)!;
  assert.deepEqual(nike.rows.map(row => row.size), [36, 38, 39, 40, 41, 42, 43]);
  assert.equal(nike.rows.find(row => row.size === 40)?.length, 24.6);
  assert.equal(nike.partial, true);
});

test('guide uses different charts for different brands and skips undocumented models', () => {
  const vans = getSizeGuide(products.find(product => product.slug === 'canvas-street')!)!;
  assert.equal(vans.rows.find(row => row.size === 40)?.length, 25.4);
  const district = products.find(product => product.slug === 'district-court')!;
  assert.equal(getSizeGuide(district), null);
});
