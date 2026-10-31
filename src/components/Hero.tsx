import { ArrowDown } from 'lucide-react';
import DecryptedText from '@/components/ui/decrypted-text';
import ShinyText from '@/components/ui/ShinyText';
import DigitalSerenity from '@/components/ui/digital-serenity-animated-landing-page';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Hero = () => {
  const container = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [startDecrypt, setStartDecrypt] = useState(false);
  const [isShineActive, setIsShineActive] = useState(false);

  useGSAP(() => {
    // ── Respect reduced-motion preference ──
    const mm = gsap.matchMedia();

    mm.add(
      {
        full: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduced } = context.conditions!;

        const tl = gsap.timeline({
          defaults: {
            ease: 'power4.out',
            duration: reduced ? 0 : undefined,
          },
        });

        // ── Background Image Cinematic Reveal ──
        tl.fromTo('.hero-bg',
          { autoAlpha: 0, scale: 1.15 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: reduced ? 0 : 2.8,
            ease: 'expo.out',
          }
        );

        // ── Top kicker text ──
        tl.fromTo('.hero-top-text',
          { autoAlpha: 0, yPercent: 30 },
          { autoAlpha: 1, yPercent: 0, duration: reduced ? 0 : 1 },
          '<1.0' // start 1s after bg begins
        );

        // ── Word cascade: "I Create," — elastic spring arrival ──
        tl.fromTo([wordRefs.current[0], wordRefs.current[1]],
          { yPercent: 120, autoAlpha: 0, rotationX: -40 },
          {
            yPercent: 0,
            autoAlpha: 1,
            rotationX: 0,
            duration: reduced ? 0 : 1.6,
            stagger: 0.15,
            ease: 'elastic.out(1, 0.5)',
          },
          '<0.3'
        );

        // ── "Therefore" — snappy entrance ──
        tl.fromTo(wordRefs.current[2],
          { yPercent: 120, autoAlpha: 0, rotationX: -40 },
          {
            yPercent: 0,
            autoAlpha: 1,
            rotationX: 0,
            duration: reduced ? 0 : 1.6,
            ease: 'elastic.out(1, 0.5)',
          },
          '<0.2'
        );

        // ── "I Am..." — final word cascade ──
        tl.fromTo([wordRefs.current[3], wordRefs.current[4]],
          { yPercent: 120, autoAlpha: 0, rotationX: -40 },
          {
            yPercent: 0,
            autoAlpha: 1,
            rotationX: 0,
            duration: reduced ? 0 : 1.6,
            stagger: 0.15,
            ease: 'elastic.out(1, 0.5)',
            onComplete: () => setIsShineActive(true),
          },
          '<0.2'
        );

        // ── Sub-headline decrypt trigger ──
        tl.fromTo('.hero-sub',
          { autoAlpha: 0, yPercent: 20 },
          {
            autoAlpha: 1,
            yPercent: 0,
            duration: reduced ? 0 : 1,
            ease: 'back.out(1.4)',
            onStart: () => setStartDecrypt(true),
          },
          '<0.4'
        );

        // ── Scroll indicator with a subtle bounce ──
        tl.fromTo('.hero-scroll',
          { autoAlpha: 0, yPercent: 20 },
          {
            autoAlpha: 1,
            yPercent: 0,
            duration: reduced ? 0 : 0.8,
            ease: 'back.out(2)',
          },
          '<0.3'
        );

        // ── "Building Digital Experiences" scroll reveal ──
        if (!reduced) {
          const serenityWords = gsap.utils.toArray('.serenity-word') as HTMLElement[];
          gsap.fromTo(serenityWords,
            { autoAlpha: 0, yPercent: 30, scale: 0.92 },
            {
              autoAlpha: 1,
              yPercent: 0,
              scale: 1,
              stagger: 0.08,
              scrollTrigger: {
                trigger: '.digital-serenity-wrap',
                start: 'top 90%',
                end: 'top 50%',
                scrub: 0.5,
              }
            }
          );
        }
      }
    );
  }, { scope: container });

  const scrollToNextSection = () => {
    document.getElementById('hero-section-2')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={container}>
      {/* First Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 md:px-20 pt-20 bg-background text-foreground overflow-hidden">

        {/* Cinematic Background Image Layer */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/hero-bg.jpg"
            alt="Hero Background"
            className="hero-bg w-full h-full object-cover object-[40%_center] md:object-center invisible dark:mix-blend-screen"
          />
          {/* Subtle gradient overlay to ensure text readability - reduced in both modes for maximum image visibility */}
          <div className="absolute inset-0 bg-background/0 dark:bg-background/10 bg-gradient-to-t from-background/20 dark:from-background/60 via-transparent to-transparent dark:to-background/30"></div>
        </div>

        {/* Floating Content Layer */}
        <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
          {/* Top Small Text */}
          <div className="hero-top-text invisible mb-8 text-xs md:text-sm font-bold tracking-[0.4em] uppercase text-foreground">
            NISHITHA JAY
          </div>

          {/* Massive Typography Statement with cascading ShinyText */}
          <h1 className="text-[14vw] md:text-[10vw] font-black leading-[0.85] tracking-tighter uppercase mb-6 flex flex-col items-center" style={{ perspective: '1000px' }}>
            <div className="flex justify-center flex-wrap gap-x-[3vw] gap-y-2">
              <div className="overflow-hidden py-1">
                <span ref={el => wordRefs.current[0] = el} className="inline-block invisible" style={{ transformOrigin: 'bottom' }}>
                  <ShinyText text="I" disabled={!isShineActive} color="hsl(var(--muted-foreground))" delay={0} className="hero-text-outlined hover:text-foreground transition-colors duration-500 cursor-default" />
                </span>
              </div>
              <div className="overflow-hidden py-1">
                <span ref={el => wordRefs.current[1] = el} className="inline-block invisible" style={{ transformOrigin: 'bottom' }}>
                  <ShinyText text="Create," disabled={!isShineActive} color="hsl(var(--muted-foreground))" delay={0.1} className="hero-text-outlined hover:text-foreground transition-colors duration-500 cursor-default" />
                </span>
              </div>
            </div>

            <div className="flex justify-center w-full py-2">
              <div className="overflow-hidden py-1">
                <span ref={el => wordRefs.current[2] = el} data-coral="true" className="inline-block invisible text-primary" style={{ transformOrigin: 'bottom' }}>
                  <ShinyText text="Therefore" disabled={!isShineActive} color="hsl(var(--primary))" delay={0.2} speed={4} className="cursor-default" />
                </span>
              </div>
            </div>

            <div className="flex justify-center flex-wrap gap-x-[3vw] gap-y-2">
              <div className="overflow-hidden py-1">
                <span ref={el => wordRefs.current[3] = el} className="inline-block invisible" style={{ transformOrigin: 'bottom' }}>
                  <ShinyText text="I" disabled={!isShineActive} color="hsl(var(--muted-foreground))" delay={0.3} className="hero-text-outlined hover:text-muted-foreground transition-colors duration-500 cursor-default" />
                </span>
              </div>
              <div className="overflow-hidden py-1">
                <span ref={el => wordRefs.current[4] = el} className="inline-block invisible" style={{ transformOrigin: 'bottom' }}>
                  <ShinyText text="Am..." disabled={!isShineActive} color="hsl(var(--muted-foreground))" delay={0.4} className="hero-text-outlined hover:text-muted-foreground transition-colors duration-500 cursor-default" />
                </span>
              </div>
            </div>
          </h1>

          {/* Sub-headline */}
          <p className="hero-sub invisible mt-8 md:mt-12 text-base md:text-xl font-semibold tracking-widest max-w-xl uppercase">
            <DecryptedText
              text="CONTEMPORARY DESIGN ┃ TECHNOLOGIST ┃AMBCS(UK)"
              animateOn="custom"
              customTrigger={startDecrypt}
              speed={20}
              maxIterations={10}
              sequential={true}
              revealDirection="start"
              className="text-white dark:text-foreground"
              encryptedClassName="text-white/30 dark:text-foreground/30"
            />
          </p>

          {/* Scroll Indicator */}
          <div className="mt-4 md:mt-24 mb-2 md:mb-12 w-full flex justify-center flex-grow items-end">
            <button
              onClick={scrollToNextSection}
              className="hero-scroll invisible hover:text-white/80 dark:hover:text-primary transition-colors animate-bounce focus:outline-none flex flex-col items-center gap-2 text-sm font-bold tracking-widest text-white dark:text-muted-foreground"
            >
              <span>SCROLL</span>
              <ArrowDown size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Second Section for previous hero text */}
      <div id="hero-section-2" className="border-t border-border dark:border-zinc-900 mt-auto digital-serenity-wrap bg-white dark:bg-black transition-colors duration-300">
        <DigitalSerenity>
          <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
            {/* Original Massive Typography Statement */}
            <h2 className="text-[12vw] md:text-[8vw] font-black leading-[0.85] tracking-tighter uppercase flex flex-col cursor-default">
              <span className="serenity-word invisible text-zinc-500 dark:text-zinc-400 block inline-block transition-all duration-500 hover:text-zinc-900 dark:hover:text-white text-3d [--3d-depth:#d4d4d8] dark:[--3d-depth:#18181b] hover:[--3d-depth:#ff5a36]">Building</span>
              <span className="serenity-word invisible text-[#ff5a36] block inline-block transition-all duration-500 hover:scale-[1.02] text-3d [--3d-depth:#fed7aa] dark:[--3d-depth:#18181b] hover:[--3d-depth:#a1a1aa]">Digital</span>
              <span className="serenity-word invisible text-zinc-900 dark:text-white block inline-block transition-all duration-500 hover:text-zinc-500 dark:hover:text-zinc-400 text-3d [--3d-depth:#ff5a36] hover:[--3d-depth:#18181b] dark:hover:[--3d-depth:#ffffff]">Experiences</span>
            </h2>
          </div>
        </DigitalSerenity>
      </div>
    </div>
  );
};

export default Hero;