import { useEffect, useRef, type ReactNode } from 'react';
import { Icon } from './Icon';
export function Overlay({title, onDismiss, className = '', children}: {title: string; onDismiss: () => void; className?: string; children: ReactNode}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const before = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    el.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      el.close();
      document.body.style.overflow = previousOverflow;
      before?.focus({preventScroll: true});
    };
  }, []);
  return <dialog ref={ref} className={`overlay ${className}`} aria-label={title} onCancel={event => {event.preventDefault(); onDismiss();}} onClick={event => { if(event.target === event.currentTarget) onDismiss(); }}>
    <div className="overlay-content">
      <button type="button" className="icon-button overlay-close" aria-label="Cerrar" onClick={onDismiss}><Icon name="close"/></button>
      {children}
    </div>
  </dialog>;
}
