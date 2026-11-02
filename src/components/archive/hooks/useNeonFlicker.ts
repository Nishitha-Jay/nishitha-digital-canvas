import { RefObject, useEffect } from 'react';

/** Rare, brief flicker: every 8-20s at random, ~120ms. */
export function useNeonFlicker(ref: RefObject<HTMLElement>, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    let t: number, off: number;
    const schedule = () => {
      t = window.setTimeout(() => {
        ref.current?.classList.add('neon-blink');
        off = window.setTimeout(() => { ref.current?.classList.remove('neon-blink'); schedule(); }, 120);
      }, 8000 + Math.random() * 12000);
    };
    schedule();
    return () => { clearTimeout(t); clearTimeout(off); ref.current?.classList.remove('neon-blink'); };
  }, [ref, enabled]);
}
