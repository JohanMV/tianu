import { useEffect, useMemo, useState } from 'react';
import { Icon } from '../../components/Icon';
import { ProductCard } from './ProductCard';
import { catalogHref, type CatalogSelection } from '../../routes';
import { audiences, filterProducts, products, styles, type Product, type Style } from './catalog';

export function ProductGrid({items, selection}: {items: readonly Product[]; selection?: CatalogSelection}) {
  return <ul className="products">
    {items.map(product => <li key={product.id}><ProductCard product={product} selection={selection}/></li>)}
  </ul>;
}

export function CatalogPage({initial}: {initial: CatalogSelection}) {
  const audience = initial.audience;
  const [style, setStyle] = useState(initial.style);
  const [query, setQuery] = useState(initial.query);
  const list = useMemo(() => filterProducts(products, audience, style, query), [audience, style, query]);
  function update(nextStyle: Style, nextQuery: string) {
    setStyle(nextStyle);
    setQuery(nextQuery);
    window.history.replaceState(null, '', catalogHref(audience, nextStyle, nextQuery) + window.location.hash);
  }
  useEffect(() => {
    if (window.location.hash === '#buscar') document.getElementById('buscar')?.focus({ preventScroll: true });
  }, []);
  return <section className="catalog catalog-page wrap" id="catalogo" aria-labelledby="catalog-title">
    <nav className="breadcrumbs" aria-label="Ruta de navegación"><ol>
      <li><a href="/">Inicio</a></li>
      {audience === 'Todos'
        ? <li aria-current="page">Catálogo</li>
        : <><li><a href={catalogHref()}>Catálogo</a></li><li aria-current="page">{audience}</li></>}
    </ol></nav>
    <header className="catalog-head">
      <div><p className="eyebrow"><span className="section-tick"/> COLECCIÓN URBANA{audience !== 'Todos' ? ` / ${audience.toUpperCase()}` : ''}</p><h1 id="catalog-title">ENCUENTRA TU PAR<span>.</span></h1></div>
      <label className="search"><Icon name="search" size={19}/><span className="visually-hidden">Buscar modelo, color o marca</span><input id="buscar" type="search" maxLength={120} value={query} placeholder="Busca modelo, color o marca" onChange={event => update(style, event.target.value)}/></label>
    </header>
    <div className="filter-bar catalog-filters">
      <nav className="filters" aria-label="Público del producto">
        {audiences.map(item => <a className="filter" key={item} aria-current={audience === item ? 'page' : undefined} href={catalogHref(item, style, query)}>{item}</a>)}
      </nav>
      <label className="style-picker"><span className="visually-hidden">Estilo de zapatillas</span><select value={style} onChange={event => update(event.target.value as Style, query)}>{styles.map(item => <option key={item} value={item}>{item}</option>)}</select><Icon name="down" size={16}/></label>
      <div className="catalog-mobile-filters">
        <label className="style-picker"><span className="visually-hidden">Género</span><select value={audience === 'Todos' ? '' : audience} onChange={event => {
          const nextAudience = audiences.find(item => item === event.target.value);
          if (nextAudience && nextAudience !== audience) window.location.assign(catalogHref(nextAudience, style, query));
        }}>
          <option value="" disabled hidden>Género</option>
          {audiences.map(item => <option key={item} value={item}>{item}</option>)}
        </select><Icon name="down" size={16}/></label>
        <label className="style-picker"><span className="visually-hidden">Estilo</span><select value={style === 'Todos los estilos' ? '' : style} onChange={event => {
          const nextStyle = styles.find(item => item === event.target.value);
          if (nextStyle) update(nextStyle, query);
        }}>
          <option value="" disabled hidden>Estilo</option>
          {styles.map(item => <option key={item} value={item}>{item}</option>)}
        </select><Icon name="down" size={16}/></label>
      </div>
    </div>
    <p className="results" aria-live="polite">{list.length} {list.length === 1 ? 'modelo' : 'modelos'}</p>
    {list.length ? <ProductGrid items={list} selection={{audience, style, query}}/> : <div className="no-results"><Icon name="search" size={26}/><h3>No encontramos ese par.</h3><p>Prueba con otro término o borra los filtros.</p><a className="button dark" href={catalogHref()}>Ver todos los modelos</a></div>}
  </section>;
}
