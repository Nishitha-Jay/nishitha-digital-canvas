import { useEffect, useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import UISoundManager from "@/lib/audio";

// Canvas Osc/Wave Helper
class Osc {
  phase: number;
  offset: number;
  frequency: number;
  amplitude: number;

  constructor(options: { phase?: number; offset?: number; frequency?: number; amplitude?: number } = {}) {
    this.phase = options.phase || 0;
    this.offset = options.offset || 0;
    this.frequency = options.frequency || 0.0015;
    this.amplitude = options.amplitude || 1;
  }

  update() {
    this.phase += this.frequency;
    return this.offset + Math.sin(this.phase) * this.amplitude;
  }
}

class NodeItem {
  x: number = 0;
  y: number = 0;
  vx: number = 0;
  vy: number = 0;
}

class LineItem {
  spring: number;
  friction: number;
  nodes: NodeItem[];

  constructor(options: { spring: number }, size: number, startPos: { x: number; y: number }, friction: number, dampening: number, tension: number) {
    this.spring = options.spring + 0.1 * Math.random() - 0.02;
    this.friction = friction + 0.01 * Math.random() - 0.002;
    this.nodes = [];
    for (let n = 0; n < size; n++) {
      const node = new NodeItem();
      node.x = startPos.x;
      node.y = startPos.y;
      this.nodes.push(node);
    }
  }

  update(targetPos: { x: number; y: number }, dampening: number, tension: number) {
    let e = this.spring;
    const t = this.nodes[0];
    t.vx += (targetPos.x - t.x) * e;
    t.vy += (targetPos.y - t.y) * e;

    for (let i = 0; i < this.nodes.length; i++) {
      const node = this.nodes[i];
      if (i > 0) {
        const prevNode = this.nodes[i - 1];
        node.vx += (prevNode.x - node.x) * e;
        node.vy += (prevNode.y - node.y) * e;
        node.vx += prevNode.vx * dampening;
        node.vy += prevNode.vy * dampening;
      }
      node.vx *= this.friction;
      node.vy *= this.friction;
      node.x += node.vx;
      node.y += node.vy;
      e *= tension;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    let n = this.nodes[0].x;
    let i = this.nodes[0].y;
    ctx.beginPath();
    ctx.moveTo(n, i);
    let a = 1;
    const o = this.nodes.length - 2;
    for (; a < o; a++) {
      const e = this.nodes[a];
      const t = this.nodes[a + 1];
      n = 0.5 * (e.x + t.x);
      i = 0.5 * (e.y + t.y);
      ctx.quadraticCurveTo(e.x, e.y, n, i);
    }
    const e = this.nodes[a];
    const t = this.nodes[a + 1];
    ctx.quadraticCurveTo(e.x, e.y, t.x, t.y);
    ctx.stroke();
    ctx.closePath();
  }
}

// Coral element detection helper
function isCoralColor(str: string): boolean {
  if (!str || str === 'transparent' || str === 'rgba(0, 0, 0, 0)') return false;
  const match = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (match) {
    const r = parseInt(match[1], 10);
    const g = parseInt(match[2], 10);
    const b = parseInt(match[3], 10);
    // Brand coral is #FF5031 (255, 80, 49) or hover variant (255, 120, 30)
    if (r >= 210 && g >= 35 && g <= 140 && b <= 75) {
      return true;
    }
  }
  return false;
}

// Fast, zero-overhead coral element detection (no getComputedStyle layout thrashing)
function checkIsOverCoral(target: Element | null): boolean {
  if (!target) return false;

  // Immediate class and attribute matching
  if (
    target.closest(`
      .text-primary, [class*="text-primary"],
      .bg-primary, [class*="bg-primary"],
      .border-primary, [class*="border-primary"],
      [class*="FF5031"], [class*="ff5031"],
      .shutter-vertical:hover, .shutter-vertical.shutter-active,
      .shutter-vertical-open:hover, .shutter-vertical-open.shutter-active,
      [data-coral="true"], .coral-text-element
    `)
  ) {
    return true;
  }

  // Check inline styles up to 3 parent levels (fast attribute lookups)
  let curr: Element | null = target;
  let depth = 0;
  while (curr && depth < 3 && curr !== document.body) {
    const styleAttr = curr.getAttribute('style') || '';
    if (
      styleAttr.includes('#FF5031') ||
      styleAttr.includes('--primary') ||
      styleAttr.includes('255, 80, 49')
    ) {
      return true;
    }
    curr = curr.parentElement;
    depth++;
  }

  return false;
}

export default function CustomCursor() {
  const [isMobile, setIsMobile] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isClicking, setIsClicking] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isOverCoral, setIsOverCoral] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Shared references for canvas loop coordinates to bypass state rerenders
  const posRef = useRef({ x: 0, y: 0 });
  const isHoveringRef = useRef(false);
  const isOverCoralRef = useRef(false);
  const ctxRunningRef = useRef(false);
  const lastHoveredElementRef = useRef<HTMLElement | null>(null);

  // Toggle body class to release cursor: none and show native OS cursor over coral
  useEffect(() => {
    if (isOverCoral) {
      document.body.classList.add("cursor-on-coral-active");
    } else {
      document.body.classList.remove("cursor-on-coral-active");
    }
    return () => {
      document.body.classList.remove("cursor-on-coral-active");
    };
  }, [isOverCoral]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const x = e.clientX;
    const y = e.clientY;

    setPosition({ x, y });
    posRef.current = { x, y };

    if (!isVisible) setIsVisible(true);

    const target = (e.target as Element | null) || (document.elementFromPoint(x, y) as Element | null);
    const overCoral = checkIsOverCoral(target);
    if (overCoral !== isOverCoralRef.current) {
      isOverCoralRef.current = overCoral;
      document.body.classList.toggle("cursor-on-coral-active", overCoral);
      setIsOverCoral(overCoral);
    }
  }, [isVisible]);

  const handleMouseDown = useCallback((e: MouseEvent) => {
    setIsClicking(true);
    const target = e.target as HTMLElement;
    if (target) {
      if (target.closest('.footer-credits, .theme-toggle-btn, .scroll-to-top-btn')) return;

      const isNav = target.closest('nav button, nav a, .fixed.top-6 button');
      const isFooterItem = target.closest('footer a, footer button');
      const isButton = target.closest('button, a, [role="button"]');

      // Page transition has its own whoosh sound, so don't double play regular click
      const isFullArchive = target.closest('button')?.textContent?.includes('VIEW FULL ARCHIVE');

      if (isFullArchive) {
        // Handled via PageTransition.tsx event listener
      } else if (isNav || isFooterItem || isButton) {
        UISoundManager.playClick();
      }
    }
  }, []);

  const handleMouseUp = useCallback(() => setIsClicking(false), []);

  const handleMouseOver = useCallback((e: MouseEvent) => {
    const target = e.target as Element | null;
    if (target) {
      const overCoral = checkIsOverCoral(target);
      if (overCoral !== isOverCoralRef.current) {
        isOverCoralRef.current = overCoral;
        document.body.classList.toggle("cursor-on-coral-active", overCoral);
        setIsOverCoral(overCoral);
      }

      const isExcludeHover = target.closest('.footer-credits, .theme-toggle-btn, .scroll-to-top-btn');
      const matchingElement = !isExcludeHover ? target.closest(
        'nav button, nav a, .fixed.top-6 button, footer a, button.rounded-full, a.rounded-full, .shutter-vertical.rounded-full, .contact-book-btn, .contact-submit-btn'
      ) as HTMLElement | null : null;

      if (matchingElement) {
        if (lastHoveredElementRef.current !== matchingElement) {
          UISoundManager.playHover();
          lastHoveredElementRef.current = matchingElement;
        }
      } else {
        lastHoveredElementRef.current = null;
      }

      if (target.closest('a, button, input, select, textarea, [role="button"], [data-hover="true"], .interactive-hover')) {
        setIsHovering(true);
        isHoveringRef.current = true;
      }
    }
  }, []);

  const handleMouseOut = useCallback((e: MouseEvent) => {
    const target = e.target as Element | null;
    if (target) {
      const relatedTarget = e.relatedTarget as Element | null;
      const overCoral = checkIsOverCoral(relatedTarget);
      if (overCoral !== isOverCoralRef.current) {
        isOverCoralRef.current = overCoral;
        document.body.classList.toggle("cursor-on-coral-active", overCoral);
        setIsOverCoral(overCoral);
      }

      if (lastHoveredElementRef.current && (!relatedTarget || !lastHoveredElementRef.current.contains(relatedTarget))) {
        lastHoveredElementRef.current = null;
      }

      if (target.closest('a, button, input, select, textarea, [role="button"], [data-hover="true"], .interactive-hover')) {
        setIsHovering(false);
        isHoveringRef.current = false;
      }
    }
  }, []);

  useEffect(() => {
    // Detect true touch-only devices without a fine pointer
    const checkIsTouchOnly = () => {
      const isCoarse = window.matchMedia("(pointer: coarse)").matches;
      const hasFine = window.matchMedia("(pointer: fine)").matches || window.matchMedia("(any-pointer: fine)").matches;
      return isCoarse && !hasFine;
    };

    setIsMobile(checkIsTouchOnly());

    const handler = () => setIsMobile(checkIsTouchOnly());
    const mediaQueryCoarse = window.matchMedia("(pointer: coarse)");
    mediaQueryCoarse.addEventListener("change", handler);

    return () => mediaQueryCoarse.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);

    // Add custom cursor active class to body for global CSS overrides
    document.body.classList.add("custom-cursor-active");

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [isMobile, handleMouseMove, handleMouseDown, handleMouseUp, handleMouseOver, handleMouseOut]);

  // Canvas Trail rendering logic (Spline component retains brand coral color throughout)
  useEffect(() => {
    if (isMobile || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctxRunningRef.current = true;

    const E = {
      friction: 0.5,
      trails: 20,
      size: 50,
      dampening: 0.25,
      tension: 0.98,
    };

    const f = new Osc({
      phase: Math.random() * 2 * Math.PI,
      amplitude: 15, // Drift hue slightly around brand coral
      frequency: 0.002,
      offset: 9, // Hue 9 is the primary coral color (#FF5031)
    });

    let lines: LineItem[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const initLines = () => {
      lines = [];
      for (let e = 0; e < E.trails; e++) {
        lines.push(
          new LineItem(
            { spring: 0.45 + (e / E.trails) * 0.025 },
            E.size,
            posRef.current,
            E.friction,
            E.dampening,
            E.tension
          )
        );
      }
    };

    // Initialize lines and size
    resizeCanvas();
    initLines();

    window.addEventListener('resize', resizeCanvas);
    document.body.addEventListener('orientationchange', resizeCanvas);

    const render = () => {
      if (!ctxRunningRef.current) return;

      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'lighter';

      const hue = Math.round(f.update());
      const isHoveredLocal = isHoveringRef.current;

      // Brand coral ribbon trail for spline component
      ctx.strokeStyle = `hsla(${hue}, 100%, 60%, ${isHoveredLocal ? 0.35 : 0.18})`;
      ctx.lineWidth = isHoveredLocal ? 1.5 : 0.8;

      for (let e = 0; e < E.trails; e++) {
        const line = lines[e];
        if (line) {
          line.update(posRef.current, E.dampening, E.tension);
          line.draw(ctx);
        }
      }

      window.requestAnimationFrame(render);
    };

    // Rebuild trails on first movement for nice startup
    const onFirstMove = () => {
      initLines();
      document.removeEventListener('mousemove', onFirstMove);
    };
    document.addEventListener('mousemove', onFirstMove);

    render();

    return () => {
      ctxRunningRef.current = false;
      window.removeEventListener('resize', resizeCanvas);
      document.body.removeEventListener('orientationchange', resizeCanvas);
      document.removeEventListener('mousemove', onFirstMove);
    };
  }, [isMobile]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Dynamic Ribbon spline canvas: fades out over coral */}
      <canvas
        ref={canvasRef}
        id="cursor-canvas"
        className={cn(
          "pointer-events-none fixed inset-0 z-[99998] transition-opacity duration-150",
          isOverCoral && "opacity-0"
        )}
      />

      {/* Main cursor dot: Tracks cursor position instantly with 0ms lag, fades out over coral */}
      <motion.div
        className="cursor-main"
        animate={{
          x: position.x - 8,
          y: position.y - 8,
          scale: isOverCoral ? 0.2 : isClicking ? 0.7 : isHovering ? 1.3 : 1,
          opacity: isOverCoral ? 0 : 1,
          backgroundColor: isHovering
            ? 'rgb(255, 120, 30)'
            : 'rgb(255, 80, 49)',
        }}
        transition={{
          x: { duration: 0 },
          y: { duration: 0 },
          scale: { type: 'spring', damping: 20, stiffness: 400 },
          opacity: { duration: 0.12 },
        }}
      />

      {/* Trailing circle: Snappy, fluid spring with zero sluggish drag */}
      <motion.div
        className="cursor-trail"
        animate={{
          x: position.x - 16,
          y: position.y - 16,
          scale: isOverCoral ? 0.2 : isClicking ? 0.7 : isHovering ? 1.5 : 1,
          opacity: isOverCoral ? 0 : 1,
          borderColor: isHovering
            ? 'rgb(255, 140, 40)'
            : 'rgb(255, 80, 49)',
          borderWidth: isHovering ? '3px' : '2px',
        }}
        transition={{
          x: { type: 'spring', damping: 28, stiffness: 550, mass: 0.2 },
          y: { type: 'spring', damping: 28, stiffness: 550, mass: 0.2 },
          scale: { type: 'spring', damping: 20, stiffness: 400 },
          opacity: { duration: 0.12 },
        }}
        initial={false}
      />

      {/* Outer glow blob: Smooth ambient aura without lagging behind */}
      <motion.div
        className="cursor-glow"
        animate={{
          x: position.x - 24,
          y: position.y - 24,
          scale: isOverCoral ? 0.2 : isClicking ? 0.6 : isHovering ? 2.0 : 1,
          opacity: isOverCoral ? 0 : isHovering ? 0.85 : 0.45,
        }}
        transition={{
          x: { type: 'spring', damping: 30, stiffness: 420, mass: 0.25 },
          y: { type: 'spring', damping: 30, stiffness: 420, mass: 0.25 },
          scale: { type: 'spring', damping: 25, stiffness: 350 },
          opacity: { duration: 0.12 },
        }}
        initial={false}
      />
    </>
  );
}
