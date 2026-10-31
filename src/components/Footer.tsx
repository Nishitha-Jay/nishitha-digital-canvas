import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, useGSAP);

interface SocialLinkProps {
    label: string;
    funnyLabel: string;
    href: string;
    isGlobalPressed: boolean;
}

const SocialLink = ({ label, funnyLabel, href, isGlobalPressed }: SocialLinkProps) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`shutter-vertical-open group flex items-start gap-2 w-fit text-[6vw] md:text-[3.2vw] lg:text-[2.5vw] font-black tracking-tighter leading-[1.15] text-foreground/70 transition-colors duration-500 cursor-pointer py-1 -mx-2 px-2 ${isGlobalPressed ? 'shutter-active !text-background' : 'hover:text-background'}`}
    >
        <span className={`relative z-[1] text-primary/60 text-[0.5em] mt-[0.3em] transition-colors duration-500 ${isGlobalPressed ? '!text-background' : 'group-hover:text-background'}`}>
            ↗
        </span>
        {/* Grid stacks both labels in the same cell — element sizes to the wider one */}
        <span className="relative z-[1] inline-grid">
            <span className={`col-start-1 row-start-1 transition-opacity duration-500 ${isGlobalPressed ? '!opacity-0' : 'group-hover:opacity-0'}`}>
                {label}
            </span>
            <span className={`col-start-1 row-start-1 transition-opacity duration-500 whitespace-nowrap ${isGlobalPressed ? '!opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                {funnyLabel}
            </span>
        </span>
    </a>
);

const SignatureReveal = () => {
    const pathRef = useRef<SVGPathElement>(null);
    const containerRef = useRef<HTMLSpanElement>(null);

    // Generate a tight sequence of bezier curves that dense-scribble from left to right.
    // Pixel coordinates for a 150x48 viewBox:
    let scribblePath = "M -10 24 ";
    for (let i = 0; i <= 16; i++) {
        const x = i * 10;
        scribblePath += `C ${x} -10, ${x + 5} -10, ${x + 5} 24 `;
        scribblePath += `C ${x + 5} 58, ${x + 10} 58, ${x + 10} 24 `;
    }

    useGSAP(() => {
        if (!pathRef.current) return;

        // DrawSVGPlugin: start hidden, reveal stroke on scroll
        gsap.set(pathRef.current, { drawSVG: "0%" });

        gsap.to(pathRef.current, {
            drawSVG: "100%",
            duration: 2.5,
            ease: "power2.inOut",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 95%",
                toggleActions: "play none none reverse",
            }
        });
    }, { scope: containerRef });

    return (
        <span ref={containerRef} className="relative inline-block h-8 md:h-12 w-[120px] md:w-[150px]">
            <svg viewBox="0 0 150 48" className="w-full h-full pointer-events-none dark:invert opacity-90 select-none block">
                <defs>
                    <mask id="sig-mask">
                        <path
                            ref={pathRef}
                            d={scribblePath}
                            fill="none"
                            stroke="white"
                            strokeWidth="25"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </mask>
                </defs>
                <image
                    href="/signature.png"
                    width="150"
                    height="48"
                    preserveAspectRatio="xMidYMid meet"
                    mask="url(#sig-mask)"
                />
            </svg>
        </span>
    );
};

const Footer = () => {
    const footerRef = useRef<HTMLElement>(null);

    // ── Interaction States ──
    const [isSpacePressed, setIsSpacePressed] = useState(false);
    const [isPointerDown, setIsPointerDown] = useState(false);
    const isGlobalPressed = isSpacePressed || isPointerDown;

    // Spacebar tracking
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.code === 'Space' && !e.repeat) setIsSpacePressed(true);
        };
        const handleKeyUp = (e: KeyboardEvent) => {
            if (e.code === 'Space') setIsSpacePressed(false);
        };
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, []);

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add(
            {
                full: "(prefers-reduced-motion: no-preference)",
                reduced: "(prefers-reduced-motion: reduce)",
            },
            (context) => {
                const { reduced } = context.conditions!;

                // Footer reveals — ScrollTrigger.batch() for satisfying stagger
                gsap.set('.footer-reveal', { autoAlpha: 0, yPercent: 20 });

                ScrollTrigger.batch('.footer-reveal', {
                    onEnter: (elements) => {
                        gsap.to(elements, {
                            autoAlpha: 1,
                            yPercent: 0,
                            stagger: 0.08,
                            duration: reduced ? 0 : 0.8,
                            ease: "back.out(1.7)",
                            overwrite: true,
                        });
                    },
                    onLeaveBack: (elements) => {
                        gsap.to(elements, {
                            autoAlpha: 0,
                            yPercent: 20,
                            duration: reduced ? 0 : 0.4,
                            overwrite: true,
                        });
                    },
                    start: "top 85%",
                });

                // Mobile Press Button Visibility
                ScrollTrigger.create({
                    trigger: footerRef.current,
                    start: "top 70%",
                    end: "bottom bottom",
                    onEnter: () => gsap.to("#footer-mobile-press", { autoAlpha: 1, duration: 0.3 }),
                    onLeave: () => gsap.to("#footer-mobile-press", { autoAlpha: 0, duration: 0.3 }),
                    onEnterBack: () => gsap.to("#footer-mobile-press", { autoAlpha: 1, duration: 0.3 }),
                    onLeaveBack: () => gsap.to("#footer-mobile-press", { autoAlpha: 0, duration: 0.3 }),
                });
            }
        );
    }, { scope: footerRef });

    return (
        <footer
            ref={footerRef}
            className="relative bg-background border-t border-border px-4 md:px-16 lg:px-20 pt-16 md:pt-24 pb-8 select-none"
            onPointerDown={() => setIsPointerDown(true)}
            onPointerUp={() => setIsPointerDown(false)}
            onPointerLeave={() => setIsPointerDown(false)}
            onPointerCancel={() => setIsPointerDown(false)}
        >
            {/* Mobile Press & Hold Indicator */}
            <div id="footer-mobile-press" className="touch-device-only fixed bottom-8 left-1/2 -translate-x-1/2 z-50 md:hidden invisible">
                <div className={`
                    press-indicator rounded-full border border-primary/30 bg-background/80 backdrop-blur-md
                    px-6 py-3 flex items-center gap-3 transition-colors duration-300
                    ${isPointerDown ? 'bg-primary/20 border-primary/60' : ''}
                `}>
                    <div className="relative w-4 h-4 rounded-full border border-primary/50 flex items-center justify-center">
                        <div className={`w-2 h-2 rounded-full bg-primary transition-transform duration-300 ${isPointerDown ? 'scale-150' : 'animate-pulse'}`} />
                        <div className={`absolute inset-0 rounded-full border-t border-primary origin-center transition-transform duration-1000 ${isPointerDown ? 'rotate-180 opacity-100' : 'rotate-0 opacity-0'}`} />
                    </div>
                    <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                        {isPointerDown ? 'Revealing...' : 'Press & Hold'}
                    </span>
                </div>
            </div>
            {/* CONNECT kicker label */}
            <div className="footer-reveal mb-10 md:mb-14 text-xs md:text-sm font-bold tracking-[0.4em] uppercase text-muted-foreground invisible">
                C O N N E C T
            </div>

            {/* Main grid: 2 link columns + contact info */}
            <div className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between">
                {/* Column 1 */}
                <div className="flex flex-col gap-2 footer-reveal invisible">
                    <SocialLink label="WhatsApp" funnyLabel="Ping me 💬" href="https://wa.me/" isGlobalPressed={isGlobalPressed} />
                    <SocialLink label="Github" funnyLabel="Steal my code 👨‍💻" href="https://github.com" isGlobalPressed={isGlobalPressed} />
                    <SocialLink label="Linkedin" funnyLabel="Serious me 🤵" href="https://linkedin.com" isGlobalPressed={isGlobalPressed} />
                </div>

                {/* Column 2 */}
                <div className="flex flex-col gap-2 footer-reveal invisible">
                    <SocialLink label="Instagram" funnyLabel="Not tiktok" href="https://instagram.com" isGlobalPressed={isGlobalPressed} />
                    <SocialLink label="Facebook" funnyLabel="Probably sharing memes 👴" href="https://facebook.com" isGlobalPressed={isGlobalPressed} />
                    <SocialLink label="Telegram" funnyLabel="Secret me 🕵️" href="https://t.me/" isGlobalPressed={isGlobalPressed} />
                </div>

                {/* Contact Info */}
                <div className="flex flex-col gap-8 footer-reveal invisible md:text-right md:items-end">
                    <div>
                        <p className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-foreground mb-1">
                            Email
                        </p>
                        <a
                            href="mailto:hello@nishitha.dev"
                            className={`shutter-vertical-open group inline-block w-fit text-sm md:text-base text-muted-foreground transition-colors duration-500 py-1 px-2 -mx-2 ${isGlobalPressed ? 'shutter-active !text-background' : 'hover:text-background'}`}
                        >
                            <span className="relative z-[1] inline-grid">
                                <span className={`col-start-1 row-start-1 transition-opacity duration-500 ${isGlobalPressed ? '!opacity-0' : 'group-hover:opacity-0'}`}>
                                    hello@nishitha.dev
                                </span>
                                <span className={`col-start-1 row-start-1 transition-opacity duration-500 whitespace-nowrap ${isGlobalPressed ? '!opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                                    100% You'll Get a Response 📩
                                </span>
                            </span>
                        </a>
                    </div>
                    <div>
                        <p className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-foreground mb-1">
                            Phone
                        </p>
                        <a
                            href="tel:+94000000000"
                            className={`shutter-vertical-open group inline-block w-fit text-sm md:text-base text-muted-foreground transition-colors duration-500 py-1 px-2 -mx-2 ${isGlobalPressed ? 'shutter-active !text-background' : 'hover:text-background'}`}
                        >
                            <span className="relative z-[1] inline-grid">
                                <span className={`col-start-1 row-start-1 transition-opacity duration-500 ${isGlobalPressed ? '!opacity-0' : 'group-hover:opacity-0'}`}>
                                    +94 000 000 000
                                </span>
                                <span className={`col-start-1 row-start-1 transition-opacity duration-500 whitespace-nowrap ${isGlobalPressed ? '!opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                                    Ring ring...probably won't pickup 📞
                                </span>
                            </span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="footer-reveal invisible mt-16 md:mt-24 pt-6 border-t border-border flex flex-col gap-8 md:gap-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground/60 tracking-widest uppercase pointer-events-none">
                    <p>© {new Date().getFullYear()} Nishitha Jayawardana</p>
                    <div className="flex items-center gap-3">
                        <p>Crafted by yours truly,</p>
                        <SignatureReveal />
                    </div>
                </div>

                <div className="footer-credits text-[10px] md:text-xs text-muted-foreground/30 tracking-widest uppercase leading-loose md:leading-relaxed text-center md:text-left max-w-5xl mx-auto pb-4">
                    <span className="pointer-events-none">
                        Inspired by{' '}
                    </span>
                    <a href="https://www.google.com/search?q=Ren%C3%A9+Descartes" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors underline decoration-border underline-offset-4 pointer-events-auto">
                        René Descartes
                    </a>,{' '}
                    <a href="https://charitha-attalage.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors underline decoration-border underline-offset-4 pointer-events-auto">
                        charitha-attalage
                    </a>,{' '}
                    <a href="https://gappiya.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors underline decoration-border underline-offset-4 pointer-events-auto">
                        Gappiya
                    </a>,{' '}
                    <span className="pointer-events-none">
                        minh pham,{' '}
                    </span>
                    <a href="https://dennissnellenberg.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors underline decoration-border underline-offset-4 pointer-events-auto">
                        dennis snellenberg
                    </a>{' '}
                    <span className="pointer-events-none">
                        and many other Legends. Background Music by{' '}
                    </span>
                    <a href="https://charitha-attalage.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors underline decoration-border underline-offset-4 pointer-events-auto">
                        Charitha-attalage
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
