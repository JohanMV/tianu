import { useId, useRef, useState } from 'react';
import { Icon } from '../../components/Icon';
import { catalogHref, type CatalogSelection } from '../../routes';
import { orderUrl, priceLabel, products, type Product } from './catalog';
import { ProductGrid } from './CatalogPage';
import { ProductGallery } from './ProductGallery';
import { ProductBenefits } from './ProductBenefits';
import { SizeGuide } from './SizeGuide';
import { recommendations } from './productDetails';

export function ProductPage({product, from, onAdd}: {product: Product; from: CatalogSelection; onAdd: (id: string, size: number) => void}) {
  const [size, setSize] = useState<number | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const sizeErrorId = useId();
  const firstSize = useRef<HTMLInputElement>(null);
  function askForSize() {
    setSizeError(true);
    firstSize.current?.focus();
  }
  const fromHref = catalogHref(from.audience, from.style, from.query);
  const related = recommendations(products, product);
  return <section className="product-page wrap" aria-labelledby="product-title">
    <nav className="breadcrumbs" aria-label="Ruta de navegación"><ol>
      <li><a href="/">Inicio</a></li>
      <li><a href={catalogHref()}>Catálogo</a></li>
      {from.audience !== 'Todos' && <li><a href={fromHref}>{from.audience}</a></li>}
      <li aria-current="page">{product.name}</li>
    </ol></nav>
    <a className="back-link" href={fromHref}><Icon name="arrow" size={16}/> Volver a {from.audience === 'Todos' ? 'la tienda' : from.audience.toLowerCase()}</a>
    <div className="detail-grid">
      <ProductGallery key={product.id} product={product}/>
      <div className="detail-info">
        <p className="eyebrow">{product.brand} / {product.style}</p>
        <h1 id="product-title">{product.name}</h1>
        <p className="detail-price">{priceLabel(product.price)}</p>
        <p className="detail-color">{product.color} · {product.audience}</p>
        <p className="detail-description">{product.description}</p>
        <fieldset aria-describedby={sizeError ? sizeErrorId : undefined}>
          <legend>Selecciona tu talla EU</legend>
          <SizeGuide product={product}/>
          <div className="size-options">
            {product.sizes.map((value, index) => <label key={value}>
              <input ref={index === 0 ? firstSize : undefined} type="radio" name="talla" value={value} checked={size === value} aria-describedby={sizeError ? sizeErrorId : undefined} onChange={() => {setSize(value); setSizeError(false);}}/>
              <span>{value}</span>
            </label>)}
          </div>
          <p className="size-error" id={sizeErrorId} role="alert">{sizeError ? 'Selecciona una talla primero' : ''}</p>
        </fieldset>
        <button className="button dark wide" type="button" onClick={() => {if (size === null) askForSize(); else onAdd(product.id, size);}}><Icon name="bag"/> Agregar al carrito</button>
        {size === null
          ? <button className="button outline wide" type="button" onClick={askForSize}><Icon name="whatsapp"/> Pedir por WhatsApp</button>
          : <a className="button outline wide" href={orderUrl([{id: product.id, product, size, qty: 1}])} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp"/> Pedir por WhatsApp</a>}
        <ProductBenefits/>
      </div>
    </div>
    {related.items.length > 0 && <section className="product-recommendations" aria-labelledby="related-title">
      <header className="editorial-heading">
        <p className="eyebrow"><span className="section-tick"/> SIGUE EXPLORANDO</p>
        <h2 id="related-title">{related.kind === 'style' ? 'Más del mismo estilo' : 'También te puede gustar'}<span>.</span></h2>
      </header>
      <ProductGrid items={related.items}/>
    </section>}
  </section>;
}
