import React, { useRef, useEffect, useState, Suspense } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from 'next-themes';
import LocalFloatingTrianglesScene from './LocalFloatingTrianglesScene';
import FloatingTrianglesScene from './FloatingTrianglesScene';

gsap.registerPlugin(ScrollTrigger);

interface DigitalSerenityProps {
    children?: React.ReactNode;
}

const DigitalSerenity: React.FC<DigitalSerenityProps> = ({ children }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollProgressRef = useRef(0);
    const mousePosRef = useRef({ x: 0, y: 0 });
    const { resolvedTheme } = useTheme();
    const [isDark, setIsDark] = useState(true);

    // Sync theme state (resolvedTheme may be undefined initially)
    useEffect(() => {
        setIsDark(resolvedTheme !== 'light');
    }, [resolvedTheme]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        /* ── Mouse & Touch tracking for parallax ── */
        const handleMouseMove = (e: MouseEvent) => {
            const rect = container.getBoundingClientRect();
            // Normalize to -1..1
            mousePosRef.current = {
                x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
                y: -((e.clientY - rect.top) / rect.height - 0.5) * 2,
            };
        };

        const handleTouchMove = (e: TouchEvent) => {
            if (e.touches.length > 0) {
                const touch = e.touches[0];
                const rect = container.getBoundingClientRect();
                mousePosRef.current = {
                    x: ((touch.clientX - rect.left) / rect.width - 0.5) * 2.2,
                    y: -((touch.clientY - rect.top) / rect.height - 0.5) * 2.2,
                };
            }
        };

        container.addEventListener('mousemove', handleMouseMove);
        container.addEventListener('touchmove', handleTouchMove, { passive: true });

        /* ── GSAP ScrollTrigger: drives scroll progress for the 3D scene ── */
        const st = ScrollTrigger.create({
            trigger: container,
            start: 'top bottom',   // begin as section top enters viewport bottom
            end: 'top center',     // fully visible when section top reaches viewport center
            scrub: 1.2,            // smoother scrub
            onUpdate: (self) => {
                scrollProgressRef.current = self.progress;
            },
            onLeaveBack: () => {
                scrollProgressRef.current = 0;
            },
        });

        return () => {
            container.removeEventListener('mousemove', handleMouseMove);
            container.removeEventListener('touchmove', handleTouchMove);
            st.kill();
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="relative min-h-[40vh] md:min-h-[70vh] bg-white dark:bg-black text-foreground dark:text-white overflow-hidden w-full flex items-center justify-center border-t border-border dark:border-zinc-900 transition-colors duration-300"
        >
            {/* Native Three.js 3D Floating Shapes Background */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                <Suspense fallback={null}>
                    <LocalFloatingTrianglesScene
                        scrollProgress={scrollProgressRef}
                        mousePos={mousePosRef}
                        isDarkMode={isDark}
                    />
                </Suspense>
            </div>

            {/* Subtle vignette overlay for depth */}
            <div
                className="absolute inset-0 pointer-events-none z-[1] transition-all duration-300"
                style={{
                    background: isDark
                        ? 'radial-gradient(ellipse at center, transparent 35%, rgba(0, 0, 0, 0.6) 100%)'
                        : 'radial-gradient(ellipse at center, transparent 40%, rgba(255, 255, 255, 0.6) 100%)',
                }}
                aria-hidden="true"
            />

            {/* Primary Children Wrapper */}
            <div className="relative z-10 w-full flex flex-col items-center justify-center text-center px-4 md:px-20 py-10 md:py-20">
                {children}
            </div>
        </div>
    );
};

export default DigitalSerenity;
