import { ArrowDown } from 'lucide-react';
import DecryptedText from '@/components/ui/decrypted-text';
import SplitText from '@/components/ui/SplitText';
import ShinyText from '@/components/ui/ShinyText';
import DigitalSerenity from '@/components/ui/digital-serenity-animated-landing-page';
import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Hero = () => {
  const container = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [startDecrypt, setStartDecrypt] = useState(false);
  const [isShineActive, setIsShineActive] = useState(false);
  const [bgLoaded, setBgLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = '/images/hero-portrait.png';
    img.onload = () => setBgLoaded(true);
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    // Animate the small top text
    tl.fromTo('.hero-top-text',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, delay: 0.2 }
    );

    // Stagger animate the first two words ("I", "Create,")
    tl.fromTo([wordRefs.current[0], wordRefs.current[1]],
      { y: '120%', opacity: 0, rotationX: -30 },
      {
        y: '0%',
        opacity: 1,
        rotationX: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: 'expo.out'
      },
      '-=0.6'
    );

    // Stagger animate the last two words ("I", "Am...") delayed to wait for SplitText
    tl.fromTo([wordRefs.current[2], wordRefs.current[3]],
      { y: '120%', opacity: 0, rotationX: -30 },
      {
        y: '0%',
        opacity: 1,
        rotationX: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: 'expo.out',
        onComplete: () => setIsShineActive(true)
      },
      '+=0.8' // Wait 0.8s for the "Therefore" SplitText animation to finish its character stagger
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
        {/* Background Portrait Image */}
        <div
          className={`absolute inset-0 z-0 transition-all duration-[1.5s] ease-out ${
            bgLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-top md:bg-center"
            style={{
              backgroundImage: `url('/images/hero-portrait.png')`,
              backgroundPosition: 'center 20%',
            }}
          />
          {/* Gradient overlays to blend with text */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
          {/* Mobile: stronger overlay to keep text readable, crop focus on person */}
          <div className="absolute inset-0 md:hidden bg-background/30" />
        </div>
        <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center relative z-10">
          {/* Top Small Text */}
          <div className="hero-top-text mb-8 text-xs md:text-sm font-bold tracking-[0.4em] uppercase text-white">
            NISHITHA JAY
          </div>

          {/* New Massive Typography Statement */}
          <ShinyText
            disabled={!isShineActive}
            speed={3}
            shineColor="#ffffff"
            color="transparent"
            spread={120}
            className="w-full flex-col flex items-center"
          >
            <h1 className="text-[14vw] md:text-[10vw] font-black leading-[0.85] tracking-tighter uppercase mb-6 flex flex-col items-center" style={{ perspective: '1000px' }}>
              <div className="flex justify-center flex-wrap gap-x-[3vw] gap-y-2">
                <div className="overflow-hidden py-1"><span ref={el => wordRefs.current[0] = el} className="text-muted-foreground inline-block hover:text-foreground transition-colors duration-500 cursor-default" style={{ transformOrigin: 'bottom' }}>I</span></div>
                <div className="overflow-hidden py-1"><span ref={el => wordRefs.current[1] = el} className="text-muted-foreground inline-block hover:text-foreground transition-colors duration-500 cursor-default" style={{ transformOrigin: 'bottom' }}>Create,</span></div>
              </div>
              <div className="flex justify-center w-full py-2">
                <SplitText
                  text="Therefore"
                  className="text-primary cursor-default"
                  tag="span"
                  delay={80}
                  animationDelay={1.5}
                  duration={1.25}
                  ease="power4.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 120, rotationX: -30 }}
                  to={{ opacity: 1, y: 0, rotationX: 0 }}
                  threshold={0.1}
                  rootMargin="-100px"
                  textAlign="center"
                />
              </div>
              <div className="flex justify-center flex-wrap gap-x-[3vw] gap-y-2">
                <div className="overflow-hidden py-1"><span ref={el => wordRefs.current[2] = el} className="text-foreground inline-block hover:text-muted-foreground transition-colors duration-500 cursor-default" style={{ transformOrigin: 'bottom' }}>I</span></div>
                <div className="overflow-hidden py-1"><span ref={el => wordRefs.current[3] = el} className="text-foreground inline-block hover:text-muted-foreground transition-colors duration-500 cursor-default" style={{ transformOrigin: 'bottom' }}>Am...</span></div>
              </div>
            </h1>
          </ShinyText>

          {/* Sub-headline */}
          <p className="hero-sub mt-8 md:mt-12 text-base md:text-xl font-semibold tracking-widest max-w-xl text-muted-foreground uppercase">
            <DecryptedText
              text="CONTEMPORARY DESIGN ┃ TECHNOLOGIST ┃AMBCS(UK)"
              animateOn="custom"
              customTrigger={startDecrypt}
              speed={20}
              maxIterations={10}
              sequential={true}
              revealDirection="start"
              className="text-foreground"
              encryptedClassName="text-foreground/30"
            />
          </p>

          {/* Scroll Indicator */}
          <div className="mt-4 md:mt-24 mb-2 md:mb-12 w-full flex justify-center flex-grow items-end">
            <button
              onClick={scrollToNextSection}
              className="hero-scroll hover:text-primary transition-colors animate-bounce focus:outline-none flex flex-col items-center gap-2 text-sm font-bold tracking-widest text-muted-foreground"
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