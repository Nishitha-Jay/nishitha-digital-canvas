import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  // Global hold state for mobile (mirrors Core Skills touch behavior)
  const [isGlobalPressed, setIsGlobalPressed] = useState(false);

  const projects = [
    { id: '01', title: 'CUSTOMER SURVEY PLATFORM', category: 'FULL-STACK DEVELOPMENT', description: 'Design & development of a full-stack web application for SMEs to collect and analyze customer feedback through an intuitive drag-and-drop survey builder with real-time analytics dashboard.' },
    { id: '02', title: 'E-COMMERCE ONLINE STORE', category: 'E-COMMERCE WEB DEVELOPMENT', description: 'End-to-end e-commerce solution featuring dynamic product catalogs, secure payment gateway integration, inventory management, and a conversion-optimized checkout flow built for scale.' },
    { id: '03', title: 'PORTFOLIO WEBSITE DESIGN', category: 'UI/UX DESIGN', description: 'Crafted a visually striking portfolio experience with micro-interactions, scroll-driven animations, and responsive layouts — designed to leave a lasting impression on every visitor. right now you are looking at it ;)' },
  ];

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        full: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduced } = context.conditions!;

        // 1. Header letter-by-letter scroll reveal
        const headerChars = gsap.utils.toArray<HTMLSpanElement>('.works-char');
        gsap.fromTo(headerChars,
          { autoAlpha: 0, yPercent: 80, scale: 0.85 },
          {
            autoAlpha: 1,
            yPercent: 0,
            scale: 1,
            stagger: 0.03,
            duration: reduced ? 0 : undefined,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'top 30%',
              scrub: reduced ? false : 1,
            }
          }
        );

        // 2. Subtitle fade out on scroll
        if (subtitleRef.current && !reduced) {
          gsap.to(subtitleRef.current, {
            autoAlpha: 0,
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=400",
              scrub: true,
            }
          });
        }

        // 3. Project Rows — ScrollTrigger.batch() for satisfying staggered entrance
        gsap.set('.project-row', { autoAlpha: 0, yPercent: 6, scale: 0.97, rotation: -0.5 });

        ScrollTrigger.batch('.project-row', {
          onEnter: (elements) => {
            gsap.to(elements, {
              autoAlpha: 1,
              yPercent: 0,
              scale: 1,
              rotation: 0,
              duration: reduced ? 0 : 1,
              ease: "back.out(1.7)",
              stagger: 0.12,
              overwrite: true,
            });
          },
          onLeaveBack: (elements) => {
            gsap.to(elements, {
              autoAlpha: 0,
              yPercent: 6,
              scale: 0.97,
              rotation: -0.5,
              duration: reduced ? 0 : 0.5,
              overwrite: true,
            });
          },
          start: "top 85%",
        });

        // 4. Project Text Word-by-Word Scrub
        if (!reduced) {
          const projectWords = gsap.utils.toArray<HTMLSpanElement>('.project-word');
          gsap.fromTo(projectWords,
            { autoAlpha: 0.2 },
            {
              autoAlpha: 1,
              stagger: 0.05,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 50%",
                end: "+=500",
                scrub: true,
              }
            }
          );
        }

        // 5. Mobile Press Button Visibility
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 30%",
          onEnter: () => gsap.to("#projects-mobile-press-wrapper", { autoAlpha: 1, duration: 0.3 }),
          onLeave: () => gsap.to("#projects-mobile-press-wrapper", { autoAlpha: 0, duration: 0.3 }),
          onEnterBack: () => gsap.to("#projects-mobile-press-wrapper", { autoAlpha: 1, duration: 0.3 }),
          onLeaveBack: () => gsap.to("#projects-mobile-press-wrapper", { autoAlpha: 0, duration: 0.3 }),
        });
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-32 relative bg-background border-t border-border select-none"
    >
      <div className="max-w-[1400px] mx-auto flex flex-col px-4 md:px-16 lg:px-20">

        {/* Massive Header & Subtitle */}
        <div className="flex flex-col mb-16 md:mb-32 md:items-center">
          <h2
            ref={headerRef}
            className="text-[12vw] font-black leading-[0.85] tracking-tighter uppercase text-left md:text-center"
          >
            <span className="block">
              {'SELECTED'.split('').map((char, i) => (
                <span key={`s-${i}`} className="works-char inline-block invisible will-change-transform">
                  {char}
                </span>
              ))}
            </span>
            <span className="text-primary italic pr-4 block">
              {'WORKS'.split('').map((char, i) => (
                <span key={`w-${i}`} className="works-char inline-block invisible will-change-transform">
                  {char}
                </span>
              ))}
            </span>
          </h2>
          <p
            ref={subtitleRef}
            className="mt-6 md:mt-10 text-sm md:text-base font-medium text-muted-foreground uppercase tracking-[0.2em] leading-relaxed max-w-lg md:text-center will-change-transform"
          >
            A curated archive of featured executions demonstrating scale, performance, and aesthetic precision.
          </p>
        </div>

        {/* Project List */}
        <div className="w-full flex flex-col border-t border-border">
          {projects.map((project) => {
            // Text inverts when shutter is active (hover on desktop, press on mobile)
            const textClasses = isGlobalPressed
              ? "!text-background"
              : "group-hover:!text-background";

            return (
              <div
                key={project.id}
                className={`project-row group shutter-vertical flex items-center justify-between py-12 md:py-16 -mx-4 md:-mx-8 px-4 md:px-8 border-b border-border cursor-pointer touch-device-pointer-none ${isGlobalPressed ? 'shutter-active' : ''}`}
                style={{ visibility: 'hidden' }}
                onClick={() => window.open('https://github.com', '_blank')}
              >
                {/* Left Block: Index, Title & Description */}
                <div className="flex items-start gap-4 md:gap-8 flex-1 min-w-0">
                  <span className={`text-xs md:text-xl font-mono text-muted-foreground tracking-widest shrink-0 transition-colors duration-500 pt-[0.45rem] md:pt-[0.6rem] ${textClasses}`}>
                    {project.id}
                  </span>

                  <div className="flex flex-col flex-1 min-w-0">
                    <h3 className={`text-[7.5vw] md:text-[5vw] lg:text-[4.5vw] font-black tracking-tighter uppercase leading-[0.95] group-hover:translate-x-2 transition-all duration-500 flex flex-wrap gap-x-3 md:gap-x-5 ${textClasses}`}>
                      {project.title.split(' ').map((word, i) => (
                        <span key={i} className={`project-word will-change-[opacity,transform] ${isGlobalPressed ? '!opacity-100' : 'group-hover:!opacity-100'}`} style={{ visibility: 'hidden' }}>
                          {word}
                        </span>
                      ))}
                    </h3>

                    {/* Description - slides in on hover/touch */}
                    <div className={`overflow-hidden transition-all duration-500 ease-out ${isGlobalPressed ? 'max-h-32 mt-3 opacity-100' : 'max-h-0 mt-0 opacity-0 group-hover:max-h-32 group-hover:mt-3 group-hover:opacity-100'}`}>
                      <p className={`text-xs md:text-sm font-medium leading-relaxed max-w-lg tracking-wide transition-colors duration-500 ${isGlobalPressed ? '!text-background/70' : 'group-hover:!text-background/70'}`}>
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Block: Category & Arrow */}
                <div className={`hidden xl:flex items-center gap-6 shrink-0 ml-8 transition-opacity duration-500 opacity-50 ${isGlobalPressed ? 'opacity-100' : 'group-hover:opacity-100'}`}>
                  <span className={`text-sm md:text-base font-bold tracking-widest uppercase transition-colors duration-500 whitespace-nowrap ${textClasses}`}>
                    {project.category}
                  </span>
                  <div className={`p-2 rounded-full transition-colors duration-500 ${isGlobalPressed ? 'bg-background text-primary' : 'bg-transparent text-primary group-hover:bg-background group-hover:text-primary'}`}>
                    <ArrowRight className={`-rotate-45 transition-transform duration-500 ${isGlobalPressed ? 'rotate-0' : 'group-hover:rotate-0'}`} size={32} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="mt-20 flex justify-center">
          <button
            className="shutter-vertical group relative flex items-center gap-5 px-10 py-5 border border-foreground/50 hover:border-transparent rounded-full text-lg md:text-xl font-bold tracking-tighter uppercase cursor-pointer transition-all duration-500 active:scale-[0.96]"
            onClick={() => {
              window.dispatchEvent(new CustomEvent('page-transition', {
                detail: { to: '/archive', label: 'Entering Archive' }
              }));
            }}
          >
            {/* Text — inverts on hover */}
            <span className="relative z-[1] transition-colors duration-500 group-hover:text-background">
              VIEW FULL ARCHIVE
            </span>
            {/* Arrow circle — inverts on hover */}
            <span className="relative z-[1] flex items-center justify-center w-10 h-10 rounded-full bg-foreground text-background transition-all duration-500 group-hover:bg-background group-hover:text-primary group-hover:rotate-[-35deg] group-hover:scale-110">
              <ArrowRight size={20} />
            </span>
          </button>
        </div>
      </div>

      {/* ── Mobile/Tablet "Press & Hold" Button ── */}
      <div
        id="projects-mobile-press-wrapper"
        className="touch-device-only lg:hidden invisible fixed bottom-[5vh] left-1/2 -translate-x-1/2 z-50 transition-transform active:scale-95"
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

export default Projects;