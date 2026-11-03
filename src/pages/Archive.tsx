import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, useReducedMotion } from 'framer-motion';
import { TransformWrapper, TransformComponent, ReactZoomPanPinchRef } from 'react-zoom-pan-pinch';
import { ArrowLeft, Crosshair, LayoutGrid, Lightbulb, List, Minus, Moon, Plus, RotateCcw, Sun, Volume2, VolumeX } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { BOARD, CONNECTIONS, ITEMS, SIZE, ArchiveItem } from '@/components/archive/data';
import { PinnedItem } from '@/components/archive/PinnedItem';
import { DetailOverlay } from '@/components/archive/DetailOverlay';
import { useArchiveSound } from '@/components/archive/useArchiveSound';
import { DECOR } from '@/data/board';
import { DecorObject } from '@/components/archive/items/DecorItem';
import { Atmosphere } from '@/components/archive/Atmosphere';
import { useParallax } from '@/components/archive/hooks/useParallax';
import { useNeonFlicker } from '@/components/archive/hooks/useNeonFlicker';

const LAYER_SHIFT = [1.5, 3, 4.5, 6];
const layerStyle = (z: number) => ({ transform: `translate3d(calc(var(--px, 0) * ${LAYER_SHIFT[z]}px), calc(var(--py, 0) * ${LAYER_SHIFT[z]}px), 0)` });

const initialPositions = () => Object.fromEntries(ITEMS.map(i => [i.id, { x: i.x, y: i.y }]));
function Tool({ label, children, onClick, pressed }: { label: string; children: React.ReactNode; onClick: () => void; pressed?: boolean }) {
  return <Tooltip><TooltipTrigger asChild><Button variant="outline" size="icon" className="archive-tool shrink-0" aria-label={label} aria-pressed={pressed} onClick={onClick}>{children}</Button></TooltipTrigger><TooltipContent>{label}</TooltipContent></Tooltip>;
}

export default function Archive() {
  const [positions, setPositions] = useState(initialPositions);
  const [open, setOpen] = useState<ArchiveItem | null>(null);
  const [listView, setListView] = useState(false);
  const [lightsOn, setLightsOn] = useState(true);
  const [scale, setScale] = useState(1);
  const [beam, setBeam] = useState({ x: '50%', y: '50%' });
  const view = useRef<HTMLDivElement>(null);
  const camera = useRef<ReactZoomPanPinchRef>(null);
  const opener = useRef<HTMLElement | null>(null);
  const reduced = Boolean(useReducedMotion());
  const sound = useArchiveSound();
  const { resolvedTheme, setTheme } = useTheme();
  const daylight = resolvedTheme === 'light';
  const frame = useRef<HTMLDivElement>(null);
  useParallax(view, !reduced && !listView);
  useNeonFlicker(frame, !reduced && lightsOn && !daylight);
  const close = useCallback(() => setOpen(null), []);
  const openItem = (item: ArchiveItem) => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    sound.play('pin'); setOpen(item);
  };
  useEffect(() => { sound.setHum(lightsOn); }, [lightsOn, sound.setHum]);
  const visit = (to: string) => { sound.play('pin'); window.dispatchEvent(new CustomEvent('page-transition', { detail: { to, label: 'Returning Home' } })); };
  const recenter = useCallback(() => {
    const el = view.current; if (!el || !camera.current) return;
    const availableHeight = el.clientHeight - 140;
    const fit = Math.min(1, (el.clientWidth - 48) / BOARD.width, availableHeight / BOARD.height);
    // Touch screens start with readable pins; the full-board fit is still available through zoom-out.
    const z = el.clientWidth < 640 ? Math.max(0.55, fit) : Math.max(0.24, fit);
    const x = el.clientWidth < 640 ? 20 : (el.clientWidth - BOARD.width * z) / 2;
    const y = el.clientWidth < 640 ? 130 : Math.max(120, (el.clientHeight - BOARD.height * z) / 2);
    camera.current.setTransform(x, y, z, reduced ? 0 : 220);
  }, [reduced]);
  useEffect(() => { window.addEventListener('resize', recenter); return () => window.removeEventListener('resize', recenter); }, [recenter]);
  const navigatePin = (id: string, key: string) => {
    const current = positions[id]; if (!current) return;
    const axis = key === 'ArrowLeft' || key === 'ArrowRight' ? 'x' : 'y';
    const direction = key === 'ArrowLeft' || key === 'ArrowUp' ? -1 : 1;
    const next = ITEMS.filter(i => i.id !== id && (positions[i.id][axis] - current[axis]) * direction > 0)
      .sort((a, b) => Math.hypot(positions[a.id].x - current.x, positions[a.id].y - current.y) - Math.hypot(positions[b.id].x - current.x, positions[b.id].y - current.y))[0];
    if (!next) return;
    const pin = view.current?.querySelector<HTMLElement>(`[data-pin="${next.id}"]`);
    pin?.focus({ preventScroll: true });
    if (pin && camera.current) camera.current.zoomToElement(pin, Math.max(scale, 0.65), reduced ? 0 : 200);
  };
  const center = (id: string) => {
    const item = ITEMS.find(i => i.id === id), p = positions[id];
    if (!item || !p) return [0, 0];
    return [p.x + SIZE[item.kind][0] / 2, p.y + 5];
  };
  return <main className={`archive-page fixed inset-0 overflow-hidden text-foreground select-none ${lightsOn ? '' : 'neon-off'}`}>
    <header className="absolute inset-x-0 top-0 z-40 pointer-events-none p-4 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <Button variant="outline" aria-label="Home" className="archive-tool pointer-events-auto" onClick={() => visit('/')}><ArrowLeft /><span className="hidden min-[360px]:inline">Home</span></Button>
        <h1 className="text-xl sm:text-2xl font-black uppercase">The <span className="text-primary italic">Archive</span></h1>
        <div className="flex gap-2 pointer-events-auto">
          <Tool label={resolvedTheme === 'dark' ? 'Light theme' : 'Dark theme'} onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}><Sun className="dark:block hidden" /><Moon className="dark:hidden" /></Tool>
          <Tool label={sound.enabled ? 'Mute sound' : 'Enable sound'} pressed={sound.enabled} onClick={sound.toggle}>{sound.enabled ? <Volume2 /> : <VolumeX />}</Tool>
        </div>
      </div>
      <div className="flex justify-end gap-2 mt-3 pointer-events-auto w-fit ml-auto">
        <Tool label={lightsOn ? 'Turn lights off' : 'Turn lights on'} pressed={!lightsOn} onClick={() => setLightsOn(v => !v)}><Lightbulb /></Tool>
        <Tool label={listView ? 'Board view' : 'List view'} pressed={listView} onClick={() => setListView(v => !v)}>{listView ? <LayoutGrid /> : <List />}</Tool>
        {!listView && <><Tool label="Zoom out" onClick={() => camera.current?.zoomOut(0.25, reduced ? 0 : 180)}><Minus /></Tool><Tool label="Zoom in" onClick={() => camera.current?.zoomIn(0.25, reduced ? 0 : 180)}><Plus /></Tool><Tool label="Recenter board" onClick={recenter}><Crosshair /></Tool><Tool label="Reset pin positions" onClick={() => { setPositions(initialPositions()); recenter(); }}><RotateCcw /></Tool></>}
      </div>
    </header>
    {listView ? <section aria-label="Archive list" className="archive-list h-full overflow-y-auto pt-36 pb-10 px-6 sm:px-10">
      <div className="max-w-3xl mx-auto divide-y divide-border">
        {ITEMS.map(item => <Button key={item.id} variant="ghost" onClick={() => openItem(item)} className="archive-list-item w-full h-auto rounded-none text-left items-start justify-start whitespace-normal py-6 px-0 hover:bg-transparent hover:text-primary">
          <div><p className="font-mono text-xs text-primary uppercase">{item.status ?? 'Personal file'}</p><h2 className="text-2xl font-black mt-2">{item.title}</h2><p className="text-muted-foreground mt-2 leading-relaxed font-normal">{item.body}</p></div>
        </Button>)}
      </div>
    </section> : <div ref={view} className="absolute inset-0 board-texture touch-none" onPointerMove={e => setBeam({ x: `${e.clientX}px`, y: `${e.clientY}px` })}>
      <TransformWrapper ref={camera} minScale={0.24} maxScale={2.5} limitToBounds={false} centerZoomedOut={false} wheel={{ step: 0.08 }} panning={{ excluded: ['archive-pin'], velocityDisabled: true }} doubleClick={{ disabled: true }} pinch={{ step: 5 }} onInit={() => requestAnimationFrame(recenter)} onTransform={(_, state) => setScale(state.scale)}>
        <TransformComponent wrapperClass="archive-camera" contentClass="archive-board">
          <div className="relative" style={{ width: BOARD.width, height: BOARD.height }}>
            {[0, 1, 2].map(z => <div key={z} className="absolute inset-0 pointer-events-none" style={layerStyle(z)}>{DECOR.filter(d => d.z === z).map(d => <DecorObject key={d.id} d={d} />)}</div>)}
            <div className="absolute inset-0" style={layerStyle(3)}>
            <svg className="absolute inset-0 overflow-visible pointer-events-none archive-strings" width={BOARD.width} height={BOARD.height} aria-hidden="true">
              {CONNECTIONS.map(([a, b]) => { const [x1, y1] = center(a), [x2, y2] = center(b); return <path key={a+b} d={`M${x1},${y1} Q${(x1+x2)/2},${Math.max(y1,y2)+70} ${x2},${y2}`} />; })}
            </svg>
            {ITEMS.map(item => <PinnedItem key={item.id} item={item} pos={positions[item.id]} scale={scale} reducedMotion={reduced} onOpen={() => openItem(item)} onMove={(x, y) => setPositions(p => ({ ...p, [item.id]: { x, y } }))} onSound={sound.play} onNavigate={key => navigatePin(item.id, key)} />)}
            <div className="absolute inset-0 pointer-events-none">{DECOR.filter(d => d.z === 3).map(d => <DecorObject key={d.id} d={d} />)}</div>
            </div>
          </div>
        </TransformComponent>
      </TransformWrapper>
      <Atmosphere lightsOn={lightsOn} daylight={daylight} reduced={reduced} />
      {!lightsOn && <div className="archive-flashlight absolute inset-0 pointer-events-none z-20" style={{ '--beam-x': beam.x, '--beam-y': beam.y } as React.CSSProperties} />}
    </div>}
    <div ref={frame} className="neon-frame pointer-events-none absolute inset-2 sm:inset-4 rounded-lg z-30" />
    <AnimatePresence onExitComplete={() => opener.current?.focus({ preventScroll: true })}>{open && <DetailOverlay item={open} reducedMotion={reduced} onClose={close} onVisit={visit} />}</AnimatePresence>
  </main>;
}
