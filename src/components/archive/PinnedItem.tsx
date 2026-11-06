import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Code2, MessageSquare, ArrowUpRight } from 'lucide-react';
import { ArchiveItem, SIZE } from './data';
import { tornPolygon } from './hooks/useSeededPolygon';

function FoggedPhoto({ item, done, onDone }: { item: ArchiveItem; done?: boolean; onDone?: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [cleared, setCleared] = useState(false);
  /** Samples the fog canvas; nearly-transparent means the visitor scratched it all off. */
  const check = () => {
    const el = canvas.current, ctx = el?.getContext('2d');
    if (!el || !ctx || done) return;
    const data = ctx.getImageData(0, 0, el.width, el.height).data;
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 4 * 97) { total++; if (data[i] < 40) clear++; }
    if (clear / total > 0.9) onDone?.();
  };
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
    <canvas ref={canvas} width={500} height={620} onPointerDown={e => { e.stopPropagation(); e.currentTarget.setPointerCapture(e.pointerId); wipe(e); }} onPointerMove={wipe} onPointerUp={check} onClick={e => e.stopPropagation()} className={`absolute inset-0 h-full w-full touch-none transition-opacity duration-700 ${done ? 'opacity-0 pointer-events-none' : ''}`} aria-hidden="true" />
    {!cleared && !done && <span className="absolute inset-0 flex items-center justify-center font-hand text-2xl text-center p-4 pointer-events-none archive-fog-label">a face behind the ideas</span>}
  </div>;
}

export function ItemFace({ item, fogDone, onFogDone }: { item: ArchiveItem; fogDone?: boolean; onFogDone?: () => void }) {
  const tack = <span className="archive-tack" />;
  if (item.kind === 'polaroid' || item.kind === 'photo') return <div className="archive-paper stock-photo archive-polaroid h-full relative p-3 pb-12">
    {item.kind === 'polaroid' && <span className="archive-curl" />}
    {tack}
    {item.kind === 'photo' ? <FoggedPhoto item={item} done={fogDone} onDone={onFogDone} /> : item.image ? <div className="archive-photo"><img src={item.image} alt="Your portfolio home page" draggable={false} className="h-full w-full object-cover object-top" /></div> : <div className="archive-concept-photo flex flex-col items-center justify-center gap-3"><MessageSquare size={48} strokeWidth={1} /><span className="archive-lod-item font-mono text-xs uppercase">Concept sketch / 01</span><div className="w-3/4 space-y-2"><i className="block h-2 bg-primary/30" /><i className="block h-2 w-2/3 bg-primary/20" /></div></div>}
    <p className="archive-lod-item font-hand text-xl absolute bottom-3 left-4 right-3 leading-tight">{item.caption}</p>
  </div>;
  if (item.kind === 'clipping') return <div className="archive-shadow h-full relative"><span className="archive-tape z-10" /><div className="archive-paper stock-newsprint h-full relative p-4" style={{ clipPath: tornPolygon(7, 2.5, 18) }}>
    <p className="font-fraktur text-2xl text-center leading-none">The Daily Idea</p>
    <p className="archive-lod-cluster font-mono-board text-[8px] uppercase flex justify-between border-y border-current mt-1 py-0.5"><span>{item.caption}</span><span>Colombo, Nov 2026</span></p>
    <h3 className="font-abril text-2xl leading-none mt-2">{item.title}</h3>
    <div className="grid grid-cols-[1fr_70px] gap-2 mt-2"><p className="archive-lod-item font-oldstd text-[9px] leading-snug line-clamp-5 columns-2 gap-2">{item.body}</p><div className="archive-halftone h-full" /></div>
    <span className="archive-crease" />
    <span className="archive-stamp absolute bottom-3 right-3 text-xs font-bold px-2 py-1 -rotate-12">CONCEPT</span>
  </div></div>;
  if (item.kind === 'poster') return <div className="archive-paper stock-cream archive-poster h-full relative px-4 pt-6 flex flex-col">
    {tack}
    <p className="font-elite text-[10px] uppercase tracking-widest opacity-70">now accepting</p>
    <h3 className="font-abril text-5xl leading-[0.85] mt-1 text-primary">HIRE<br />ME</h3>
    <p className="archive-lod-item font-hand text-xl leading-tight mt-2">{item.caption}</p>
    <div className="archive-lod-cluster archive-tabs mt-auto flex">{item.links?.map((l, i) => <span key={l.label} className="archive-tab font-mono-board text-[8px] uppercase" style={{ animationDelay: `${i * 60}ms` }}>{l.label}</span>)}</div>
  </div>;
  if (item.kind === 'note') return <div className="archive-note h-full relative p-5">
    {tack}<h3 className="font-hand text-3xl leading-none font-bold">{item.title}</h3>
    <p className="archive-lod-item font-hand text-2xl mt-4 leading-tight">{item.caption}</p>
    <ArrowUpRight size={20} className="absolute bottom-4 right-4 opacity-50" />
  </div>;
  return <div className="archive-paper stock-index archive-index h-full relative p-5 pt-7">
    <span className="archive-tape" /><span className="archive-tape archive-tape-right" />
    <p className="archive-lod-cluster font-mono text-[10px] opacity-60">{item.caption}</p>
    <h3 className="font-hand text-3xl font-bold mt-1">{item.title}</h3>
    <div className="archive-lod-cluster flex flex-wrap gap-x-3 gap-y-1 mt-3">{item.stack?.map(s => <span key={s} className="font-hand text-xl border-b border-primary/40">{s}</span>)}</div>
    <Code2 size={16} className="absolute bottom-3 right-4 opacity-50" />
  </div>;
}

const Doodles = () => <svg aria-hidden="true" viewBox="0 0 330 390" className="archive-doodles absolute -inset-[50px] pointer-events-none overflow-visible" style={{ width: 'calc(100% + 100px)', height: 'calc(100% + 100px)' }}>
  <path d="M20 40 l8 -18 l8 18 l-18 -11 h20 z" /><path d="M300 30 c-10 -14 -28 0 -14 14 l14 14 l14 -14 c14 -14 -4 -28 -14 -14" />
  <path d="M10 330 c30 20 60 30 90 26 m-10 -10 l12 9 l-14 6" /><circle cx="305" cy="330" r="16" /><path d="M297 326 h2 m10 0 h2 m-13 9 c5 5 11 5 16 0" />
  <path d="M5 170 q15 -20 30 0 t30 0" /><path d="M290 180 l25 -8 m-25 22 l28 0 m-25 14 l25 8" />
  <text x="110" y="378" className="font-hand" fontSize="26">that’s me!</text>
</svg>;

export function PinnedItem({ item, pos, scale, reducedMotion, onMove, onOpen, onSound, onNavigate, popped, onTack, onRepin, shaking, fogDone, onFogDone }: {
  item: ArchiveItem; pos: { x: number; y: number }; scale: number; reducedMotion: boolean;
  onMove: (x: number, y: number) => void; onOpen: () => void; onSound: (kind: 'paper' | 'pin') => void;
  onNavigate: (key: string) => void; popped?: boolean; onTack?: () => void; onRepin?: () => void;
  shaking?: boolean; fogDone?: boolean; onFogDone?: () => void;
}) {
  const [width, height] = SIZE[item.kind];
  const x = useMotionValue(pos.x), y = useMotionValue(pos.y);
  const rx = useSpring(0), ry = useSpring(0);
  const [dragging, setDragging] = useState(false);
  const [pressed, setPressed] = useState(false);
  const gesture = useRef<{ id: number; cx: number; cy: number; x: number; y: number; moved: boolean } | null>(null);
  const preventClick = useRef(false);
  const tackHit = useRef(false);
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
      e.stopPropagation(); tackHit.current = Boolean((e.target as HTMLElement).closest('.archive-tack')); if (e.button !== 0 || (e.target as HTMLElement).tagName === 'CANVAS') return;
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
    onClick={e => { if (!preventClick.current && tackHit.current) { preventClick.current = false; onTack?.(); return; }
      if (!preventClick.current) { e.currentTarget.focus({ preventScroll: true }); onOpen(); } preventClick.current = false; }}
    onKeyDown={e => { if (e.target !== e.currentTarget) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(); } else if (e.key.startsWith('Arrow') && e.shiftKey) {
      // Keyboard drag: Shift+Arrow nudges the paper, revealing anything pinned underneath.
      e.preventDefault(); const d = 40, k = e.key;
      const nx = Math.max(0, Math.min(1440 - width, x.get() + (k === 'ArrowLeft' ? -d : k === 'ArrowRight' ? d : 0)));
      const ny = Math.max(0, Math.min(820 - height, y.get() + (k === 'ArrowUp' ? -d : k === 'ArrowDown' ? d : 0)));
      x.set(nx); y.set(ny); onMove(nx, ny); onSound('pin');
    } else if (e.key.startsWith('Arrow')) { e.preventDefault(); onNavigate(e.key); }
      else if (e.key.toLowerCase() === 'p' && !popped) { e.preventDefault(); onTack?.(); }
      else if (e.key.toLowerCase() === 'r' && popped) { e.preventDefault(); onRepin?.(); }
      else if (e.key.toLowerCase() === 'f' && item.kind === 'photo') { e.preventDefault(); onFogDone?.(); } }}>
    <motion.div className={`h-full w-full ${shaking ? 'archive-shake' : ''}`} data-popped={popped || undefined} style={{ transformOrigin: '6% 3%' }}
      animate={popped ? (reducedMotion ? { rotate: 22 } : { rotate: [0, 32, 14, 26, 19, 23, 21] }) : { rotate: 0 }}
      transition={popped ? { duration: reducedMotion ? 0 : 2.2, ease: 'easeOut' } : { type: 'spring', stiffness: 260, damping: 18 }}>
      <ItemFace item={item} fogDone={fogDone} onFogDone={onFogDone} />
      {popped && <span className="archive-tack archive-tack-corner" />}
    </motion.div>
    {item.kind === 'photo' && fogDone && <Doodles />}
    {popped && <button type="button" className="archive-repin absolute -bottom-9 left-1/2 -translate-x-1/2 font-hand text-xl px-3 py-0.5" onPointerDown={e => e.stopPropagation()} onClick={e => { e.stopPropagation(); onRepin?.(); }}>re-pin it</button>}
  </motion.div>;
}