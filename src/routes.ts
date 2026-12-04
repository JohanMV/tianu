import { products, type Audience, type Product, type Style } from './features/catalog/catalog.ts';

const audienceMap = { hombres: 'Hombres', mujeres: 'Mujeres', unisex: 'Unisex' } as const;
const styleMap = { clasicas: 'Clásicas', retro: 'Retro', 'running-urbano': 'Running urbano', skate: 'Skate' } as const;
type AudienceSlug = keyof typeof audienceMap;
type StyleSlug = keyof typeof styleMap;
export interface CatalogSelection { audience: Audience; style: Style; query: string }
export type Page =
  | { kind: 'home' }
  | ({ kind: 'catalog' } & CatalogSelection)
  | { kind: 'product'; product: Product; from: CatalogSelection }
  | { kind: 'missing' };
export const defaultCatalog: CatalogSelection = { audience: 'Todos', style: 'Todos los estilos', query: '' };

function lookup<T extends Record<string, string>>(items: T, value: string | null): T[keyof T] | undefined {
  return value !== null && Object.hasOwn(items, value) ? items[value as keyof T] : undefined;
}
const audienceSlug = (audience: Audience) => (Object.keys(audienceMap) as AudienceSlug[]).find(key => audienceMap[key] === audience);
const styleSlug = (style: Style) => (Object.keys(styleMap) as StyleSlug[]).find(key => styleMap[key] === style);
const searchText = (value: string | null) => (value ?? '').slice(0, 120);
function catalogParams(style: Style, query: string) {
  const params = new URLSearchParams();
  const key = styleSlug(style);
  if (key) params.set('estilo', key);
  if (query.trim()) params.set('q', searchText(query));
  return params;
}
export function catalogHref(audience: Audience = 'Todos', style: Style = 'Todos los estilos', query = ''): string {
  const key = audienceSlug(audience);
  const params = catalogParams(style, query).toString();
  return `/catalogo/${key ? `${key}/` : ''}${params ? `?${params}` : ''}`;
}
export function productHref(product: Product, from = defaultCatalog): string {
  const params = catalogParams(from.style, from.query);
  const key = audienceSlug(from.audience);
  if (key) params.set('desde', key);
  const context = params.toString();
  return `/catalogo/producto/${product.slug}/${context ? `?${context}` : ''}`;
}
export function readPage(path: string, search = ''): Page {
  const normalized = path.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);
  const style = lookup(styleMap, params.get('estilo')) ?? 'Todos los estilos';
  const query = searchText(params.get('q'));
  if (normalized === '/') return { kind: 'home' };
  if (normalized === '/catalogo') return { kind: 'catalog', audience: 'Todos', style, query };
  const category = /^\/catalogo\/([^/]+)$/.exec(normalized);
  const audience = lookup(audienceMap, category?.[1] ?? null);
  if (audience) return { kind: 'catalog', audience, style, query };
  const slug = /^\/catalogo\/producto\/([^/]+)$/.exec(normalized)?.[1];
  const product = products.find(item => item.slug === slug);
  if (product) return { kind: 'product', product, from: { audience: lookup(audienceMap, params.get('desde')) ?? 'Todos', style, query } };
  return { kind: 'missing' };
}

export interface StaticRoute { path: string; title: string; description: string }
const categories = Object.values(audienceMap);
export const staticRoutes: readonly StaticRoute[] = [
  { path: '/', title: 'TIANU | Zapatillas urbanas', description: 'Explora zapatillas urbanas por estilo, color y talla en TIANU. Catálogo con precios en soles.' },
  ...(['Todos', ...categories] as const).map(audience => ({
    path: catalogHref(audience),
    title: audience === 'Todos' ? 'Catálogo de zapatillas | TIANU' : `Zapatillas urbanas · ${audience} | TIANU`,
    description: `Explora el catálogo ${audience === 'Todos' ? 'completo' : `para ${audience.toLowerCase()}`} de TIANU. Filtra por estilo, modelo, marca o color.`,
  })),
  ...products.map(product => ({
    path: productHref(product),
    title: `${product.name} | TIANU`,
    description: `${product.name} · ${product.color}. Consulta las tallas de este modelo del catálogo de TIANU.`,
  })),
];
