import { useState } from 'react';
export function Media({ id, alt, className = '', eager = false }: {id: string; alt: string; className?: string; eager?: boolean}) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <span className={`media-empty ${className}`} role="img" aria-label={alt}><svg viewBox="0 0 160 85" width="125" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 63c8-18 25-19 45-28L84 13c8-6 17-4 21 3l9 22 33 13c10 5 9 20-3 22H18C9 73 5 69 7 63Z"/><path d="m60 32 16 8m-7-15 16 8m-6-15 16 8M8 63h144"/></svg></span>
    : <img className={className} src={`/img/${id}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} onError={() => setFailed(true)}/>;
}
