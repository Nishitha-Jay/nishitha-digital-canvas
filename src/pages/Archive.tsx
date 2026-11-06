import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { TransformWrapper, TransformComponent, ReactZoomPanPinchRef } from 'react-zoom-pan-pinch';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Crosshair, FolderSearch, LayoutGrid, Lightbulb, List, Minus, Moon, Plus, RotateCcw, Sun, Volume2, VolumeX } from 'lucide-react';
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
import { EGGS, EggId, FINAL_NOTE, haptic, useCaseFiles } from '@/components/archive/useCaseFiles';
import { PullCord } from '@/components/archive/PullCord';
import { CamTarget, useCamera } from '@/components/archive/hooks/useCamera';
import { CameraIntro } from '@/components/archive/CameraIntro';
import { TourBar } from '@/components/archive/GuidedTour';
import { MiniMap } from '@/components/archive/MiniMap';
import { TOUR } from '@/data/board';
import { Footprints } from 'lucide-react';

const INTRO_KEY = 'archive-intro-seen';
const introSeen = () => { try { return sessionStorage.getItem(INTRO_KEY) === '1'; } catch { return true; } };
const markIntro = () => { try { sessionStorage.setItem(INTRO_KEY, '1'); } catch { /* storage blocked */ } };
const STOP_MS = 3800;

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
const STAIN = DECOR.find(d => d.id === 'stain')!;
const FACT = ITEMS.find(i => i.id === 'fact')!;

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
  const files = useCaseFiles();
  const [note, setNote] = useState<{ text: string; final?: boolean } | null>(null);
  const [taps, setTaps] = useState<{ id: string; n: number }>({ id: '', n: 0 });
  const [popped, setPopped] = useState<string | null>(null);
  const [ripple, setRipple] = useState(false);
  const [party, setParty] = useState(false);
  const [shake, setShake] = useState(false);
  const [fogDone, setFogDone] = useState(false);
  const [params] = useSearchParams();
  const { flyTo, cancel } = useCamera(camera, reduced);
  const [cam, setCam] = useState({ x: 0, y: 0, scale: 1 });
  const [viewSize, setViewSize] = useState({ w: 1280, h: 800 });
  const [fitScale, setFitScale] = useState(0.75);
  const [focusId, setFocusId] = useState<string | null>(null);
  const [intro, setIntro] = useState(() => !reduced && !params.get('focus') && !introSeen());
  const [tour, setTour] = useState<{ index: number; playing: boolean } | null>(null);
  const camRaf = useRef(0);
  const lod = cam.scale < fitScale * 1.3 ? 'overview' : cam.scale < fitScale * 2.1 ? 'cluster' : 'item';
  const breathing = !reduced && !focusId && !tour && !intro && lod === 'overview';
  const find = useCallback((id: EggId) => {
    const count = files.discover(id);
    if (!count) return;
    haptic(count === files.total ? [20, 40, 20] : 15);
    setNote(count === files.total ? { text: FINAL_NOTE, final: true } : { text: EGGS[id] });
  }, [files]);
  useEffect(() => { if (!note || note.final) return; const t = setTimeout(() => setNote(null), 4800); return () => clearTimeout(t); }, [note]);
  const toggleLights = useCallback(() => { setLightsOn(v => !v); sound.play('pin'); haptic(); }, [sound]);
  // Konami code and "hire" typed while the board has focus.
  const typed = useRef<string[]>([]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest?.('input, textarea, [role="dialog"]')) return;
      if (!(e.target as HTMLElement)?.closest?.('[data-tour-bar]')) setTour(t => t && t.playing ? { ...t, playing: false } : t);
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      typed.current = [...typed.current, k].slice(-10);
      if (typed.current.join() === KONAMI.join()) { typed.current = []; setParty(true); find('konami'); setTimeout(() => setParty(false), 5000); }
      const onBoard = view.current?.contains(document.activeElement);
      if (onBoard && typed.current.slice(-4).join('') === 'hire') { setShake(true); find('hire'); sound.play('paper'); setTimeout(() => setShake(false), 1400); }
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [find, sound]);
  // Lifting the "about me" note uncovers the note pinned beneath it.
  const fact = positions.fact;
  useEffect(() => { if (Math.hypot(fact.x - FACT.x, fact.y - FACT.y) > 140) find('under'); }, [fact.x, fact.y, find]);
  useEffect(() => {
    document.body.classList.add('archive-cursors');
    console.log(`%c
   _____  ___  ____  ___   ___  _  _  ___
  |  _  || _ \\/ ___|| |_| ||_ _|| || || __|
  | |_| ||   /| (__ |  _  | | | | \\/ || _|
  |_| |_||_|_\\\\____||_| |_||___| \\__/ |___|

  Poking around the source? You'd fit right in.
  Contact poster → ${window.location.origin}/archive?focus=hire
`, 'color:#ff6b5b;font-family:monospace');
    return () => document.body.classList.remove('archive-cursors');
  }, []);
  const tapPin = (id: string) => {
    if (popped) return;
    sound.play('pin'); haptic(8);
    const n = taps.id === id ? taps.n + 1 : 1;
    if (n >= 5) { setPopped(id); setTaps({ id: '', n: 0 }); find('pop'); haptic(30); } else setTaps({ id, n });
  };
  const fitTarget = useCallback((): CamTarget | null => {
    const el = view.current; if (!el) return null;
    const availableHeight = el.clientHeight - 140;
    const fit = Math.min(1, (el.clientWidth - 48) / BOARD.width, availableHeight / BOARD.height);
    // Touch screens start with readable pins; the full-board fit is still available through zoom-out.
    const z = el.clientWidth < 640 ? Math.max(0.55, fit) : Math.max(0.24, fit);
    const x = el.clientWidth < 640 ? 20 : (el.clientWidth - BOARD.width * z) / 2;
    const y = el.clientWidth < 640 ? 130 : Math.max(120, (el.clientHeight - BOARD.height * z) / 2);
    setFitScale(z); setViewSize({ w: el.clientWidth, h: el.clientHeight });
    return { x, y, scale: z };
  }, []);
  /** Camera target that centres a board point at a given zoom. */
  const pointTarget = useCallback((bx: number, by: number, scale: number): CamTarget => {
    const el = view.current!;
    return { x: el.clientWidth / 2 - bx * scale, y: el.clientHeight / 2 + 30 - by * scale, scale };
  }, []);
  const flyToItem = useCallback((id: string, opts: { scale?: number; duration?: number } = {}) => {
    const item = ITEMS.find(i => i.id === id), el = view.current; if (!item || !el) return;
    const p = positions[id], [w, h] = SIZE[item.kind];
    const scale = opts.scale ?? Math.min(1.5, (el.clientWidth * 0.5) / w, (el.clientHeight * 0.5) / h);
    setFocusId(id);
    void flyTo(pointTarget(p.x + w / 2, p.y + h / 2, scale), { duration: opts.duration });
  }, [positions, flyTo, pointTarget]);
  const openItem = (item: ArchiveItem) => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    sound.play('pin'); setOpen(item);
    if (!listView) flyToItem(item.id);
  };
  /** Any direct camera input breaks focus and pauses a running tour. */
  const userTookCamera = useCallback(() => {
    cancel(); setFocusId(null);
    setTour(t => t && t.playing ? { ...t, playing: false } : t);
  }, [cancel]);
  // Tour driver: fly to the current stop, then advance after a few seconds.
  useEffect(() => {
    if (!tour) return;
    if (tour.playing) flyToItem(TOUR[tour.index].id);
    if (!tour.playing) return;
    const t = setTimeout(() => setTour(cur => {
      if (!cur) return cur;
      return cur.index + 1 < TOUR.length ? { ...cur, index: cur.index + 1 } : { ...cur, playing: false };
    }), STOP_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour?.index, tour?.playing]);
  const startTour = () => { setOpen(null); setListView(false); setTour({ index: 0, playing: true }); };
  const exitTour = () => { setTour(null); recenter(); };
  const finishIntro = useCallback(() => {
    markIntro(); setIntro(false);
    const t = fitTarget(); if (t) void flyTo(t, { duration: 0.9 });
  }, [fitTarget, flyTo]);
  useEffect(() => { sound.setHum(lightsOn); }, [lightsOn, sound.setHum]);
  const visit = (to: string) => { sound.play('pin'); window.dispatchEvent(new CustomEvent('page-transition', { detail: { to, label: 'Returning Home' } })); };
  function recenter(duration?: number) {
    const t = fitTarget(); if (!t) return;
    setFocusId(null); void flyTo(t, { duration });
  }
  useEffect(() => {
    const onResize = () => { const t = fitTarget(); if (t && !focusId) void flyTo(t, { duration: 0 }); };
    window.addEventListener('resize', onResize); return () => window.removeEventListener('resize', onResize);
  }, [fitTarget, flyTo, focusId]);
  const navigatePin = (id: string, key: string) => {
    const current = positions[id]; if (!current) return;
    const axis = key === 'ArrowLeft' || key === 'ArrowRight' ? 'x' : 'y';
    const direction = key === 'ArrowLeft' || key === 'ArrowUp' ? -1 : 1;
    const next = ITEMS.filter(i => i.id !== id && (positions[i.id][axis] - current[axis]) * direction > 0)
      .sort((a, b) => Math.hypot(positions[a.id].x - current.x, positions[a.id].y - current.y) - Math.hypot(positions[b.id].x - current.x, positions[b.id].y - current.y))[0];
    if (!next) return;
    const pin = view.current?.querySelector<HTMLElement>(`[data-pin="${next.id}"]`);
    pin?.focus({ preventScroll: true });
    flyToItem(next.id, { scale: Math.max(scale, 0.65) });
  };
  const center = (id: string) => {
    const item = ITEMS.find(i => i.id === id), p = positions[id];
    if (!item || !p) return [0, 0];
    return [p.x + SIZE[item.kind][0] / 2, p.y + 5];
  };
  return <main className={`archive-page fixed inset-0 overflow-hidden text-foreground select-none ${lightsOn ? '' : 'neon-off'} ${intro ? 'archive-intro-active' : ''}`}>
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
        <span role="status" className="archive-evidence font-elite text-xs uppercase self-center px-2 py-1">Case files found: {files.found.length}/{files.total}</span>
        <Tool label={lightsOn ? 'Turn lights off' : 'Turn lights on'} pressed={!lightsOn} onClick={toggleLights}><Lightbulb /></Tool>
        <Tool label={listView ? 'Board view' : 'List view'} pressed={listView} onClick={() => setListView(v => !v)}>{listView ? <LayoutGrid /> : <List />}</Tool>
        {!listView && <><Tool label="Zoom out" onClick={() => camera.current?.zoomOut(0.25, reduced ? 0 : 180)}><Minus /></Tool><Tool label="Zoom in" onClick={() => camera.current?.zoomIn(0.25, reduced ? 0 : 180)}><Plus /></Tool><Tool label="Recenter board" onClick={() => recenter()}><Crosshair /></Tool><Tool label={tour ? 'Exit tour' : 'Walk me through'} pressed={Boolean(tour)} onClick={tour ? exitTour : startTour}><Footprints /></Tool><Tool label="Reset pin positions" onClick={() => { setPositions(initialPositions()); recenter(); }}><RotateCcw /></Tool></>}
      </div>
    </header>
    {listView ? <section aria-label="Archive list" className="archive-list h-full overflow-y-auto pt-36 pb-10 px-6 sm:px-10">
      <div className="max-w-3xl mx-auto divide-y divide-border">
        {ITEMS.map(item => <Button key={item.id} variant="ghost" onClick={() => openItem(item)} className="archive-list-item w-full h-auto rounded-none text-left items-start justify-start whitespace-normal py-6 px-0 hover:bg-transparent hover:text-primary">
          <div><p className="font-mono text-xs text-primary uppercase">{item.status ?? 'Personal file'}</p><h2 className="text-2xl font-black mt-2">{item.title}</h2><p className="text-muted-foreground mt-2 leading-relaxed font-normal">{item.body}</p></div>
        </Button>)}
        <div className="py-6"><p className="font-mono text-xs text-primary uppercase">Case files found: {files.found.length}/{files.total}</p>
          <ul className="mt-3 space-y-1 font-hand text-2xl">{files.found.map(id => <li key={id}>{EGGS[id]}</li>)}</ul>
          {files.found.length === files.total && <Link to="/archive/lost-and-found" className="inline-block mt-3 text-primary underline">Open the lost &amp; found</Link>}
        </div>
      </div>
    </section> : <div ref={view} tabIndex={0} role="region" aria-label="Archive board" aria-describedby="board-help" className={`absolute inset-0 board-texture touch-none focus-visible:outline-none ${party ? 'archive-party' : ''}`}
      onKeyDown={e => {
        if (e.target !== e.currentTarget || !e.key.startsWith('Arrow') || !camera.current) return;
        e.preventDefault(); const s = camera.current.state, d = 80;
        camera.current.setTransform(s.positionX + (e.key === 'ArrowLeft' ? d : e.key === 'ArrowRight' ? -d : 0), s.positionY + (e.key === 'ArrowUp' ? d : e.key === 'ArrowDown' ? -d : 0), s.scale, reduced ? 0 : 120);
      }} onPointerDownCapture={() => setTour(t => t && t.playing ? { ...t, playing: false } : t)} onPointerMove={e => setBeam({ x: `${e.clientX}px`, y: `${e.clientY}px` })}>
      <TransformWrapper ref={camera} minScale={0.24} maxScale={2.5} limitToBounds={false} centerZoomedOut={false} wheel={{ step: 0.08 }} panning={{ excluded: ['archive-pin', 'archive-egg'], velocityDisabled: true }} doubleClick={{ disabled: true }} pinch={{ step: 5 }}
        onPanningStart={userTookCamera} onWheelStart={userTookCamera} onPinchingStart={userTookCamera}
        onInit={() => requestAnimationFrame(() => {
          const t = fitTarget();
          if (t && intro) {
            // Wide, slightly low opening position; the push-in lands on the overview.
            camera.current?.setTransform(t.x + BOARD.width * t.scale * 0.2, t.y + 120, t.scale * 0.6, 0);
            setTimeout(() => { void flyTo(t, { duration: 3.2 }); }, 1200);
          } else recenter(0);
          const focus = params.get('focus');
          if (focus) setTimeout(() => { flyToItem(focus, { scale: 1.2 }); view.current?.querySelector<HTMLElement>(`[data-pin="${focus}"]`)?.focus({ preventScroll: true }); }, 300);
        })} onTransform={(_, state) => {
        setScale(state.scale);
        cancelAnimationFrame(camRaf.current);
        camRaf.current = requestAnimationFrame(() => setCam({ x: state.positionX, y: state.positionY, scale: state.scale }));
        const el = view.current; if (!el || state.scale < 2.4) return;
        const cx = (el.clientWidth / 2 - state.positionX) / state.scale, cy = (el.clientHeight / 2 - state.positionY) / state.scale;
        if ([[0, 0], [BOARD.width, 0], [0, BOARD.height], [BOARD.width, BOARD.height]].some(([x, y]) => Math.hypot(cx - x, cy - y) < 300)) find('zoom');
      }}>
        <TransformComponent wrapperClass="archive-camera" contentClass="archive-board">
          <div className={`relative ${breathing ? 'archive-breathe' : ''}`} data-lod={lod} data-focus={focusId ?? undefined} style={{ width: BOARD.width, height: BOARD.height }}>
            {focusId && <style>{`.archive-page [data-pin]:not([data-pin="${focusId}"]), .archive-page .archive-decor-layer { opacity: .5; filter: brightness(.55) saturate(.45); }`}</style>}
            {[0, 1, 2].map(z => <div key={z} className="archive-decor-layer absolute inset-0 pointer-events-none" style={layerStyle(z)}>{DECOR.filter(d => d.z === z).map(d => <DecorObject key={d.id} d={d} />)}
              {z === STAIN.z && <button type="button" aria-label="Coffee ring stain" data-ripple={ripple || undefined} className="archive-egg archive-stain-egg absolute pointer-events-auto rounded-full" style={{ left: STAIN.x, top: STAIN.y, width: STAIN.w, height: STAIN.h }}
                onClick={() => { setRipple(false); requestAnimationFrame(() => setRipple(true)); sound.play('paper'); haptic(); find('stain'); }}>
                <span className="archive-ripple" /><span className="archive-ripple" style={{ animationDelay: '.18s' }} />
                {ripple && <span className="archive-stain-note font-hand">4 cups, 1 bug.</span>}
              </button>}
            </div>)}
            <p aria-hidden="true" className="archive-lod-item absolute font-hand archive-micro" style={{ left: BOARD.width - 96, top: BOARD.height - 22 }}>you zoomed all the way in. respect.</p>
            <div className="absolute inset-0 pointer-events-none" style={layerStyle(3)}>
            <svg className="absolute inset-0 overflow-visible pointer-events-none archive-strings" width={BOARD.width} height={BOARD.height} aria-hidden="true">
              {CONNECTIONS.map(([a, b]) => { const [x1, y1] = center(a), [x2, y2] = center(b); return <path key={a+b} d={`M${x1},${y1} Q${(x1+x2)/2},${Math.max(y1,y2)+70} ${x2},${y2}`} />; })}
            </svg>
            <div className="archive-note archive-under absolute p-4" style={{ left: FACT.x + 20, top: FACT.y + 20, width: 180, height: 160, transform: 'rotate(-3deg)' }} aria-hidden={Math.hypot(fact.x - FACT.x, fact.y - FACT.y) <= 140}>
              <p className="font-hand text-2xl leading-tight">psst. the best ideas hide under other ideas.</p>
            </div>
            {ITEMS.map(item => <PinnedItem key={item.id} item={item} popped={popped === item.id} onTack={() => tapPin(item.id)} onRepin={() => { setPopped(null); sound.play('pin'); haptic(); }} shaking={shake && item.id === 'hire'} fogDone={item.id === 'photo' ? fogDone : undefined} onFogDone={() => { if (!fogDone) { setFogDone(true); find('fog'); } }} pos={positions[item.id]} scale={scale} reducedMotion={reduced} onOpen={() => openItem(item)} onMove={(x, y) => setPositions(p => ({ ...p, [item.id]: { x, y } }))} onSound={sound.play} onNavigate={key => navigatePin(item.id, key)} />)}
            <div className="archive-decor-layer absolute inset-0 pointer-events-none">{DECOR.filter(d => d.z === 3).map(d => <DecorObject key={d.id} d={d} />)}</div>
            </div>
          </div>
        </TransformComponent>
      </TransformWrapper>
      <p id="board-help" className="sr-only">Arrow keys pan the board when it is focused. Tab to a paper, Enter opens it, arrows jump between papers, Shift plus arrows moves it, P presses its pin, R re-pins, F clears fog on the portrait.</p>
      {party && !reduced && <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-20 overflow-hidden">{Array.from({ length: 9 }, (_, i) => <span key={i} className="archive-drift archive-paper stock-newsprint" style={{ top: `${8 + i * 10}%`, animationDelay: `${(i % 4) * 0.35}s`, animationDuration: `${3.6 + (i % 3) * 0.6}s`, rotate: `${i * 23}deg` }} />)}</div>}
      <Atmosphere lightsOn={lightsOn} daylight={daylight} reduced={reduced} />
      {!lightsOn && <div className="archive-flashlight absolute inset-0 pointer-events-none z-20" style={{ '--beam-x': beam.x, '--beam-y': beam.y } as React.CSSProperties} />}
    </div>}
    <div ref={frame} className={`neon-frame pointer-events-none absolute inset-2 sm:inset-4 rounded-lg z-30 ${party ? 'neon-cycle' : ''}`} />
    <PullCord lightsOn={lightsOn} reduced={reduced} onPull={() => { toggleLights(); find('cord'); }} />
    <footer className="absolute bottom-4 sm:bottom-6 inset-x-0 z-40 flex justify-center pointer-events-none">
      <button type="button" aria-pressed={!lightsOn} onClick={toggleLights} className="archive-night pointer-events-auto font-hand text-xl px-3">Best seen at night</button>
    </footer>
    <AnimatePresence>{note && <motion.div key={note.text} role="status" initial={{ opacity: 0, y: 20, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: -2 }} exit={{ opacity: 0, y: 10 }} style={{ position: "fixed", left: "calc(50% - 10rem)", bottom: "4.5rem" }} className="archive-note archive-egg-note z-[45] w-80 p-4 pr-9">
      <p className="font-hand text-2xl leading-tight">{note.text}</p>
      {note.final && <Link to="/archive/lost-and-found" className="font-hand text-xl underline mt-2 inline-block">open the lost &amp; found →</Link>}
      <button type="button" aria-label="Dismiss note" className="absolute top-1 right-2 font-hand text-xl" onClick={() => setNote(null)}>×</button>
    </motion.div>}</AnimatePresence>
    {!listView && <MiniMap positions={positions} cam={cam} view={viewSize} onJump={(bx, by) => { setFocusId(null); void flyTo(pointTarget(bx, by - 30 / cam.scale, Math.max(cam.scale, fitScale))); }} />}
    {tour && <TourBar index={tour.index} playing={tour.playing} reduced={reduced} onPause={() => setTour(t => t && { ...t, playing: false })} onResume={() => setTour(t => t && { index: t.playing || t.index + 1 < TOUR.length ? t.index : 0, playing: true })} onExit={exitTour} onJump={i => setTour({ index: i, playing: true })} />}
    {intro && <CameraIntro onDone={finishIntro} />}
    <AnimatePresence onExitComplete={() => opener.current?.focus({ preventScroll: true })}>{open && <DetailOverlay item={open} reducedMotion={reduced} onClose={close} onVisit={visit} />}</AnimatePresence>
  </main>;
}
