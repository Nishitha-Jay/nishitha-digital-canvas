import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Code2, MessageSquare, ArrowUpRight } from 'lucide-react';
import { ArchiveItem, SIZE } from './data';
import { tornPolygon } from './hooks/useSeededPolygon';

function FoggedPhoto({ item }: { item: ArchiveItem }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [cleared, setCleared] = useState(false);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    const color = getComputedStyle(el).getPropertyValue('--fog').trim();
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = `hsl(${color})`; ctx.fillRect(0, 0, el.width, el.height);
  }, []);
  const wipe = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (event.pointerType !== 'mouse' && event.buttons === 0) return;
    const el = canvas.current, ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    const r = el.getBoundingClientRect();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath(); ctx.arc((event.clientX - r.left) / r.width * el.width, (event.clientY - r.top) / r.height * el.height, 65, 0, Math.PI * 2); ctx.fill();
    setCleared(true);
  };
  return <div className="archive-photo relative">
    <img src={item.image} alt={item.title} draggable={false} className="h-full w-full object-cover" />
    <canvas ref={canvas} width={500} height={620} onPointerDown={e => { e.stopPropagation(); e.currentTarget.setPointerCapture(e.pointerId); wipe(e); }} onPointerMove={wipe} onClick={e => e.stopPropagation()} className="absolute inset-0 h-full w-full touch-none" aria-hidden="true" />
    {!cleared && <span className="absolute inset-0 flex items-center justify-center font-hand text-2xl text-center p-4 pointer-events-none archive-fog-label">a face behind the ideas</span>}
  </div>;
}

export function ItemFace({ item }: { item: ArchiveItem }) {
  const tack = <span className="archive-tack" />;
  if (item.kind === 'polaroid' || item.kind === 'photo') return <div className="archive-paper stock-photo archive-polaroid h-full relative p-3 pb-12">
    {item.kind === 'polaroid' && <span className="archive-curl" />}
    {tack}
    {item.kind === 'photo' ? <FoggedPhoto item={item} /> : item.image ? <div className="archive-photo"><img src={item.image} alt="Your portfolio home page" draggable={false} className="h-full w-full object-cover object-top" /></div> : <div className="archive-concept-photo flex flex-col items-center justify-center gap-3"><MessageSquare size={48} strokeWidth={1} /><span className="font-mono text-xs uppercase">Concept sketch / 01</span><div className="w-3/4 space-y-2"><i className="block h-2 bg-primary/30" /><i className="block h-2 w-2/3 bg-primary/20" /></div></div>}
    <p className="font-hand text-xl absolute bottom-3 left-4 right-3 leading-tight">{item.caption}</p>
  </div>;
  if (item.kind === 'clipping') return <div className="archive-shadow h-full relative"><span className="archive-tape z-10" /><div className="archive-paper stock-newsprint h-full relative p-4" style={{ clipPath: tornPolygon(7, 2.5, 18) }}>
    <p className="font-fraktur text-2xl text-center leading-none">The Daily Idea</p>
    <p className="font-mono-board text-[8px] uppercase flex justify-between border-y border-current mt-1 py-0.5"><span>{item.caption}</span><span>Colombo, Nov 2026</span></p>
    <h3 className="font-abril text-2xl leading-none mt-2">{item.title}</h3>
    <div className="grid grid-cols-[1fr_70px] gap-2 mt-2"><p className="font-oldstd text-[9px] leading-snug line-clamp-5 columns-2 gap-2">{item.body}</p><div className="archive-halftone h-full" /></div>
    <span className="archive-crease" />
    <span className="archive-stamp absolute bottom-3 right-3 text-xs font-bold px-2 py-1 -rotate-12">CONCEPT</span>
  </div></div>;
  if (item.kind === 'note') return <div className="archive-note h-full relative p-5">
    {tack}<h3 className="font-hand text-3xl leading-none font-bold">{item.title}</h3>
    <p className="font-hand text-2xl mt-4 leading-tight">{item.caption}</p>
    <ArrowUpRight size={20} className="absolute bottom-4 right-4 opacity-50" />
  </div>;
  return <div className="archive-paper stock-index archive-index h-full relative p-5 pt-7">
    <span className="archive-tape" /><span className="archive-tape archive-tape-right" />
    <p className="font-mono text-[10px] opacity-60">{item.caption}</p>
    <h3 className="font-hand text-3xl font-bold mt-1">{item.title}</h3>
    <div className="flex flex-wrap gap-x-3 gap-y-1 mt-3">{item.stack?.map(s => <span key={s} className="font-hand text-xl border-b border-primary/40">{s}</span>)}</div>
    <Code2 size={16} className="absolute bottom-3 right-4 opacity-50" />
  </div>;
}

export function PinnedItem({ item, pos, scale, reducedMotion, onMove, onOpen, onSound, onNavigate }: {
  item: ArchiveItem; pos: { x: number; y: number }; scale: number; reducedMotion: boolean;
  onMove: (x: number, y: number) => void; onOpen: () => void; onSound: (kind: 'paper' | 'pin') => void;
  onNavigate: (key: string) => void;
}) {
  const [width, height] = SIZE[item.kind];
  const x = useMotionValue(pos.x), y = useMotionValue(pos.y);
  const rx = useSpring(0), ry = useSpring(0);
  const [dragging, setDragging] = useState(false);
  const [pressed, setPressed] = useState(false);
  const gesture = useRef<{ id: number; cx: number; cy: number; x: number; y: number; moved: boolean } | null>(null);
  const preventClick = useRef(false);
  useEffect(() => { x.set(pos.x); y.set(pos.y); }, [pos.x, pos.y, x, y]);
  const finish = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = gesture.current; if (!g || g.id !== e.pointerId) return;
    preventClick.current = g.moved;
    if (g.moved) { onMove(x.get(), y.get()); onSound('pin'); }
    gesture.current = null; setDragging(false); setPressed(false);
  };
  return <motion.div data-pin={item.id} data-pressed={pressed || undefined} data-lifted={dragging || undefined} role="button" tabIndex={0} aria-label={`Open ${item.title}`} className="archive-pin absolute focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary touch-none"
    style={{ x, y, width, height, rotate: item.rot, rotateX: rx, rotateY: ry, transformPerspective: 900, zIndex: dragging ? 30 : undefined }}
    whileHover={reducedMotion ? undefined : { scale: 1.035, zIndex: 20 }} animate={{ scale: dragging && !reducedMotion ? 1.06 : 1 }}
    onPointerDown={e => {
      e.stopPropagation(); if (e.button !== 0 || (e.target as HTMLElement).tagName === 'CANVAS') return;
      e.currentTarget.focus({ preventScroll: true }); e.currentTarget.setPointerCapture(e.pointerId); preventClick.current = false; setPressed(true);
      gesture.current = { id: e.pointerId, cx: e.clientX, cy: e.clientY, x: x.get(), y: y.get(), moved: false };
    }}
    onPointerMove={e => {
      const g = gesture.current;
      if (g && g.id === e.pointerId) {
        const dx = e.clientX - g.cx, dy = e.clientY - g.cy;
        if (Math.hypot(dx, dy) > 6) { g.moved = true; setDragging(true); }
        if (g.moved) { x.set(Math.max(0, Math.min(1440 - width, g.x + dx / scale))); y.set(Math.max(0, Math.min(820 - height, g.y + dy / scale))); }
      } else if (e.pointerType === 'mouse' && !reducedMotion) {
        const r = e.currentTarget.getBoundingClientRect();
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8); ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
      }
    }} onPointerUp={finish} onPointerCancel={finish}
    onPointerEnter={() => onSound('paper')} onPointerLeave={() => { rx.set(0); ry.set(0); }}
    onClick={e => { if (!preventClick.current) { e.currentTarget.focus({ preventScroll: true }); onOpen(); } preventClick.current = false; }}
    onKeyDown={e => { if (e.target !== e.currentTarget) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(); } else if (e.key.startsWith('Arrow')) { e.preventDefault(); onNavigate(e.key); } }}>
    <ItemFace item={item} />
  </motion.div>;
}