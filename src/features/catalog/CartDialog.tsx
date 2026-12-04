import { Icon } from '../../components/Icon';
import { Media } from '../../components/Media';
import { Overlay } from '../../components/Overlay';
import { getTotal, orderUrl, priceLabel, type ResolvedLine } from './catalog';
export function CartDialog({lines, onClose, onChange}: {lines: ResolvedLine[]; onClose: () => void; onChange: (id: string, size: number, delta: number) => void}) {
  return <Overlay title="Tu carrito" onDismiss={onClose} className="cart-dialog">
    <div className="cart-layout">
      <header className="cart-header"><p className="eyebrow">TIANU</p><h2>Tu carrito</h2></header>
      {lines.length ? <>
        <ul className="cart-lines">
          {lines.map(({ product, size, qty }) => <li className="cart-line" key={`${product.id}:${size}`}>
            <div className="cart-photo" style={{background: product.tone}}><Media id={product.id} alt=""/></div>
            <div className="line-copy"><strong>{product.name}</strong><span>{product.brand} · EU {size}</span><button type="button" className="link-button" onClick={() => onChange(product.id, size, -qty)}>Quitar<span className="visually-hidden"> {product.name}, talla {size}</span></button></div>
            <div className="line-controls"><strong>{priceLabel(qty * product.price)}</strong><div className="qty"><button type="button" aria-label={`Restar ${product.name} EU ${size}`} onClick={() => onChange(product.id, size, -1)}><Icon name="minus" size={15}/></button><span aria-label={`Cantidad: ${qty}`}>{qty}</span><button type="button" disabled={qty >= 99} aria-label={`Sumar ${product.name} EU ${size}`} onClick={() => onChange(product.id, size, 1)}><Icon name="plus" size={15}/></button></div></div>
          </li>)}
        </ul>
        <div className="cart-footer"><div className="total"><span>Subtotal</span><strong>{priceLabel(getTotal(lines))}</strong></div><a className="button bright wide" href={orderUrl(lines)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp"/> Realizar pedido por WhatsApp <Icon name="arrow-up" size={17}/></a><p className="fine">Confirma disponibilidad, entrega y forma de pago por WhatsApp.</p></div>
      </> : <div className="cart-empty"><Icon name="bag" size={42}/><h3>Tu carrito está vacío.</h3><p>Elige un modelo y tu talla para empezar.</p><button type="button" className="button dark" onClick={onClose}>Explorar catálogo <Icon name="arrow"/></button></div>}
    </div>
  </Overlay>;
}
