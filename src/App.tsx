import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from './components/Icon';
import { Media } from './components/Media';
import { CartDialog } from './features/catalog/CartDialog';
import { CatalogPage, ProductGrid } from './features/catalog/CatalogPage';
import { ProductPage } from './features/catalog/ProductPage';
import { changeCart, featuredProducts, getCart, resolveCart, saveCart, shippingInquiryUrl, type Style } from './features/catalog/catalog';
import { catalogHref, readPage } from './routes';

const heroShortcuts = ['Hombres', 'Mujeres', 'Unisex'] as const;
type ProductStyle = Exclude<Style, 'Todos los estilos'>;
const styleCards = [
  { style: 'Clásicas', image: 'style-clasicas', tone: '#e8e5dc' },
  { style: 'Retro', image: 'style-retro', tone: '#e9ded4' },
  { style: 'Running urbano', image: 'style-running', tone: '#e2e3e5' },
  { style: 'Skate', image: 'style-skate', tone: '#e7e1d9' },
] as const satisfies ReadonlyArray<{ style: ProductStyle; image: string; tone: string }>;
const materialCards = [
  { title: 'Texturas', image: 'detail-texturas', detail: 'Mallas, superficies lisas y contrastes de textura, según el modelo.' },
  { title: 'Costuras', image: 'detail-costuras', detail: 'Las uniones y los pespuntes definen el acabado de cada par.' },
  { title: 'Suelas', image: 'detail-suelas', detail: 'Fíjate en el perfil, el relieve y el contraste con el resto de la zapatilla.' },
] as const;

export function App() {
  const [page] = useState(() => readPage(window.location.pathname, window.location.search));
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState(getCart);
  const cartRef = useRef(cart);
  const [notice, setNotice] = useState('');
  const cartLines = useMemo(() => resolveCart(cart), [cart]);
  const count = cartLines.reduce((sum, line) => sum + line.qty, 0);
  useEffect(() => {
    const sync = () => { cartRef.current = getCart(); setCart(cartRef.current); };
    const restore = (event: PageTransitionEvent) => { if (event.persisted) sync(); };
    window.addEventListener('pageshow', restore);
    window.addEventListener('storage', sync);
    return () => { window.removeEventListener('pageshow', restore); window.removeEventListener('storage', sync); };
  }, []);
  const openSearch = () => {
    const field = document.getElementById('buscar');
    field?.focus({preventScroll: true});
    field?.scrollIntoView({block: 'center'});
  };
  const onCartChange = (id: string, size: number, delta: number) => {
    const next = changeCart(cartRef.current, id, size, delta);
    cartRef.current = next;
    saveCart(next);
    setCart(next);
  };
  const add = (id: string, size: number) => {
    onCartChange(id, size, 1);
    setNotice('Agregado al carrito.');
    setCartOpen(true);
  };

  return <>
    <a className="skip" href="#contenido">Saltar al contenido</a>
    <div className="top-strip"><Icon name="zap" size={13}/> ESTILO URBANO EN PERÚ <span/> PEDIDOS POR WHATSAPP</div>
    <header className="masthead" id="inicio">
      <div className="wrap nav">
        <a className="wordmark" href="/" aria-label="TIANU, inicio"><b>TIANU<span>.</span></b></a>
        <nav aria-label="Navegación principal" className="nav-links">
          <a href={catalogHref()} aria-current={page.kind === 'catalog' && page.audience === 'Todos' ? 'page' : undefined}>Catálogo</a>
          {heroShortcuts.map(item => <a href={catalogHref(item)} key={item} aria-current={page.kind === 'catalog' && page.audience === item ? 'page' : undefined}>{item}</a>)}
        </nav>
        <div className="nav-actions">
          {page.kind === 'catalog'
            ? <button className="icon-button" type="button" aria-label="Buscar zapatillas" onClick={openSearch}><Icon name="search"/></button>
            : <a className="icon-button" href={catalogHref() + '#buscar'} aria-label="Buscar zapatillas"><Icon name="search"/></a>}
          <button className="bag-button" type="button" aria-label={`Abrir carrito, ${count} productos`} onClick={() => setCartOpen(true)}><Icon name="bag"/><span className="bag-text">Carrito</span><span className="bag-count">{count}</span></button>
        </div>
      </div>
    </header>

    <main id="contenido" tabIndex={-1}>
      {page.kind === 'home' && <>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><span/> TIANU</p>
          <h1 id="hero-title">ZAPATILLAS<br/><em>URBANAS<span>.</span></em></h1>
          <p className="hero-description">Clásicas, retro y skate. Encuentra tu próximo par.</p>
          <a className="button bright" href={catalogHref()}>Explorar catálogo <Icon name="arrow-up" size={19}/></a>
        </div>
        <div className="hero-media">
          <Media id="hero" alt="Zapatillas urbanas de TIANU" eager/>
          <span className="hero-media-label"><span/> STREET COLLECTION <b>01</b></span>
        </div>
      </section>

      <section className="style-section wrap" aria-labelledby="styles-title">
        <header className="editorial-heading">
          <p className="eyebrow"><span className="section-tick"/> EXPLORA LA COLECCIÓN</p>
          <h2 id="styles-title">Compra por estilo<span>.</span></h2>
        </header>
        <ul className="style-grid">
          {styleCards.map(item => <li key={item.style}>
            <a className="style-card" href={catalogHref('Todos', item.style)} aria-label={`Ver zapatillas: ${item.style}`}>
              <span className="style-card-media" style={{background: item.tone}}><Media id={item.image} alt=""/></span>
              <span className="style-card-label"><strong>{item.style}</strong><span className="style-card-arrow"><Icon name="arrow-up" size={17}/></span></span>
            </a>
          </li>)}
        </ul>
      </section>

      <section className="catalog featured wrap" aria-labelledby="featured-title">
        <header className="editorial-heading">
          <p className="eyebrow"><span className="section-tick"/> COLECCIÓN URBANA</p>
          <h2 id="featured-title">Encuentra tu par<span>.</span></h2>
        </header>
        <ProductGrid items={featuredProducts}/>
        <div className="featured-cta"><a className="button dark" href={catalogHref()}>Ver tienda completa <Icon name="arrow-up" size={18}/></a></div>
      </section>

      <section className="service wrap" aria-labelledby="service-title">
        <div className="service-copy">
          <header className="editorial-heading">
            <p className="eyebrow"><span className="section-tick"/> ANTES DE HACER TU PEDIDO</p>
            <h2 id="service-title">Envíos y pago contra entrega<span>.</span></h2>
          </header>
          <p>La disponibilidad del envío y del pago contra entrega depende de tu zona. Consúltanos por WhatsApp antes de pedir.</p>
        </div>
        <a className="button bright" href={shippingInquiryUrl()} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp"/> Consultar por WhatsApp <Icon name="arrow-up" size={17}/></a>
      </section>

      <section className="materials wrap" aria-labelledby="materials-title">
        <header className="editorial-heading">
          <p className="eyebrow"><span className="section-tick"/> DETALLES DEL CALZADO</p>
          <h2 id="materials-title">Materiales y acabados<span>.</span></h2>
        </header>
        <ul className="material-grid">
          {materialCards.map((item, index) => <li className="material-card" key={item.title}>
            <div className="material-image"><Media id={item.image} alt=""/><span aria-hidden="true">0{index + 1}</span></div>
            <div className="material-description"><h3>{item.title}</h3><p>{item.detail}</p></div>
          </li>)}
        </ul>
        <p className="materials-note">Consulta la composición de cada modelo.</p>
      </section>
      </>}
      {page.kind === 'catalog' && <CatalogPage initial={page}/>}
      {page.kind === 'product' && <ProductPage key={page.product.id} product={page.product} from={page.from} onAdd={add}/>}
      {page.kind === 'missing' && <section className="wrap not-found"><p className="eyebrow">404 / TIANU</p><h1>No encontramos esa página.</h1><a className="button dark" href={catalogHref()}>Ir al catálogo <Icon name="arrow"/></a></section>}
    </main>

    <footer className="footer">
      <div className="wrap">
        <div className="footer-inner">
          <div className="footer-brand">
            <a className="wordmark" href="/" aria-label="TIANU, volver al inicio"><b>TIANU<span>.</span></b></a>
            <p>Zapatillas urbanas · Perú</p>
          </div>
          <nav className="footer-shop" aria-labelledby="footer-shop-title">
            <h2 id="footer-shop-title">Compra</h2>
            <ul>
              <li><a href={catalogHref()}>Catálogo</a></li>
              {heroShortcuts.map(item => <li key={item}><a href={catalogHref(item)}>{item}</a></li>)}
            </ul>
          </nav>
          <section className="footer-info" aria-labelledby="footer-info-title">
            <h2 id="footer-info-title">Atención y envíos</h2>
            <dl>
              <div><dt>Horario de atención</dt><dd><time dateTime="08:00">8:00 a. m.</time> a <time dateTime="17:00">5:00 p. m.</time></dd></div>
              <div><dt>Envíos a todo el Perú</dt><dd>Entrega estimada: 1 a 2 días.</dd></div>
              <div><dt>Pago contra entrega</dt><dd>Según cobertura.</dd></div>
              <div><dt>Cambios de talla</dt><dd>Consulta las condiciones.</dd></div>
            </dl>
          </section>
        </div>
        <div className="footer-bottom">
          <span>© TIANU</span>
          <a className="footer-top" href="#inicio">Volver arriba <Icon name="arrow-up" size={15}/></a>
        </div>
      </div>
    </footer>

    {cartOpen && <CartDialog lines={cartLines} onClose={() => setCartOpen(false)} onChange={onCartChange}/>}
    <div className="visually-hidden" role="status">{notice}</div>
  </>;
}
