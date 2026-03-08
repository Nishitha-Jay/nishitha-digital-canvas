import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const leftImageRef = useRef<HTMLImageElement>(null);
  const rightImageRef = useRef<HTMLImageElement>(null);

  // Global hold state for mobile
  const [isGlobalPressed, setIsGlobalPressed] = useState(false);

  const primarySkills = [
    {
      name: 'FRONTEND DEVELOPMENT',
      percent: '95',
      index: '01',
      desc: 'Crafting pixel-perfect, responsive, and accessible user interfaces.'
    },
    {
      name: 'SYSTEM ARCHITECTURE',
      percent: '85',
      index: '02',
      desc: 'Designing scalable and robust technical foundations.'
    },
    {
      name: 'UI/UX DESIGN',
      percent: '90',
      index: '03',
      desc: 'Creating intuitive and engaging digital user journeys.'
    },
    {
      name: 'PROJECT MANAGEMENT',
      percent: '80',
      index: '04',
      desc: 'Leading cross-functional teams to deliver projects on time and budget.'
    },
    {
      name: 'LEAD GEN/ GROWTH MARKETING & SEO',
      percent: '85',
      index: '05',
      desc: 'Performance Marketing with SEO specialisation to drive measurable growth.'
    },
  ];

  useGSAP(() => {
    // === 1. Header letter-by-letter scroll reveal ===
    const skillChars = gsap.utils.toArray<HTMLSpanElement>('.skill-char');
    gsap.fromTo(skillChars,
      { opacity: 0, y: 50, scale: 0.9, filter: 'blur(10px)' },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        stagger: 0.03,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1,
        }
      }
    );

    // === 2. Subtitle blur & fade on scroll ===
    if (subtitleRef.current) {
      gsap.to(subtitleRef.current, {
        opacity: 0,
        filter: "blur(15px)",
        y: -30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=400",
          scrub: true,
        }
      });
    }

    // === 2. Scroll Highlight Logic ===
    const items = gsap.utils.toArray<HTMLDivElement>('.skill-item');
    items.forEach((item) => {
      // The scroll-based baseline opacity is modified by GSAP.
      // We handle CSS hover overrides using Tailwind classes in the JSX to complement this.
      gsap.fromTo(item,
        { opacity: 0.15 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: item,
            start: "top center",
            end: "bottom center",
            toggleActions: "play reverse play reverse",
          }
        }
      );
    });

    // === 2.5 Text word-by-word opacity scrub ===
    const titleWords = gsap.utils.toArray<HTMLSpanElement>('.skill-word');
    gsap.fromTo(titleWords,
      { opacity: 0.2 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "+=600",
          scrub: true,
        }
      }
    );

    // === 3. Floating 3D Elements Parallax ===
    if (leftImageRef.current && rightImageRef.current) {
      // Mouse element (Bottom Left): Heavy float up with rotation
      gsap.fromTo(leftImageRef.current,
        { y: 200, rotation: -15 },
        {
          y: -400,
          rotation: 10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          }
        }
      );

      // Earbuds element (Top Right): Heavy float down with rotation
      gsap.fromTo(rightImageRef.current,
        { y: -200, rotation: 15 },
        {
          y: 400,
          rotation: -10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          }
        }
      );
    }

    // === 4. Mobile Button Visibility on Scroll ===
    // This strictly manages the opacity of the mobile button so it ONLY
    // appears horizontally centered exactly while inside the Core Skills section.
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 60%", // show when skills section enters mid-viewport
      end: "bottom 40%", // hide when scrolling past
      onEnter: () => gsap.to("#mobile-press-wrapper", { opacity: 1, pointerEvents: "auto", duration: 0.3 }),
      onLeave: () => gsap.to("#mobile-press-wrapper", { opacity: 0, pointerEvents: "none", duration: 0.3 }),
      onEnterBack: () => gsap.to("#mobile-press-wrapper", { opacity: 1, pointerEvents: "auto", duration: 0.3 }),
      onLeaveBack: () => gsap.to("#mobile-press-wrapper", { opacity: 0, pointerEvents: "none", duration: 0.3 }),
    });

  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative bg-background border-t border-border select-none"
    >
      {/* ── Background Floating 3D Elements ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute bottom-[5vh] md:bottom-[10vh] left-[-15vw] md:left-0 w-[50vw] md:w-[25vw]">
          <img
            ref={leftImageRef}
            src="/images/3d-mouse.png"
            alt="3D Mouse Floating"
            className="w-full object-contain opacity-30 md:opacity-80 mix-blend-screen"
          />
        </div>
        <div className="absolute top-[5vh] right-[-10vw] md:right-0 w-[40vw] md:w-[20vw]">
          <img
            ref={rightImageRef}
            src="/images/3d-earbuds.png"
            alt="3D Earbuds Floating"
            className="w-full object-contain opacity-30 md:opacity-80 mix-blend-screen"
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col md:flex-row max-w-[1400px] mx-auto relative z-10 px-4 md:px-16 lg:px-20">

        {/* ── Left Column: Sticky Header ── */}
        <div className="md:w-[35%] pt-16 md:pt-32 pb-8 md:pb-0">
          <div className="md:sticky md:top-28">
            <h2 className="text-[12vw] md:text-[5.5vw] font-black leading-[0.85] tracking-tighter uppercase">
              <span className="block">
                {'CORE'.split('').map((char, i) => (
                  <span key={`c-${i}`} className="skill-char inline-block will-change-[opacity,transform,filter]">
                    {char}
                  </span>
                ))}
              </span>
              <span className="text-primary italic block">
                {'SKILLS'.split('').map((char, i) => (
                  <span key={`sk-${i}`} className="skill-char inline-block will-change-[opacity,transform,filter]">
                    {char}
                  </span>
                ))}
              </span>
            </h2>
            <p
              ref={subtitleRef}
              className="mt-6 md:mt-10 text-sm md:text-base font-medium text-muted-foreground uppercase tracking-[0.2em] leading-relaxed max-w-sm will-change-[filter,opacity,transform]"
            >
              Specializing in building interactive digital experiences from conceptualization to deployment &amp; maintenance.
            </p>
          </div>
        </div>

        {/* ── Right Column: Interactive Skill List ── */}
        <div className="md:w-[65%] flex flex-col pt-8 md:pt-32 pb-32">
          {/* Top border extending beyond container padding visually */}
          <div className="border-t border-border -mx-4 md:mx-0 px-4 md:px-0" />

          {primarySkills.map((skill) => {
            // Text inverts when shutter is active (hover on desktop, press on mobile)
            const textClasses = isGlobalPressed
              ? "!text-background"
              : "group-hover:!text-background";

            // Ensure hovered/active items bypass the GSAP scroll-fade
            const opacityClass = isGlobalPressed ? "!opacity-100" : "hover:!opacity-100";

            return (
              <div
                key={skill.index}
                className={`skill-item group shutter-vertical border-b border-border py-12 md:py-16 -mx-4 md:-mx-8 px-4 md:px-8 cursor-pointer touch-device-pointer-none transition-opacity duration-300 ${isGlobalPressed ? 'shutter-active' : ''} ${opacityClass}`}
              >
                {/* Information Row - Flex row forcing space between */}
                <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 xl:gap-8 w-full">

                  {/* Left Block: Index & Title */}
                  <div className="flex items-start md:items-baseline gap-4 md:gap-8 flex-1 shrink">
                    {/* Numbered index */}
                    <span className={`text-xs md:text-sm font-mono text-muted-foreground tracking-widest shrink-0 transition-colors duration-500 pt-[0.4rem] md:pt-0 ${textClasses}`}>
                      {skill.index}
                    </span>

                    {/* Skill name – large, bold, split into words for GSAP */}
                    <h3 className={`text-[7.5vw] md:text-[4vw] lg:text-[3.5vw] font-black tracking-tighter uppercase leading-[0.95] transition-colors duration-500 flex flex-wrap gap-x-4 md:gap-x-6 ${textClasses}`}>
                      {skill.name.split(' ').map((word, i) => (
                        <span key={i} className={`skill-word will-change-[opacity] ${isGlobalPressed ? '!opacity-100' : 'group-hover:!opacity-100'}`}>
                          {word}
                        </span>
                      ))}
                    </h3>
                  </div>

                  {/* Right Block: Optional Description (Appears on Hover/Press) */}
                  <div className={`w-full xl:w-72 shrink-0 opacity-0 transition-opacity duration-500 pointer-events-none text-sm font-semibold tracking-wide pl-8 md:pl-14 xl:pl-0 ${isGlobalPressed ? 'opacity-100' : 'group-hover:opacity-100'} ${textClasses}`}>
                    {skill.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Mobile/Tablet "Press & Hold" Button ── */}
      {/* Wrapped in a strictly constrained hidden boundary on md to prevent overrides */}
      {/* GSAP ScrollTrigger turns opacity-100 and pointer-events-auto when in section bounds */}
      <div
        id="mobile-press-wrapper"
        className="touch-device-only lg:hidden opacity-0 pointer-events-none fixed bottom-[5vh] left-1/2 -translate-x-1/2 z-50 transition-transform active:scale-95"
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

export default Skills;
