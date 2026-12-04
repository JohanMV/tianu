import type { Product } from './catalog.ts';

export function galleryImages(product: Product) {
  const [first, ...rest] = product.photos;
  const describe = (id: string, index: number) => ({
    id,
    alt: `${product.name}, ${product.color}, foto ${index + 1}`,
  });
  return [describe(first, 0), ...rest.map((id, index) => describe(id, index + 1))] as const;
}

export function recommendations(items: readonly Product[], current: Product): { kind: 'style' | 'audience'; items: Product[] } {
  const other = items.filter(item => item.id !== current.id);
  const sameStyle = other.filter(item => item.style === current.style);
  return sameStyle.length
    ? {kind: 'style', items: sameStyle}
    : {kind: 'audience', items: other.filter(item => item.audience === current.audience)};
}
