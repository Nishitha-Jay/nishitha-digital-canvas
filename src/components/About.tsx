import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const About = () => {
    const containerRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const imageContainerRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const [isGlobalPressed, setIsGlobalPressed] = useState(false);

    useGSAP(() => {
        const mm = gsap.matchMedia();
        const words = gsap.utils.toArray('.about-word') as HTMLElement[];

        // Text opacity scrub (All Devices) — smoother ease
        gsap.fromTo(
            words,
            { autoAlpha: 0.1 },
            {
                autoAlpha: 1,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                    end: 'bottom 80%',
                    scrub: 1,
                }
            }
        );

        // Landscape/Desktop: parallax + slide-in reveal with overshoot
        mm.add("(orientation: landscape) and (min-width: 768px)", () => {
            if (imageRef.current) {
                gsap.fromTo(imageRef.current,
                    { yPercent: -15 },
                    {
                        yPercent: 15,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true,
                        }
                    }
                );
            }
            if (imageContainerRef.current) {
                gsap.fromTo(imageContainerRef.current,
                    { autoAlpha: 0, xPercent: 8, scale: 0.95 },
                    {
                        autoAlpha: 1,
                        xPercent: 0,
                        scale: 1,
                        duration: 1.5,
                        ease: "back.out(1.4)",
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: "top 60%",
                            end: "top 20%",
                        }
                    }
                );
            }
        });

        // Portrait/Mobile/Tablet: image overlaid behind text, reveals as user scrolls past
        mm.add("(orientation: portrait), (max-width: 767px)", () => {
            if (imageContainerRef.current) {
                gsap.set(imageContainerRef.current, { autoAlpha: 0.3, scale: 0.95 });
                gsap.to(imageContainerRef.current, {
                    autoAlpha: 1,
                    scale: 1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "bottom 85%",
                        end: "bottom 35%",
                        scrub: 1,
                    }
                });
            }
        });

        // Reduced motion: skip parallax, just snap to final state
        mm.add("(prefers-reduced-motion: reduce)", () => {
            if (imageContainerRef.current) {
                gsap.set(imageContainerRef.current, { autoAlpha: 1, scale: 1, xPercent: 0 });
            }
            words.forEach(w => gsap.set(w, { autoAlpha: 1 }));
        });

        // Mobile Button Visibility on Scroll
        ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top 60%",
            end: "bottom 30%",
            onEnter: () => gsap.to("#about-mobile-press-wrapper", { autoAlpha: 1, duration: 0.3 }),
            onLeave: () => gsap.to("#about-mobile-press-wrapper", { autoAlpha: 0, duration: 0.3 }),
            onEnterBack: () => gsap.to("#about-mobile-press-wrapper", { autoAlpha: 1, duration: 0.3 }),
            onLeaveBack: () => gsap.to("#about-mobile-press-wrapper", { autoAlpha: 0, duration: 0.3 }),
        });

    }, { scope: containerRef });

    const rawText = "I'm a selectively skilled contemporary designer with business+Tech background focused on producing high quality & visually captivating experiences.";

    const renderWords = () => {
        return rawText.split(' ').map((word, index) => {
            let isHighlight = false;
            if (word === 'selectively' || word === 'skilled') {
                isHighlight = true;
            }
            return (
                <span
                    key={index}
                    className={`about-word inline-block mr-[2vw] mb-2 md:mb-4 ${isHighlight ? 'text-primary' : 'text-foreground'
                        }`}
                    style={{ visibility: 'hidden' }}
                >
                    {word}
                </span>
            );
        });
    };

    return (
        <section ref={containerRef} className="relative min-h-[50vh] landscape:md:min-h-[100vh] flex items-start bg-background px-4 landscape:md:px-20 py-16 landscape:md:py-32 select-none border-t border-border overflow-hidden">
            <div className="w-full mx-auto flex flex-col landscape:lg:flex-row items-start justify-between landscape:lg:gap-8 relative">
                {/* Left Side: Text Content */}
                <div className="flex-1 w-full relative z-10">
                    {/* Kicker */}
                    <div className="mb-4 md:mb-16 text-xs md:text-sm font-bold tracking-[0.4em] uppercase text-muted-foreground">
                        A B O U T &nbsp;&nbsp; M E
                    </div>

                    {/* Scrubbing Text Container */}
                    <div
                        ref={textRef}
                        className={`text-[12vw] md:text-[6.5vw] lg:text-[5vw] leading-[0.85] font-black tracking-tighter w-full transition-all duration-500 will-change-[filter,opacity] ${isGlobalPressed ? 'blur-[8px] opacity-20' : 'blur-0 opacity-100'}`}
                    >
                        {renderWords()}
                        <div className="h-[10vh] landscape:md:h-[15vh]"></div>
                    </div>
                </div>

                {/* Image: On mobile/tablet sits absolute behind text, reveals on scroll past text or press */}
                {/* On desktop: relative sticky side column */}
                <div className={`absolute inset-0 z-0 landscape:lg:relative landscape:lg:z-auto landscape:lg:w-[450px] landscape:xl:w-[550px] shrink-0 landscape:lg:ml-auto transition-opacity duration-500 ${isGlobalPressed ? 'opacity-100 !z-20' : ''}`}>
                    <div
                        ref={imageContainerRef}
                        className={`w-full h-full landscape:lg:aspect-[3/4] landscape:lg:h-auto overflow-hidden rounded-sm landscape:md:sticky landscape:md:top-24 landscape:md:opacity-80 landscape:md:hover:opacity-100 landscape:md:grayscale landscape:md:hover:grayscale-0 transition-all duration-700 invisible landscape:lg:opacity-80 ${isGlobalPressed ? '!opacity-100 !scale-100 !grayscale-0' : ''}`}
                    >
                        <img
                            ref={imageRef}
                            src="/profile.jpg"
                            alt="Nishitha Jayawardana"
                            className="absolute inset-0 w-full h-full object-cover object-center"
                        />
                    </div>
                </div>
            </div>

            {/* ── Mobile/Tablet "Press & Hold" Button ── */}
            <div
                id="about-mobile-press-wrapper"
                className="touch-device-only lg:hidden invisible fixed bottom-[5vh] left-1/2 -translate-x-1/2 z-50 transition-transform active:scale-95 duration-500"
            >
                <div
                    className={`
                        press-indicator rounded-full border border-primary/30 bg-background/80 backdrop-blur-md
                        px-6 py-3 flex items-center gap-3 transition-colors duration-300 select-none cursor-pointer
                        ${isGlobalPressed ? 'bg-primary/20 border-primary/60' : ''}
                    `}
                    onTouchStart={() => setIsGlobalPressed(true)}
                    onTouchEnd={() => setIsGlobalPressed(false)}
                    onMouseDown={() => setIsGlobalPressed(true)}
                    onMouseUp={() => setIsGlobalPressed(false)}
                    onMouseLeave={() => setIsGlobalPressed(false)}
                    onContextMenu={(e) => e.preventDefault()}
                >
                    <div className="relative w-4 h-4 rounded-full border border-primary/50 flex items-center justify-center">
                        <div className={`w-2 h-2 rounded-full bg-primary transition-transform duration-300 ${isGlobalPressed ? 'scale-150' : 'animate-pulse'}`} />
                        <div className={`absolute inset-0 rounded-full border-t border-primary origin-center transition-transform duration-1000 ${isGlobalPressed ? 'rotate-180 opacity-100' : 'rotate-0 opacity-0'}`} />
                    </div>
                    <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase whitespace-nowrap">
                        {isGlobalPressed ? 'Revealing...' : 'Press & Hold'}
                    </span>
                </div>
            </div>
        </section>
    );
};

export default About;
