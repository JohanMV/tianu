import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Media } from '../../components/Media';
import type { Product } from './catalog';
import { galleryImages } from './productDetails';

export function ProductGallery({product}: {product: Product}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const imageFrameId = useId();
  const images = galleryImages(product);
  const selected = images[selectedIndex] ?? images[0];
  function onArrow(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const targets: Record<string, number> = {
      ArrowRight: (index + 1) % images.length,
      ArrowLeft: (index + images.length - 1) % images.length,
      Home: 0,
      End: images.length - 1,
    };
    const next = targets[event.key];
    if (typeof next !== 'number') return;
    event.preventDefault();
    buttons.current[next]?.focus();
  }
  return <div className="product-gallery" role="group" aria-label={`Galería de ${product.name}`}>
    <figure id={imageFrameId} className="detail-photo gallery-frame" style={{background: product.tone}}>
      <Media key={selected.id} id={selected.id} alt={selected.alt} eager/>
      {images.length > 1 && <figcaption className="visually-hidden" aria-live="polite" aria-atomic="true">Foto {selectedIndex + 1} de {images.length}</figcaption>}
    </figure>
    {images.length > 1 && <div className="gallery-thumbnails" role="group" aria-label="Elegir una foto">
      {images.map((item, index) => <button key={item.id} ref={(node) => {buttons.current[index] = node;}} className="gallery-thumbnail" type="button" aria-label={`Mostrar foto ${index + 1} de ${images.length}`} aria-pressed={selectedIndex === index} aria-controls={imageFrameId} onClick={() => setSelectedIndex(index)} onFocus={() => setSelectedIndex(index)} onKeyDown={event => onArrow(event,index)}>
        <span className="gallery-thumbnail-media" style={{background: product.tone}}><Media id={item.id} alt=""/></span>
      </button>)}
    </div>}
  </div>;
}
