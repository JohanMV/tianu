import type { Product } from './catalog.ts';

type Chart = { source: string; lengths: Partial<Record<number, number>> };
const puma = 'https://pe.puma.com/guia-de-tallas-per.html';
const inch = (value: number) => Math.round(value * 25.4) / 10;
const charts: Partial<Record<string, Chart>> = {
  'Nike/Unisex': { source: 'https://www.nike.com/size-fit/unisex-footwear-mens-based', lengths: { 36: inch(8.6875), 38: inch(9.1875), 39: inch(9.5), 40: inch(9.6875), 41: inch(10), 42: inch(10.1875), 43: inch(10.5) } },
  'Puma/Mujeres': { source: puma, lengths: { 35: 21.5, 36: 22.5, 37: 23, 38: 24, 39: 25, 40: 25.5 } },
  'Puma/Hombres': { source: puma, lengths: { 39: 25, 40: 25.5, 41: 26.5, 42: 27, 43: 28, 44: 28.5 } },
  'Adidas/Hombres': { source: 'https://support.dtb.adidas.com/static-content/size-charts/es_CO/footwear/size-shoes.html', lengths: { 40: 24.6, 42: 25.9, 44: 27.1 } },
  'New Balance/Mujeres': { source: 'https://www.newbalance.com/size-guide.html', lengths: { 35: 22, 36: 22.5, 37: 23.5, 38: 24.5, 39: 25, 40: 25.5 } },
  'Vans/Unisex': { source: 'https://www.vans.com/en-us/help/size-charts', lengths: { 35: inch(8.7), 36: inch(8.9), 37: inch(9.3), 38: inch(9.4), 39: inch(9.8), 40: inch(10), 41: inch(10.4), 42: inch(10.6), 43: inch(11), 44: inch(11.2) } },
};

export function getSizeGuide({ brand, audience, sizes }: Pick<Product, 'brand' | 'audience' | 'sizes'>) {
  const chart = charts[`${brand}/${audience}`];
  if (!chart) return null;
  const rows = sizes.flatMap(size => {
    const length = chart.lengths[size];
    return length === undefined ? [] : [{ size, length }];
  });
  return rows.length ? { source: chart.source, rows, partial: rows.length < sizes.length } : null;
}
