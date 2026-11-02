export const Pushpin = ({ className = '' }: { className?: string }) => <span className={`archive-tack ${className}`} />;
export const Washi = ({ className = '' }: { className?: string }) => <span className={`archive-washi ${className}`} />;
export const TapeStrip = ({ className = '' }: { className?: string }) => <span className={`archive-tape ${className}`} />;

export function Paperclip() {
  return <svg viewBox="0 0 24 64" className="h-full w-full archive-clip" aria-hidden="true">
    <path d="M8 18 V50 a6 6 0 0 0 12 0 V10 a8 8 0 0 0 -16 0 V48 a4 4 0 0 0 8 0 V18" />
  </svg>;
}

export function PinCluster({ seed }: { seed: number }) {
  const spots = [[8, 6], [34, 2], [22, 26], [48, 22]].map(([x, y], i) => ({ x: x + ((seed * (i + 3)) % 7), y }));
  return <div className="relative h-full w-full">{spots.map((s, i) => <span key={i} className={`archive-tack archive-tack-loose ${i % 2 ? 'archive-tack-alt' : ''}`} style={{ left: s.x, top: s.y }} />)}</div>;
}
