import { useEffect } from 'react';

/** Once-per-session opening shot: black, neon draws itself, flickers on, fog parts. Any input skips. */
export function CameraIntro({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 4500);
    const skip = () => onDone();
    window.addEventListener('pointerdown', skip); window.addEventListener('keydown', skip); window.addEventListener('wheel', skip, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener('pointerdown', skip); window.removeEventListener('keydown', skip); window.removeEventListener('wheel', skip); };
  }, [onDone]);
  return <div className="archive-intro fixed inset-0 z-[60] pointer-events-none" aria-hidden="false">
    <div className="archive-intro-black absolute inset-0" />
    <div className="archive-intro-fog archive-intro-fog-l absolute" /><div className="archive-intro-fog archive-intro-fog-r absolute" />
    <svg className="archive-intro-neon absolute inset-2 sm:inset-4" style={{ width: 'calc(100% - 1rem)', height: 'calc(100% - 1rem)' }} aria-hidden="true">
      <rect x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="8" pathLength={100} />
    </svg>
    <button type="button" onClick={onDone} className="archive-intro-skip pointer-events-auto absolute bottom-6 right-6 font-elite text-xs uppercase tracking-widest px-3 py-2">Skip intro</button>
  </div>;
}
