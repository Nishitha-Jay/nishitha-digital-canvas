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
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    // Background Image Cinematic Reveal
    tl.fromTo('.hero-bg',
      { opacity: 0, scale: 1.1, filter: 'blur(20px)' },
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 2.5, ease: 'power3.out' }
    );

    // Animate the small top text
    tl.fromTo('.hero-top-text',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1 },
      '-=1.5' // Start overlapping with the background image reveal
    );

    // Stagger animate the first two words ("I", "Create,")
    tl.fromTo([wordRefs.current[0], wordRefs.current[1]],
      { y: '120%', opacity: 0, rotationX: -30 },
      { y: '0%', opacity: 1, rotationX: 0, duration: 1.5, stagger: 0.2, ease: 'expo.out' },
      '-=0.6'
    );

    // Animate "Therefore"
    tl.fromTo(wordRefs.current[2],
      { y: '120%', opacity: 0, rotationX: -30 },
      { y: '0%', opacity: 1, rotationX: 0, duration: 1.5, ease: 'expo.out' },
      '-=1.0'
    );

    // Stagger animate the last two words ("I", "Am...")
    tl.fromTo([wordRefs.current[3], wordRefs.current[4]],
      { y: '120%', opacity: 0, rotationX: -30 },
      { y: '0%', opacity: 1, rotationX: 0, duration: 1.5, stagger: 0.2, ease: 'expo.out', onComplete: () => setIsShineActive(true) },
      '-=1.0'
    );

    // Fade in the sub-headline
    tl.fromTo('.hero-sub',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        onStart: () => setStartDecrypt(true)
      },
      '-=0.6'
    );

    // Fade in the scroll indicator
    tl.fromTo('.hero-scroll',
      { opacity: 0 },
      { opacity: 1, duration: 1 },
      '-=0.5'
    );

    // Fade and scale in "Building Digital Experiences" on scroll
    const serenityWords = gsap.utils.toArray('.serenity-word') as HTMLElement[];
    gsap.fromTo(serenityWords,
      { opacity: 0, y: 50, scale: 0.9, filter: 'blur(10px)' },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.digital-serenity-wrap',
          start: 'top 90%',
          end: 'top 50%',
          scrub: 0.5,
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
            className="hero-bg w-full h-full object-cover object-[40%_center] md:object-center opacity-0 dark:mix-blend-screen"
          />
          {/* Subtle gradient overlay to ensure text readability - reduced in both modes for maximum image visibility */}
          <div className="absolute inset-0 bg-background/0 dark:bg-background/10 bg-gradient-to-t from-background/20 dark:from-background/60 via-transparent to-transparent dark:to-background/30"></div>
        </div>

        {/* Floating Content Layer */}
        <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
          {/* Top Small Text */}
          <div className="hero-top-text mb-8 text-xs md:text-sm font-bold tracking-[0.4em] uppercase text-foreground">
            NISHITHA JAY
          </div>

          {/* Massive Typography Statement with cascading ShinyText */}
          <h1 className="text-[14vw] md:text-[10vw] font-black leading-[0.85] tracking-tighter uppercase mb-6 flex flex-col items-center" style={{ perspective: '1000px' }}>
            <div className="flex justify-center flex-wrap gap-x-[3vw] gap-y-2">
              <div className="overflow-hidden py-1">
                <span ref={el => wordRefs.current[0] = el} className="inline-block" style={{ transformOrigin: 'bottom' }}>
                  <ShinyText text="I" disabled={!isShineActive} color="hsl(var(--muted-foreground))" delay={0} className="hero-text-outlined hover:text-foreground transition-colors duration-500 cursor-default" />
                </span>
              </div>
              <div className="overflow-hidden py-1">
                <span ref={el => wordRefs.current[1] = el} className="inline-block" style={{ transformOrigin: 'bottom' }}>
                  <ShinyText text="Create," disabled={!isShineActive} color="hsl(var(--muted-foreground))" delay={0.1} className="hero-text-outlined hover:text-foreground transition-colors duration-500 cursor-default" />
                </span>
              </div>
            </div>

            <div className="flex justify-center w-full py-2">
              <div className="overflow-hidden py-1">
                <span ref={el => wordRefs.current[2] = el} className="inline-block" style={{ transformOrigin: 'bottom' }}>
                  <ShinyText text="Therefore" disabled={!isShineActive} color="hsl(var(--primary))" delay={0.2} speed={4} className="cursor-default" />
                </span>
              </div>
            </div>

            <div className="flex justify-center flex-wrap gap-x-[3vw] gap-y-2">
              <div className="overflow-hidden py-1">
                <span ref={el => wordRefs.current[3] = el} className="inline-block" style={{ transformOrigin: 'bottom' }}>
                  <ShinyText text="I" disabled={!isShineActive} color="hsl(var(--muted-foreground))" delay={0.3} className="hero-text-outlined hover:text-muted-foreground transition-colors duration-500 cursor-default" />
                </span>
              </div>
              <div className="overflow-hidden py-1">
                <span ref={el => wordRefs.current[4] = el} className="inline-block" style={{ transformOrigin: 'bottom' }}>
                  <ShinyText text="Am..." disabled={!isShineActive} color="hsl(var(--muted-foreground))" delay={0.4} className="hero-text-outlined hover:text-muted-foreground transition-colors duration-500 cursor-default" />
                </span>
              </div>
            </div>
          </h1>

          {/* Sub-headline */}
          <p className="hero-sub mt-8 md:mt-12 text-base md:text-xl font-semibold tracking-widest max-w-xl uppercase">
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
              className="hero-scroll hover:text-white/80 dark:hover:text-primary transition-colors animate-bounce focus:outline-none flex flex-col items-center gap-2 text-sm font-bold tracking-widest text-white dark:text-muted-foreground"
            >
              <span>SCROLL</span>
              <ArrowDown size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Second Section for previous hero text */}
      <div id="hero-section-2" className="border-t border-border mt-auto digital-serenity-wrap">
        <DigitalSerenity>
          <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
            {/* Original Massive Typography Statement */}
            <h2 className="text-[12vw] md:text-[8vw] font-black leading-[0.85] tracking-tighter uppercase flex flex-col cursor-default">
              <span className="serenity-word text-muted-foreground block inline-block transition-all duration-500 hover:text-foreground text-3d [--3d-depth:hsl(var(--foreground))] hover:[--3d-depth:hsl(var(--primary))]">Building</span>
              <span className="serenity-word text-primary block inline-block transition-all duration-500 hover:scale-[1.02] text-3d [--3d-depth:hsl(var(--foreground))] hover:[--3d-depth:hsl(var(--muted-foreground))]">Digital</span>
              <span className="serenity-word text-foreground block inline-block transition-all duration-500 hover:text-muted-foreground text-3d [--3d-depth:hsl(var(--primary))] hover:[--3d-depth:hsl(var(--foreground))]">Experiences</span>
            </h2>
          </div>
        </DigitalSerenity>
      </div>
    </div>
  );
};

export default Hero;