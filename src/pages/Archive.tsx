import { useRef, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

const Archive = () => {
    const navigate = useNavigate();
    const pageRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const subRef = useRef<HTMLParagraphElement>(null);
    const backRef = useRef<HTMLButtonElement>(null);
    const barsRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const iconRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            // 1. Stagger the horizontal construction bars in from offscreen
            tl.fromTo(
                ".construction-bar",
                { scaleX: 0 },
                { scaleX: 1, duration: 0.8, stagger: 0.08 },
                0
            );

            // 2. Animate the heading letters
            tl.fromTo(
                ".archive-char",
                { opacity: 0, y: 80, rotateX: -90, scale: 0.5, filter: "blur(12px)" },
                {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    scale: 1,
                    filter: "blur(0px)",
                    stagger: 0.04,
                    duration: 0.6,
                },
                0.3
            );

            // 3. Subtitle and back fade in
            tl.fromTo(
                subRef.current,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8 },
                0.9
            );
            tl.fromTo(
                backRef.current,
                { opacity: 0, x: -20 },
                { opacity: 1, x: 0, duration: 0.6 },
                1
            );

            // 4. Progress bar animation
            tl.fromTo(
                progressRef.current,
                { scaleX: 0 },
                { scaleX: 1, duration: 1.5, ease: "power2.inOut" },
                1
            );

            // 5. Gear icon continuous spin
            gsap.to(iconRef.current, {
                rotation: 360,
                duration: 6,
                repeat: -1,
                ease: "none",
            });

            // 6. Pulsing glow on the heading
            gsap.to(".archive-glow", {
                opacity: 0.6,
                scale: 1.05,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            // 7. Floating particles
            gsap.utils.toArray<HTMLDivElement>(".float-particle").forEach((p) => {
                gsap.to(p, {
                    y: `random(-60, 60)`,
                    x: `random(-40, 40)`,
                    opacity: `random(0.2, 0.8)`,
                    duration: `random(3, 6)`,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                    delay: `random(0, 3)`,
                });
            });
        }, pageRef);

        return () => ctx.revert();
    }, []);

    // Split text into characters for animation
    const renderChars = (text: string, prefix: string) =>
        text.split("").map((char, i) => (
            <span
                key={`${prefix}-${i}`}
                className="archive-char inline-block will-change-[opacity,transform,filter]"
                style={{ perspective: "600px" }}
            >
                {char === " " ? "\u00A0" : char}
            </span>
        ));

    return (
        <div
            ref={pageRef}
            className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4 relative overflow-hidden select-none"
        >
            {/* ── Floating particles ── */}
            {Array.from({ length: 20 }).map((_, i) => (
                <div
                    key={i}
                    className="float-particle absolute rounded-full bg-primary/20"
                    style={{
                        width: `${Math.random() * 6 + 2}px`,
                        height: `${Math.random() * 6 + 2}px`,
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        opacity: 0.3,
                    }}
                />
            ))}

            {/* ── Construction bars (decorative) ── */}
            <div
                ref={barsRef}
                className="absolute inset-0 pointer-events-none overflow-hidden"
            >
                {Array.from({ length: 8 }).map((_, i) => (
                    <div
                        key={i}
                        className="construction-bar absolute h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent origin-left"
                        style={{
                            top: `${12 + i * 11}%`,
                            left: 0,
                            right: 0,
                        }}
                    />
                ))}
            </div>

            {/* ── Back button ── */}
            <button
                ref={backRef}
                onClick={() => {
                    window.dispatchEvent(new CustomEvent('page-transition', {
                        detail: { to: '/', label: 'Returning Home' }
                    }));
                }}
                className="absolute top-8 left-8 flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-mono tracking-widest text-sm uppercase opacity-0 z-10"
            >
                <ArrowLeft size={16} />
                Back to Home
            </button>

            {/* ── Main content ── */}
            <div className="text-center relative z-10">
                {/* Gear icon */}
                <div ref={iconRef} className="mx-auto mb-8 w-16 h-16 md:w-20 md:h-20">
                    <svg
                        viewBox="0 0 100 100"
                        fill="none"
                        className="w-full h-full text-primary/40"
                    >
                        <path
                            d="M50 30a20 20 0 100 40 20 20 0 000-40zm0 30a10 10 0 110-20 10 10 0 010 20z"
                            fill="currentColor"
                        />
                        <path
                            d="M93 43h-7.1a36.4 36.4 0 00-4.4-10.6l5-5a3 3 0 000-4.2l-4.2-4.2a3 3 0 00-4.2 0l-5 5A36.4 36.4 0 0062.5 19.6V12.5a3 3 0 00-3-3h-6a3 3 0 00-3 3v7.1a36.4 36.4 0 00-10.6 4.4l-5-5a3 3 0 00-4.2 0l-4.2 4.2a3 3 0 000 4.2l5 5A36.4 36.4 0 0027.1 43H20a3 3 0 00-3 3v6a3 3 0 003 3h7.1a36.4 36.4 0 004.4 10.6l-5 5a3 3 0 000 4.2l4.2 4.2a3 3 0 004.2 0l5-5a36.4 36.4 0 0010.6 4.4v7.1a3 3 0 003 3h6a3 3 0 003-3v-7.1a36.4 36.4 0 0010.6-4.4l5 5a3 3 0 004.2 0l4.2-4.2a3 3 0 000-4.2l-5-5A36.4 36.4 0 0085.9 55H93a3 3 0 003-3v-6a3 3 0 00-3-3z"
                            fill="currentColor"
                            opacity="0.5"
                        />
                    </svg>
                </div>

                {/* Heading */}
                <h1
                    ref={headingRef}
                    className="text-[12vw] md:text-[7vw] font-black tracking-tighter uppercase leading-[0.85] mb-4 relative"
                >
                    {/* Glow layer */}
                    <span className="archive-glow absolute inset-0 text-primary/10 blur-2xl pointer-events-none select-none" aria-hidden="true">
                        UNDER CONSTRUCTION
                    </span>

                    <span className="block">{renderChars("UNDER", "u")}</span>
                    <span className="block text-primary italic">
                        {renderChars("CONSTRUCTION", "c")}
                    </span>
                </h1>

                {/* Subtitle */}
                <p
                    ref={subRef}
                    className="text-muted-foreground font-medium uppercase tracking-[0.3em] text-xs md:text-sm mb-12 opacity-0"
                >
                    Full archive is being crafted with precision.
                </p>

                {/* Progress bar */}
                <div className="w-64 md:w-96 mx-auto">
                    <div className="flex justify-between text-xs font-mono text-muted-foreground mb-2 tracking-widest">
                        <span>PROGRESS</span>
                        <span className="text-primary">23%</span>
                    </div>
                    <div className="h-[3px] bg-border rounded-full overflow-hidden">
                        <div
                            ref={progressRef}
                            className="h-full bg-gradient-to-r from-primary/60 via-primary to-primary/60 rounded-full origin-left"
                            style={{ width: "23%", transform: "scaleX(0)" }}
                        />
                    </div>
                </div>
            </div>

            {/* ── Bottom ticker tape ── */}
            <div className="absolute bottom-0 left-0 right-0 overflow-hidden h-10 flex items-center border-t border-border/50 bg-background/80 backdrop-blur-sm">
                <div className="whitespace-nowrap animate-[scroll_20s_linear_infinite] flex gap-8 text-xs font-mono tracking-[0.3em] text-muted-foreground/50 uppercase">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <span key={i}>
                            ◆ MORE PROJECTS LOADING ◆ ARCHIVE UNDER CONSTRUCTION ◆ STAY
                            TUNED ◆ BUILDING GREATNESS
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Archive;
