const benefits = [
  { icon: 'quality', title: 'Calidad y acabados', detail: 'Textura, costuras y suela.' },
  { icon: 'shipping', title: 'Envíos', detail: 'Según tu ubicación.' },
  { icon: 'size', title: 'Cambio de talla', detail: 'Consulta las condiciones.' },
  { icon: 'payment', title: 'Pago contra entrega', detail: 'Según cobertura.' },
] as const;

function BenefitIcon({ name }: { name: (typeof benefits)[number]['icon'] }) {
  const drawing = {
    quality: <>
      <path d="M16 3c3.3 2.1 6.5 3.3 10 3.9v6.4c0 6.4-3.8 11.5-10 15.7C9.8 24.8 6 19.7 6 13.3V6.9c3.5-.6 6.7-1.8 10-3.9Z"/>
      <path className="benefit-accent" d="m11.7 15.5 3 3.1 5.9-6.7"/>
    </>,
    shipping: <>
      <path d="M8 8h13v16h-4m-6 0H8v-5m13-7h4.5l3.5 5v7h-2m-6 0h1"/>
      <circle cx="14" cy="24" r="2.5"/><circle cx="24.5" cy="24" r="2.5"/>
      <path className="benefit-accent" d="M4 12h7M2 15.5h7m-5 3.5h3m16-3h4.2"/>
    </>,
    size: <>
      <path d="m8 16 3.3 1.3 3.2-4.2c.7-.8 1.6-.7 2.1 0l2.2 3 4.8 1.9c1.3.5 2.1 1.6 2.1 2.8v.9H6.2l.2-3.4c0-1.1.6-2 1.6-2.3Zm5.9.7 1.9 1m.1-2.6 2 1.1"/>
      <path className="benefit-accent" d="M5.5 12.5a11.3 11.3 0 0 1 20-3m.1-3v3.5l-3.5.2M26.5 25a11.3 11.3 0 0 1-20 0m.1 3v-3.4l3.5-.2"/>
    </>,
    payment: <>
      <path d="M10 16V7a1.7 1.7 0 0 1 1.7-1.7h14.6A1.7 1.7 0 0 1 28 7v9a1.7 1.7 0 0 1-1.7 1.7H18M10 9.5h18m-10 4.4h3.5M3 25h3.4l3.3 2.2c1 .7 2.2.9 3.3.6l7.9-2.7a1.6 1.6 0 0 0-1-3l-4.5 1.2m-5.2-2h4.5a1.6 1.6 0 0 0 0-3.2h-3a5 5 0 0 0-3.4 1.1l-2 1.7H3"/>
      <path className="benefit-accent" d="M23.6 13.9h1.5M3 20.9V25"/>
    </>,
  }[name];

  return <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{drawing}</svg>;
}

export function ProductBenefits() {
  return <ul className="detail-services" aria-label="Detalles y opciones de compra">
    {benefits.map(({icon, title, detail}) => <li key={icon}>
      <span className="detail-service-icon"><BenefitIcon name={icon}/></span>
      <span className="detail-service-copy"><strong>{title}</strong><small>{detail}</small></span>
    </li>)}
  </ul>;
}
