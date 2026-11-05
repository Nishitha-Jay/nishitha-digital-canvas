import { RefObject, useCallback, useRef } from 'react';
import type { ReactZoomPanPinchRef } from 'react-zoom-pan-pinch';

export interface CamTarget { x: number; y: number; scale: number }
export interface FlyOptions { duration?: number; scale?: number }

/** cubic-bezier(0.22, 1, 0.36, 1) solved with Newton iterations. */
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const ax = 3 * x1 - 3 * x2 + 1, bx = 3 * x2 - 6 * x1, cx = 3 * x1;
  const ay = 3 * y1 - 3 * y2 + 1, by = 3 * y2 - 6 * y1, cy = 3 * y1;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    let t = x;
    for (let i = 0; i < 6; i++) { const d = dx(t); if (Math.abs(d) < 1e-6) break; t -= (sx(t) - x) / d; }
    t = Math.min(1, Math.max(0, t));
    return ((ay * t + by) * t + cy) * t;
  };
}
export const CAMERA_EASE = bezier(0.22, 1, 0.36, 1);

/** Duration grows with travel distance, clamped to 0.8–1.6s. */
export function flyDuration(from: CamTarget, to: CamTarget) {
  const travel = Math.hypot(to.x - from.x, to.y - from.y) + Math.abs(Math.log(to.scale / from.scale)) * 900;
  return Math.min(1.6, Math.max(0.8, 0.8 + travel / 2500));
}

/** The one helper every programmatic camera move goes through. */
export function useCamera(camera: RefObject<ReactZoomPanPinchRef>, reduced: boolean) {
  const raf = useRef(0);
  const cancel = useCallback(() => cancelAnimationFrame(raf.current), []);
  const flyTo = useCallback((to: CamTarget, opts: FlyOptions = {}) => new Promise<void>(resolve => {
    const cam = camera.current; if (!cam) return resolve();
    cancelAnimationFrame(raf.current);
    const s = cam.state, from = { x: s.positionX, y: s.positionY, scale: s.scale };
    const target = { ...to, scale: opts.scale ?? to.scale };
    const duration = (opts.duration ?? flyDuration(from, target)) * 1000;
    if (reduced || duration <= 0) { cam.setTransform(target.x, target.y, target.scale, 0); return resolve(); }
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration), e = CAMERA_EASE(p);
      // Scale interpolates in log space so zooming feels linear to the eye.
      const sc = from.scale * Math.pow(target.scale / from.scale, e);
      // Keep the board point under the screen centre moving on a straight path.
      cam.setTransform(from.x + (target.x - from.x) * e, from.y + (target.y - from.y) * e, sc, 0);
      if (p < 1) raf.current = requestAnimationFrame(step); else resolve();
    };
    raf.current = requestAnimationFrame(step);
  }), [camera, reduced]);
  return { flyTo, cancel };
}
