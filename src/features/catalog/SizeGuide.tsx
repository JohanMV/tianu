import { useState } from 'react';
import { Overlay } from '../../components/Overlay';
import type { Product } from './catalog';
import { getSizeGuide } from './sizeGuide';

const lengthLabel = new Intl.NumberFormat('es-PE', { maximumFractionDigits: 1 });

export function SizeGuide({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const guide = getSizeGuide(product);
  return <>
    <button className="link-button size-guide-trigger" type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>Guía de tallas</button>
    {open && <Overlay title="Guía de tallas" className="size-guide-dialog" onDismiss={() => setOpen(false)}>
      <section className="size-guide-content">
        <h2>Guía de tallas</h2>
        <p><strong>Cómo medir tu pie.</strong> De pie sobre una hoja, marca el talón y el dedo más largo. Mide la distancia en centímetros. Repite con el otro pie y usa la medida mayor.</p>
        {guide ? <>
          <table>
            <caption>Referencia general de {product.brand}</caption>
            <thead><tr><th scope="col">Talla EU</th><th scope="col">Largo del pie (cm)</th></tr></thead>
            <tbody>{guide.rows.map(({ size, length }) => <tr key={size}><th scope="row">{size}</th><td>{lengthLabel.format(length)}</td></tr>)}</tbody>
          </table>
          <p className="size-guide-note">{guide.partial ? 'La marca no publica una equivalencia exacta para todas las tallas listadas. ' : ''}El ajuste puede variar por modelo.</p>
          <a className="link-button" href={guide.source} target="_blank" rel="noopener noreferrer">Ver tabla oficial de {product.brand}</a>
        </> : <p className="size-guide-note">Para este modelo, confirma con la tienda qué talla corresponde a tu medida antes de pedir.</p>}
      </section>
    </Overlay>}
  </>;
}
