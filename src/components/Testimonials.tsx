import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Settings } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Testimonials = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const subRef = useRef<HTMLParagraphElement>(null);
    const iconRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 75%",
                toggleActions: "play none none reverse",
            }
        });

        // 1. Animate the heading letters
        tl.fromTo(
            ".testimonial-char",
            { opacity: 0, y: 50, rotateX: -90, scale: 0.8, filter: "blur(10px)" },
            {
                opacity: 1,
                y: 0,
                rotateX: 0,
                scale: 1,
                filter: "blur(0px)",
                stagger: 0.03,
                duration: 0.8,
                ease: "back.out(1.7)"
            }
        );

        // 2. Subtitle fade and slide up
        tl.fromTo(
            subRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
            "-=0.4"
        );

        // 3. Gear icon pop in and continuous spin
        tl.fromTo(iconRef.current,
            { scale: 0, opacity: 0, rotation: -180 },
            { scale: 1, opacity: 1, rotation: 0, duration: 1, ease: "elastic.out(1, 0.5)" },
            "-=0.8"
        );

        gsap.to(iconRef.current, {
            rotation: 360,
            duration: 8,
            repeat: -1,
            ease: "none",
        });

        // 4. Pulsing glow on the heading
        gsap.to(".testimonial-glow", {
            opacity: 0.8,
            scale: 1.02,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        // 5. Floating particles inside the section
        gsap.utils.toArray<HTMLDivElement>(".test-particle").forEach((p) => {
            gsap.to(p, {
                y: `random(-40, 40)`,
                x: `random(-30, 30)`,
                opacity: `random(0.1, 0.6)`,
                duration: `random(3, 5)`,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: `random(0, 2)`,
            });
        });

        // 6. Construction lines loading pulse
        gsap.to(".construction-line", {
            scaleX: 2,
            opacity: 1,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: 0.2
        });
    }, { scope: sectionRef });

    // Split text into characters for animation
    const renderChars = (text: string, prefix: string) =>
        text.split("").map((char, i) => (
            <span
                key={`${prefix}-${i}`}
                className="testimonial-char inline-block will-change-[opacity,transform,filter]"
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
                <div ref={iconRef} className="text-primary mb-8 opacity-0">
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
                <div ref={subRef} className="mt-8 flex flex-col items-center gap-4 opacity-0 max-w-2xl">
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
