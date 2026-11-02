import { useMemo } from 'react';

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Torn-paper clip-path polygon; `jag` is max inset in %, `steps` points per edge. */
export function tornPolygon(seed: number, jag = 2.5, steps = 14, edges = 'trbl') {
  const r = mulberry32(seed);
  const pts: string[] = [];
  const j = (edge: string) => (edges.includes(edge) ? r() * jag : 0);
  for (let i = 0; i <= steps; i++) pts.push(`${(i / steps) * 100}% ${j('t')}%`);
  for (let i = 1; i <= steps; i++) pts.push(`${100 - j('r')}% ${(i / steps) * 100}%`);
  for (let i = steps - 1; i >= 0; i--) pts.push(`${(i / steps) * 100}% ${100 - j('b')}%`);
  for (let i = steps - 1; i > 0; i--) pts.push(`${j('l')}% ${(i / steps) * 100}%`);
  return `polygon(${pts.join(',')})`;
}

export function useSeededPolygon(seed: number, jag?: number, steps?: number, edges?: string) {
  return useMemo(() => tornPolygon(seed, jag, steps, edges), [seed, jag, steps, edges]);
}
