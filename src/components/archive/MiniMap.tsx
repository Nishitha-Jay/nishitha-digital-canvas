import { BOARD, ITEMS, SIZE } from '@/data/board';

const W = 180, K = W / BOARD.width, H = BOARD.height * K;

/** Desktop-only board thumbnail with a live viewport rectangle; click to jump. */
export function MiniMap({ positions, cam, view, onJump }: {
  positions: Record<string, { x: number; y: number }>;
  cam: { x: number; y: number; scale: number }; view: { w: number; h: number };
  onJump: (bx: number, by: number) => void;
}) {
  const vx = -cam.x / cam.scale, vy = -cam.y / cam.scale, vw = view.w / cam.scale, vh = view.h / cam.scale;
  return <button type="button" aria-label="Mini-map: click to move the camera there" className="archive-minimap hidden md:block fixed bottom-6 left-6 z-40 p-1.5"
    onClick={e => { const r = e.currentTarget.firstElementChild!.getBoundingClientRect(); onJump((e.clientX - r.left) / K, (e.clientY - r.top) / K); }}>
    <svg width={W} height={H} viewBox={`0 0 ${BOARD.width} ${BOARD.height}`} aria-hidden="true" className="block">
      <rect width={BOARD.width} height={BOARD.height} className="archive-minimap-board" />
      {ITEMS.map(i => { const p = positions[i.id], [w, h] = SIZE[i.kind]; return <rect key={i.id} x={p.x} y={p.y} width={w} height={h} className="archive-minimap-item" />; })}
      <rect x={vx} y={vy} width={vw} height={vh} className="archive-minimap-view" />
    </svg>
  </button>;
}
