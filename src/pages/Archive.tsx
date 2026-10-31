import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useDragControls, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, Crosshair, Github, List, LayoutGrid, Lightbulb, X } from "lucide-react";

type Kind = "polaroid" | "clipping" | "note" | "card";
interface Item {
  id: string; kind: Kind; x: number; y: number; rot: number;
  title: string; caption: string; body: string; stack?: string[]; soon?: boolean;
}

const ITEMS: Item[] = [
  { id: "survey", kind: "polaroid", x: 80, y: 90, rot: -4, title: "Customer Survey Platform", caption: "feedback, but make it fun", body: "A full-stack web app for SMEs to collect and analyse customer feedback with a drag-and-drop survey builder and a real-time analytics dashboard.", stack: ["React", "PHP", "MySQL", "Tailwind"] },
  { id: "shop", kind: "clipping", x: 470, y: 60, rot: 3, title: "Local Store Goes Online", caption: "E-COMMERCE · CASE STUDY", body: "An end-to-end online store with dynamic product catalogues, secure payments, inventory management and a checkout flow built to convert.", stack: ["WordPress", "PHP", "MySQL", "JavaScript"] },
  { id: "portfolio", kind: "polaroid", x: 860, y: 120, rot: 5, title: "This Portfolio", caption: "you are here ;)", body: "A portfolio with micro-interactions, scroll-driven animation and responsive layouts — designed to leave a lasting impression.", stack: ["React", "GSAP", "Framer Motion", "WebGL"] },
  { id: "skills", kind: "card", x: 140, y: 470, rot: 2, title: "Stack I Reach For", caption: "index card #01", body: "Day-to-day tools: React, TypeScript, Tailwind, PHP, MySQL, WordPress, Figma, Webflow, Framer, GitHub, VS Code and Cursor.", stack: ["React", "TS", "PHP", "Figma"] },
  { id: "soon1", kind: "note", x: 560, y: 430, rot: -6, title: "Coming soon", caption: "new project brewing…", body: "Something new is on the workbench. Check back soon, or follow along on GitHub.", soon: true },
  { id: "fact", kind: "note", x: 860, y: 480, rot: 4, title: "Quick fact", caption: "BCS member + IT undergrad", body: "IT undergraduate and BCS member who loves helping businesses go digital with modern web practices." },
  { id: "soon2", kind: "clipping", x: 1150, y: 330, rot: -2, title: "Next Big Thing", caption: "STORY DEVELOPING", body: "A client project in progress. Details stay under wraps until launch.", soon: true },
];
const STRINGS: [string, string][] = [["survey", "skills"], ["shop", "soon1"], ["portfolio", "fact"], ["fact", "soon2"]];
const SIZE: Record<Kind, [number, number]> = { polaroid: [230, 270], clipping: [260, 200], note: [190, 190], card: [260, 170] };

const tornFilter = (
  <svg width="0" height="0" className="absolute">
    <filter id="torn"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="4" /><feDisplacementMap in="SourceGraphic" scale="3" /></filter>
  </svg>
);

function Face({ item }: { item: Item }) {
  const tack = <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-[0_2px_4px_hsl(var(--background)/0.6)] z-10" />;
  const tape = <span className="absolute -top-3 left-6 w-16 h-6 rotate-[-8deg] bg-[hsl(var(--tape)/0.7)] mix-blend-multiply" style={{ clipPath: "polygon(4% 0,100% 6%,96% 100%,0 92%)" }} />;
  const ink = "text-[hsl(var(--paper-ink))]";
  if (item.kind === "polaroid")
    return (
      <div className={`relative w-full h-full bg-[hsl(var(--paper))] p-3 pb-12 shadow-2xl ${ink}`}>
        {tack}
        <div className="w-full h-full bg-gradient-to-br from-primary/80 to-[hsl(var(--paper-ink))] flex items-end p-3">
          <span className="font-black uppercase tracking-tighter text-xl leading-none text-primary-foreground">{item.title}</span>
        </div>
        <p className="font-hand text-xl absolute bottom-2 left-4">{item.caption}</p>
      </div>
    );
  if (item.kind === "clipping")
    return (
      <div className={`relative w-full h-full bg-[hsl(var(--paper))] p-4 shadow-2xl ${ink}`} style={{ filter: "url(#torn)" }}>
        {tape}
        <p className="text-[10px] tracking-[0.3em] font-mono border-b border-current pb-1 mb-2">{item.caption}</p>
        <h3 className="font-serif font-black text-2xl leading-tight">{item.title}</h3>
        <p className="text-[11px] mt-2 line-clamp-3 font-serif opacity-80">{item.body}</p>
        {item.soon && <span className="absolute bottom-3 right-3 -rotate-12 border-2 border-primary text-primary text-xs font-black px-2">SOON</span>}
      </div>
    );
  if (item.kind === "note")
    return (
      <div className={`relative w-full h-full bg-[hsl(var(--note))] p-5 shadow-2xl ${ink}`} style={{ clipPath: "polygon(0 0,100% 0,100% 88%,88% 100%,0 100%)" }}>
        {tack}
        <h3 className="font-hand text-3xl font-bold leading-none">{item.title}</h3>
        <p className="font-hand text-xl mt-3 leading-tight">{item.caption}</p>
      </div>
    );
  return (
    <div className={`relative w-full h-full bg-[hsl(var(--paper))] shadow-2xl ${ink}`} style={{ backgroundImage: "repeating-linear-gradient(transparent 0 23px, hsl(var(--primary)/0.25) 23px 24px)" }}>
      {tape}<span className="absolute -top-3 right-6 w-14 h-6 rotate-[10deg] bg-[hsl(var(--tape)/0.7)] mix-blend-multiply" />
      <div className="p-5 pt-6">
        <p className="font-mono text-[10px] tracking-widest opacity-60">{item.caption}</p>
        <h3 className="font-hand text-3xl font-bold">{item.title}</h3>
        <div className="flex flex-wrap gap-1 mt-2">{item.stack?.map((s) => <span key={s} className="font-hand text-lg border-b-2 border-primary px-1">{s}</span>)}</div>
      </div>
    </div>
  );
}

function Pinned({ item, pos, onMove, onOpen, tilt }: { item: Item; pos: { x: number; y: number }; onMove: (x: number, y: number) => void; onOpen: () => void; tilt: boolean }) {
  const [w, h] = SIZE[item.kind];
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const dragged = useRef(false);
  return (
    <motion.div
      layoutId={`item-${item.id}`}
      drag dragMomentum={false}
      onPointerDown={(e) => e.stopPropagation()}
      onDragStart={() => (dragged.current = true)}
      onDragEnd={(_, i) => { onMove(pos.x + i.offset.x, pos.y + i.offset.y); setTimeout(() => (dragged.current = false), 0); }}
      onClick={() => !dragged.current && onOpen()}
      onKeyDown={(e) => e.key === "Enter" && onOpen()}
      onMouseMove={(e) => { if (!tilt) return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 18); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 18); }}
      onMouseLeave={() => { rx.set(0); ry.set(0); }}
      whileHover={{ scale: 1.05, zIndex: 20 }}
      whileDrag={{ scale: 1.08, rotate: item.rot + 4, zIndex: 30, cursor: "grabbing" }}
      tabIndex={0} role="button" aria-label={`Open ${item.title}`}
      className="absolute cursor-grab focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      style={{ left: pos.x, top: pos.y, width: w, height: h, rotate: item.rot, rotateX: rx, rotateY: ry, transformPerspective: 900 }}
    >
      <Face item={item} />
    </motion.div>
  );
}

const Archive = () => {
  const [positions, setPositions] = useState(() => Object.fromEntries(ITEMS.map((i) => [i.id, { x: i.x, y: i.y }])));
  const [open, setOpen] = useState<Item | null>(null);
  const [listView, setListView] = useState(false);
  const [lightsOn, setLightsOn] = useState(true);
  const [isTouch, setIsTouch] = useState(false);
  const viewRef = useRef<HTMLDivElement>(null);
  const controls = useDragControls();
  const px = useMotionValue(0), py = useMotionValue(0), zoom = useMotionValue(1);
  const mx = useMotionValue(-999), my = useMotionValue(-999);
  const flashlight = useTransform([mx, my], ([x, y]) => `radial-gradient(circle 160px at ${x}px ${y}px, transparent 0, hsl(var(--background)/0.94) 100%)`);

  useEffect(() => { setIsTouch(window.matchMedia("(hover: none)").matches); }, []);
  useEffect(() => {
    const el = viewRef.current; if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1);
      const z = zoom.get(), next = Math.min(2, Math.max(0.4, z * Math.exp(-dy * 0.0015)));
      const r = el.getBoundingClientRect(), cx = e.clientX - r.left, cy = e.clientY - r.top, k = next / z;
      px.set(cx - (cx - px.get()) * k); py.set(cy - (cy - py.get()) * k); zoom.set(next);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [px, py, zoom]);

  const recenter = () => {
    const el = viewRef.current; if (!el) return;
    const z = Math.min(1, el.clientWidth / 1480);
    zoom.set(z); px.set((el.clientWidth - 1440 * z) / 2); py.set(Math.max(60, (el.clientHeight - 760 * z) / 2));
  };
  useEffect(() => { recenter(); window.addEventListener("resize", recenter); return () => window.removeEventListener("resize", recenter); }, []);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);

  const center = (id: string) => { const p = positions[id]; const [w, h] = SIZE[ITEMS.find((i) => i.id === id)!.kind]; return [p.x + w / 2, p.y + 8 + 0 * h]; };
  const goHome = () => window.dispatchEvent(new CustomEvent("page-transition", { detail: { to: "/", label: "Returning Home" } }));
  const btn = "flex items-center gap-2 px-4 py-2 rounded-full border border-primary/40 bg-background/70 backdrop-blur text-xs font-mono uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors";

  return (
    <div className={`fixed inset-0 bg-background text-foreground overflow-hidden select-none ${lightsOn ? "" : "neon-off"}`}>
      {tornFilter}
      <header className="absolute top-0 inset-x-0 z-40 flex flex-wrap items-center justify-between gap-2 p-4 md:p-6">
        <button onClick={goHome} className={btn}><ArrowLeft size={14} /> Home</button>
        <h1 className="hidden md:block text-2xl font-black uppercase tracking-tighter">The <span className="text-primary italic">Archive</span></h1>
        <div className="flex gap-2">
          <button onClick={() => setLightsOn((v) => !v)} className={btn} aria-pressed={!lightsOn}><Lightbulb size={14} /><span className="hidden sm:inline">{lightsOn ? "Lights off" : "Lights on"}</span></button>
          <button onClick={() => setListView((v) => !v)} className={btn}>{listView ? <LayoutGrid size={14} /> : <List size={14} />}<span className="hidden sm:inline">{listView ? "Board" : "List"}</span></button>
          {!listView && <button onClick={recenter} className={btn}><Crosshair size={14} /><span className="hidden sm:inline">Recenter</span></button>}
        </div>
      </header>

      {listView ? (
        <div className="h-full overflow-y-auto pt-24 pb-16 px-4 max-w-3xl mx-auto space-y-4">
          {ITEMS.map((i) => (
            <button key={i.id} onClick={() => setOpen(i)} className="w-full text-left p-6 rounded-xl border border-border bg-card hover:border-primary transition-colors">
              <p className="text-xs font-mono text-primary uppercase tracking-widest">{i.soon ? "Coming soon" : i.kind}</p>
              <h2 className="text-2xl font-black tracking-tighter uppercase">{i.title}</h2>
              <p className="text-muted-foreground mt-1">{i.body}</p>
            </button>
          ))}
        </div>
      ) : (
        <motion.div
          ref={viewRef}
          className="absolute inset-0 board-texture cursor-grab active:cursor-grabbing touch-none"
          onPointerDown={(e) => controls.start(e)}
          onMouseMove={(e) => { mx.set(e.clientX); my.set(e.clientY); }}
        >
          <motion.div drag dragControls={controls} dragListener={false} dragMomentum className="absolute top-0 left-0 origin-top-left" style={{ x: px, y: py, scale: zoom, width: 1440, height: 760 }}>
            <svg className="absolute inset-0 overflow-visible pointer-events-none" width="1440" height="760">
              {STRINGS.map(([a, b]) => { const [x1, y1] = center(a), [x2, y2] = center(b); return <path key={a + b} d={`M${x1},${y1} Q${(x1 + x2) / 2},${Math.max(y1, y2) + 60} ${x2},${y2}`} stroke="hsl(var(--primary))" strokeWidth="2" fill="none" opacity="0.8" />; })}
            </svg>
            {ITEMS.map((i) => (
              <Pinned key={i.id} item={i} pos={positions[i.id]} tilt={!isTouch} onOpen={() => setOpen(i)} onMove={(x, y) => setPositions((p) => ({ ...p, [i.id]: { x, y } }))} />
            ))}
          </motion.div>
        </motion.div>
      )}

      <div className="neon-frame pointer-events-none absolute inset-2 md:inset-4 rounded-2xl z-30" />
      {!lightsOn && !listView && <motion.div className="pointer-events-none absolute inset-0 z-20" style={{ background: flashlight }} />}
      {!listView && <p className="absolute bottom-6 inset-x-0 text-center z-30 font-hand text-lg text-muted-foreground pointer-events-none">drag the wall · scroll to zoom · move & open the pins</p>}

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div layoutId={listView ? undefined : `item-${open.id}`} onClick={(e) => e.stopPropagation()} className="relative w-full max-w-xl bg-[hsl(var(--paper))] text-[hsl(var(--paper-ink))] p-8 md:p-10 shadow-[0_0_60px_hsl(var(--primary)/0.4)]" role="dialog" aria-modal="true">
              <button onClick={() => setOpen(null)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors" aria-label="Close"><X size={18} /></button>
              <p className="font-mono text-xs tracking-[0.3em] text-primary uppercase">{open.soon ? "Coming soon" : open.caption}</p>
              <h2 className="text-4xl font-black tracking-tighter uppercase mt-2 leading-none">{open.title}</h2>
              <p className="mt-4 leading-relaxed">{open.body}</p>
              {open.stack && <div className="flex flex-wrap gap-2 mt-6">{open.stack.map((s) => <span key={s} className="text-xs font-bold uppercase tracking-wider border border-primary text-primary rounded-full px-3 py-1">{s}</span>)}</div>}
              <a href="https://github.com" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground font-bold uppercase text-sm hover:shadow-[0_0_24px_hsl(var(--primary))] transition-shadow"><Github size={16} /> GitHub</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Archive;
