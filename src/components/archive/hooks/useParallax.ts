import { RefObject, useEffect } from 'react';

/** Writes --px/--py (-1..1) on the element from pointer position; one rAF, no React re-renders. */
export function useParallax(ref: RefObject<HTMLElement>, enabled: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!enabled || !fine) { el.style.setProperty('--px', '0'); el.style.setProperty('--py', '0'); return; }
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => { tx = (e.clientX / window.innerWidth) * 2 - 1; ty = (e.clientY / window.innerHeight) * 2 - 1; };
    const tick = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      el.style.setProperty('--px', cx.toFixed(3)); el.style.setProperty('--py', cy.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, [ref, enabled]);
}
