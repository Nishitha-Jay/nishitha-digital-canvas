import { useEffect, useState } from 'react';
import { Pause, Play, X } from 'lucide-react';
import { TOUR } from '@/data/board';

/** Film lower-third: typewriter caption, progress dots, Resume/Pause and Exit. */
export function TourBar({ index, playing, reduced, onPause, onResume, onExit, onJump }: {
  index: number; playing: boolean; reduced: boolean;
  onPause: () => void; onResume: () => void; onExit: () => void; onJump: (i: number) => void;
}) {
  const stop = TOUR[index];
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (reduced) { setShown(stop.caption.length); return; }
    setShown(0);
    const t = setInterval(() => setShown(n => { if (n >= stop.caption.length) { clearInterval(t); return n; } return n + 1; }), 28);
    return () => clearInterval(t);
  }, [stop, reduced]);
  return <div data-tour-bar className="archive-tour fixed inset-x-0 bottom-14 sm:bottom-16 z-[45] flex justify-center px-4 pointer-events-none">
    <div className="archive-tour-panel pointer-events-auto w-full max-w-xl px-5 py-3">
      <div className="flex items-center justify-between gap-3">
        <p className="font-elite text-[10px] uppercase tracking-[0.3em] text-primary">{String(index + 1).padStart(2, '0')} / {String(TOUR.length).padStart(2, '0')} · {stop.label}</p>
        <div className="flex gap-1">
          <button type="button" className="archive-tour-btn" aria-label={playing ? 'Pause tour' : 'Resume tour'} onClick={playing ? onPause : onResume}>{playing ? <Pause size={14} /> : <Play size={14} />}<span>{playing ? 'Pause' : 'Resume'}</span></button>
          <button type="button" className="archive-tour-btn" aria-label="Exit tour" onClick={onExit}><X size={14} /><span>Exit</span></button>
        </div>
      </div>
      <p className="font-elite text-sm sm:text-base mt-2 min-h-[2.75rem] leading-snug" aria-live="polite">
        <span className="sr-only">{stop.caption}</span>
        <span aria-hidden="true">{stop.caption.slice(0, shown)}<span className="archive-caret">▍</span></span>
      </p>
      <div className="flex gap-1.5 mt-2" role="group" aria-label="Tour stops">
        {TOUR.map((s, i) => <button key={s.id} type="button" aria-label={`Go to stop ${i + 1}: ${s.label}`} aria-current={i === index || undefined} onClick={() => onJump(i)} className={`archive-tour-dot ${i === index ? 'is-active' : i < index ? 'is-done' : ''}`} />)}
      </div>
    </div>
  </div>;
}
