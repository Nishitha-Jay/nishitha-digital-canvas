import { useEffect, useRef } from 'react';
import { mulberry32 } from './hooks/useSeededPolygon';

/** Screen-space lighting grade: lamp/sun, fog, one dust canvas, grain, vignette. */
export function Atmosphere({ lightsOn, daylight, reduced }: { lightsOn: boolean; daylight: boolean; reduced: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current, ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    const rand = mulberry32(7);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => { el.width = el.clientWidth * dpr; el.height = el.clientHeight * dpr; };
    resize(); window.addEventListener('resize', resize);
    const count = window.innerWidth < 640 ? 30 : 60;
    const motes = Array.from({ length: count }, () => ({ x: rand(), y: rand(), r: 0.6 + rand() * 1.6, vx: (rand() - 0.5) * 0.00008, vy: -0.00004 - rand() * 0.00008, a: 0.2 + rand() * 0.5 }));
    const color = daylight ? '255,236,200' : '255,200,150';
    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, el.width, el.height);
      for (const m of motes) {
        if (!reduced) { m.x = (m.x + m.vx + 1) % 1; m.y = (m.y + m.vy + 1) % 1; }
        // brighter in the lamp cone (upper-left)
        const lit = Math.max(0.15, 1 - Math.hypot(m.x, m.y) * 0.9);
        ctx.fillStyle = `rgba(${color},${(m.a * lit * (lightsOn ? 1 : 0.35)).toFixed(3)})`;
        ctx.beginPath(); ctx.arc(m.x * el.width, m.y * el.height, m.r * dpr, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, [lightsOn, daylight, reduced]);

  return <div aria-hidden="true" className={`archive-atmos pointer-events-none absolute inset-0 z-[15] overflow-hidden ${lightsOn ? '' : 'atmos-dark'} ${daylight ? 'atmos-day' : ''}`}>
    <div className="atmos-lamp absolute inset-0" />
    {daylight && <div className="atmos-rays absolute inset-0" />}
    <div className="atmos-fog atmos-fog-1" /><div className="atmos-fog atmos-fog-2" /><div className="atmos-fog atmos-fog-3" />
    <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
    <div className="atmos-vignette absolute inset-0" />
    <div className="atmos-grain" />
  </div>;
}
