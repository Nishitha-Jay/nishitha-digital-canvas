import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Settings } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Testimonials = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const subRef = useRef<HTMLDivElement>(null);
    const iconRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add(
            {
                full: "(prefers-reduced-motion: no-preference)",
                reduced: "(prefers-reduced-motion: reduce)",
            },
            (context) => {
                const { reduced } = context.conditions!;

                const tl = gsap.timeline({
                    defaults: { duration: reduced ? 0 : undefined },
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                        toggleActions: "play none none reverse",
                    }
                });

                // 1. Heading letters — dramatic elastic spring entrance
                tl.fromTo(
                    ".testimonial-char",
                    { autoAlpha: 0, yPercent: 100, rotateX: -45, scale: 0.7 },
                    {
                        autoAlpha: 1,
                        yPercent: 0,
                        rotateX: 0,
                        scale: 1,
                        stagger: 0.03,
                        duration: reduced ? 0 : 1,
                        ease: "elastic.out(1, 0.5)"
                    }
                );

                // 2. Subtitle fade and slide up with overshoot
                tl.fromTo(
                    subRef.current,
                    { autoAlpha: 0, yPercent: 30 },
                    { autoAlpha: 1, yPercent: 0, duration: reduced ? 0 : 0.8, ease: "back.out(1.7)" },
                    "<0.3"
                );

                // 3. Gear icon — snappy pop-in
                tl.fromTo(iconRef.current,
                    { scale: 0, autoAlpha: 0, rotation: -180 },
                    { scale: 1, autoAlpha: 1, rotation: 0, duration: reduced ? 0 : 0.8, ease: "back.out(3)" },
                    "<0.2"
                );

                // Continuous gear spin (only for full motion)
                if (!reduced) {
                    gsap.to(iconRef.current, {
                        rotation: 360,
                        duration: 8,
                        repeat: -1,
                        ease: "none",
                    });
                }

                // 4. Pulsing glow on the heading
                if (!reduced) {
                    gsap.to(".testimonial-glow", {
                        autoAlpha: 0.8,
                        scale: 1.02,
                        duration: 2,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                    });
                }

                // 5. Floating particles — transform-only for performance
                if (!reduced) {
                    gsap.utils.toArray<HTMLDivElement>(".test-particle").forEach((p) => {
                        gsap.to(p, {
                            y: gsap.utils.random(-40, 40),
                            x: gsap.utils.random(-30, 30),
                            autoAlpha: gsap.utils.random(0.1, 0.6),
                            duration: gsap.utils.random(3, 5),
                            repeat: -1,
                            yoyo: true,
                            ease: "sine.inOut",
                            delay: gsap.utils.random(0, 2),
                        });
                    });
                }

                // 6. Construction lines loading pulse
                if (!reduced) {
                    gsap.to(".construction-line", {
                        scaleX: 2,
                        autoAlpha: 1,
                        duration: 1.5,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                        stagger: 0.2
                    });
                }
            }
        );
    }, { scope: sectionRef });

    // Split text into characters for animation
    const renderChars = (text: string, prefix: string) =>
        text.split("").map((char, i) => (
            <span
                key={`${prefix}-${i}`}
                className="testimonial-char inline-block invisible will-change-transform"
                style={{ perspective: "600px" }}
            >
                {char === " " ? "\u00A0" : char}
            </span>
        ));

    return (
        <section
            id="testimonials"
            ref={sectionRef}
            className="relative py-32 md:py-32 bg-background text-foreground overflow-hidden border-t border-border select-none"
        >
            {/* ── Background Grid (subtle) ── */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

            {/* ── Floating particles ── */}
            {Array.from({ length: 15 }).map((_, i) => (
                <div
                    key={i}
                    className="test-particle absolute rounded-full bg-primary/30"
                    style={{
                        width: `${Math.random() * 5 + 2}px`,
                        height: `${Math.random() * 5 + 2}px`,
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        opacity: 0.1,
                    }}
                />
            ))}

            <div className="w-full max-w-7xl mx-auto px-4 md:px-20 relative z-10 flex flex-col items-center justify-center text-center">

                {/* Gear icon */}
                <div ref={iconRef} className="text-primary mb-8 invisible">
                    <Settings size={48} strokeWidth={1.5} />
                </div>

                {/* Section header */}
                <div className="mb-6">
                    <p className="text-xs md:text-sm font-bold tracking-[0.4em] uppercase text-muted-foreground mb-4">
                        What They Say
                    </p>
                    <h2 ref={headingRef} className="relative text-[10vw] md:text-[6vw] font-black leading-[0.9] tracking-tighter uppercase flex flex-wrap justify-center gap-x-4">
                        <span className="testimonial-glow absolute inset-0 text-primary/20 blur-2xl filter pointer-events-none">
                            CLIENT TESTIMONIALS
                        </span>
                        <span className="relative z-10 text-foreground">
                            {renderChars("CLIENT", "word1")}
                        </span>
                        <span className="relative z-10 text-primary">
                            {renderChars("TESTIMONIALS", "word2")}
                        </span>
                    </h2>
                </div>

                {/* Construction subtitle */}
                <div ref={subRef} className="mt-8 flex flex-col items-center gap-4 invisible max-w-2xl">
                    <div className="construction-line h-[1px] w-24 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-30 origin-center"></div>
                    <p className="text-base md:text-xl font-medium tracking-widest text-muted-foreground uppercase leading-relaxed">
                        Gathering praises
                        <span className="text-primary inline-flex ml-1">
                            <span className="animate-[load-dot_1.4s_infinite] opacity-0" style={{ animationDelay: '0s' }}>.</span>
                            <span className="animate-[load-dot_1.4s_infinite] opacity-0" style={{ animationDelay: '0.2s' }}>.</span>
                            <span className="animate-[load-dot_1.4s_infinite] opacity-0" style={{ animationDelay: '0.4s' }}>.</span>
                        </span>
                        <br />
                        <span className="text-sm md:text-base opacity-70 mt-2 block lowercase tracking-normal font-mono">
                            // section under active construction //
                        </span>
                    </p>
                    <div className="construction-line h-[1px] w-24 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-30 origin-center"></div>
                </div>

            </div>
        </section>
    );
};

export default Testimonials;
