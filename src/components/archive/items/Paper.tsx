import { CSSProperties, ReactNode } from 'react';
import { useSeededPolygon } from '../hooks/useSeededPolygon';

export type Stock = 'photo' | 'newsprint' | 'receipt' | 'index' | 'note' | 'cream' | 'grid';

/** Shared paper surface: stock colour + noise texture + optional torn edge, curl and crease. */
export function Paper({ stock, seed, torn, curl, crease, className = '', style, children }: {
  stock: Stock; seed: number; torn?: number | false; curl?: boolean; crease?: boolean;
  className?: string; style?: CSSProperties; children?: ReactNode;
}) {
  const clip = useSeededPolygon(seed, torn || 0, 16);
  return <div className={`archive-shadow h-full w-full ${className}`}>
    <div className={`archive-stock stock-${stock} relative h-full w-full overflow-hidden`} style={{ clipPath: torn ? clip : undefined, ...style }}>
      {children}
      {crease && <span className="archive-crease" style={{ transform: `rotate(${(seed % 30) - 15}deg)` }} />}
      {curl && <span className="archive-curl" />}
    </div>
  </div>;
}
