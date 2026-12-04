import { useState } from 'react';
import { Icon } from '../../components/Icon';
import { Media } from '../../components/Media';
import { productHref, type CatalogSelection } from '../../routes';
import { priceLabel, type Product } from './catalog';
import { galleryImages } from './productDetails';

export function ProductCard({product, selection}: {product: Product; selection?: CatalogSelection}) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const photos = galleryImages(product);
  const photo = photos[photoIndex] ?? photos[0];
  const href = productHref(product, selection);

  return <article className="product">
    <div className="product-visual">
      <a className="product-photo" style={{background: product.tone}} href={href} aria-label={`Ver ${product.name}`}>
        <Media key={photo.id} id={photo.id} alt={photo.alt}/>
        {product.tag && <span className="product-tag">{product.tag}</span>}
      </a>
      {photos.length > 1 && <>
      <button className="product-photo-next" type="button" aria-label={`Siguiente foto de ${product.name}`} onClick={() => setPhotoIndex(index => (index + 1) % photos.length)}>
        <Icon name="arrow" size={18}/>
      </button>
      <span className="visually-hidden" role="status">{product.name}: foto {photoIndex + 1} de {photos.length}.</span>
      </>}
    </div>
    <div className="product-meta"><span>{product.brand} / {product.style}</span><span>{product.audience}</span></div>
    <div className="product-main"><h3><a href={href}>{product.name}</a></h3><strong>{priceLabel(product.price)}</strong></div>
    <p className="product-color">{product.color}</p>
  </article>;
}
