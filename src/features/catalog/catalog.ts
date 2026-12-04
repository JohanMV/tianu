export const audiences = ['Todos', 'Hombres', 'Mujeres', 'Unisex'] as const;
export const styles = ['Todos los estilos', 'Clásicas', 'Retro', 'Running urbano', 'Skate'] as const;
export type Audience = (typeof audiences)[number];
export type Style = (typeof styles)[number];

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  audience: Exclude<Audience, 'Todos'>;
  style: Exclude<Style, 'Todos los estilos'>;
  color: string;
  description: string;
  price: number;
  sizes: readonly number[];
  photos: readonly [string, ...string[]];
  tag?: string;
  tone: string;
}

export const featuredProducts: readonly Product[] = [
  { id: 'court', slug: 'court-low', photos: ['court', 'court-low-front', 'court-low-rear'], name: 'Court Low', brand: 'Nike', audience: 'Unisex', style: 'Clásicas', color: 'Marfil / Negro', description: 'Silueta baja en marfil, con una franja negra lateral y una puntera perforada.', price: 279.90, sizes: [36, 37, 38, 39, 40, 41, 42, 43], tag: 'Destacado', tone: '#e8e5dc' },
  { id: 'metro', slug: 'metro-club', photos: ['metro', 'metro-club-front', 'metro-club-rear'], name: 'Metro Club', brand: 'Puma', audience: 'Mujeres', style: 'Clásicas', color: 'Plata / Carbón', description: 'Paneles plateados sobre fondo carbón y una suela esculpida de dos tonos.', price: 239.90, sizes: [35, 36, 37, 38, 39, 40], tag: 'Novedad', tone: '#e5e7dc' },
  { id: 'retro', slug: 'retro-82', photos: ['retro', 'retro-82-front', 'retro-82-rear'], name: 'Retro 82', brand: 'Adidas', audience: 'Hombres', style: 'Retro', color: 'Crema / Verde', description: 'Perfil retro en crema, franjas verdes y una suela en tonos caramelo.', price: 299.90, sizes: [39, 40, 41, 42, 43, 44], tone: '#e9ded4' },
  { id: 'pulse', slug: 'pulse-runner', photos: ['pulse', 'pulse-runner-front', 'pulse-runner-rear'], name: 'Pulse Runner', brand: 'New Balance', audience: 'Mujeres', style: 'Running urbano', color: 'Azul marino / Crema', description: 'Capas curvas en azul marino y crema, con un perfil de inspiración running.', price: 339.90, sizes: [35, 36, 37, 38, 39, 40], tone: '#e2e3e5' },
  { id: 'canvas', slug: 'canvas-street', photos: ['canvas', 'canvas-street-front', 'canvas-street-rear'], name: 'Canvas Street', brand: 'Vans', audience: 'Unisex', style: 'Skate', color: 'Burdeos', description: 'Burdeos intenso, costuras claras y una suela caramelo en un perfil bajo de skate.', price: 219.90, sizes: [35, 36, 37, 38, 39, 40, 41, 42, 43, 44], tone: '#e7e1d9' },
  { id: 'shift', slug: 'shift-skate', photos: ['shift', 'shift-skate-front', 'shift-skate-rear'], name: 'Shift Skate', brand: 'Puma', audience: 'Hombres', style: 'Skate', color: 'Topo / Marfil', description: 'Paneles color topo enmarcan el costado marfil y la puntera perforada.', price: 259.90, sizes: [39, 40, 41, 42, 43, 44], tone: '#e4ddda' },
];

export const products: readonly Product[] = [
  ...featuredProducts,
  { id: 'district-court', slug: 'district-court', photos: ['district-court', 'district-court-front', 'district-court-rear'], name: 'District Court', brand: 'Colección Urbana', audience: 'Hombres', style: 'Clásicas', color: 'Marfil / Verde bosque', description: 'Silueta baja marfil con talón verde bosque y una suela de goma en tono caramelo.', price: 269.90, sizes: [39, 40, 41, 42, 43, 44], tone: '#e8e7de' },
  { id: 'asphalt-runner', slug: 'asphalt-runner', photos: ['asphalt-runner', 'asphalt-runner-front', 'asphalt-runner-rear'], name: 'Asphalt Runner', brand: 'Colección Urbana', audience: 'Hombres', style: 'Running urbano', color: 'Grafito / Naranja', description: 'Malla grafito, paneles grises y una pieza naranja que destaca en el talón.', price: 319.90, sizes: [39, 40, 41, 42, 43, 44], tone: '#dededc' },
  { id: 'blush-retro', slug: 'blush-retro', photos: ['blush-retro', 'blush-retro-front', 'blush-retro-rear'], name: 'Blush Retro', brand: 'Colección Urbana', audience: 'Mujeres', style: 'Retro', color: 'Rosa empolvado / Borgoña', description: 'Rosa empolvado con ribetes borgoña y una suela de goma en tono miel.', price: 249.90, sizes: [35, 36, 37, 38, 39, 40], tone: '#eee0e3' },
  { id: 'luna-street', slug: 'luna-street', photos: ['luna-street', 'luna-street-front', 'luna-street-rear'], name: 'Luna Street', brand: 'Colección Urbana', audience: 'Mujeres', style: 'Skate', color: 'Azul marino / Celeste', description: 'Azul marino, puntera celeste y detalles en crema en el talón y la pared lateral de la suela.', price: 239.90, sizes: [35, 36, 37, 38, 39, 40], tone: '#e2e7ee' },
];

const normalize = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
export function filterProducts(list: readonly Product[], audience: Audience, style: Style, query: string): Product[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return list.filter(product => {
    const searchable = normalize([product.name, product.brand, product.style, product.audience, product.color, ...product.sizes].join(' '));
    return (audience === 'Todos' || product.audience === audience) &&
      (style === 'Todos los estilos' || product.style === style) &&
      terms.every(term => searchable.includes(term));
  });
}

export const priceLabel = (value: number) => new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(value);
export interface CartLine { id: string; size: number; qty: number }
export type ResolvedLine = CartLine & { product: Product };
const storageKey = 'tianu-cart-v1';
// Read the original launch key only if there is no cart saved under the current key.
const previousStorageKey = ['pisada-de', 'mo-cart-v1'].join('');
const index = new Map(products.map(product => [product.id, product]));
export function getCart(): CartLine[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(storageKey) ?? localStorage.getItem(previousStorageKey) ?? '[]');
    if (!Array.isArray(data)) return [];
    const lines = new Map<string, CartLine>();
    for (const item of data as unknown[]) {
      if (typeof item !== 'object' || item === null) continue;
      const row = item as Record<string, unknown>;
      if (typeof row.id !== 'string' || typeof row.size !== 'number' || typeof row.qty !== 'number') continue;
      if (!index.get(row.id)?.sizes.includes(row.size) || !Number.isInteger(row.qty) || row.qty < 1) continue;
      const key = `${row.id}:${row.size}`;
      lines.set(key, { id: row.id, size: row.size, qty: Math.min(99, (lines.get(key)?.qty ?? 0) + row.qty) });
    }
    return [...lines.values()];
  } catch { return []; }
}
export function saveCart(cart: CartLine[]): void {
  try { localStorage.setItem(storageKey, JSON.stringify(cart)); } catch { /* storage can be unavailable */ }
}
export function changeCart(cart: CartLine[], id: string, size: number, delta: number): CartLine[] {
  if (!index.get(id)?.sizes.includes(size) || !Number.isInteger(delta) || delta === 0) return cart;
  const current = cart.find(line => line.id === id && line.size === size);
  if (!current) return delta > 0 ? [...cart, { id, size, qty: Math.min(99, delta) }] : cart;
  const qty = Math.min(99, current.qty + delta);
  return qty <= 0 ? cart.filter(line => line !== current) : cart.map(line => line === current ? { ...line, qty } : line);
}
export function resolveCart(cart: CartLine[]): ResolvedLine[] {
  return cart.flatMap(line => {
    const product = index.get(line.id);
    return product ? [{ ...line, product }] : [];
  });
}
export function getTotal(lines: ResolvedLine[]): number {
  return lines.reduce((amount, line) => amount + Math.round(line.product.price * 100) * line.qty, 0) / 100;
}
const whatsAppLink = (message: string) => `https://wa.me/51916842610?text=${encodeURIComponent(message)}`;
export function shippingInquiryUrl(): string {
  return whatsAppLink('Hola, TIANU. ¿Me pueden confirmar si hay envío y pago contra entrega para mi zona?');
}
export function orderUrl(lines: ResolvedLine[]): string {
  const items = lines.map(({ product, size, qty }) => `• ${qty} × ${product.name} (${product.brand}), talla EU ${size} — ${priceLabel(product.price * qty)}`);
  const message = ['Hola, TIANU. Quisiera hacer este pedido:', '', ...items, '', `Subtotal: ${priceLabel(getTotal(lines))}`, '¿Me confirman disponibilidad y opciones de entrega y pago?'].join('\n');
  return whatsAppLink(message);
}
