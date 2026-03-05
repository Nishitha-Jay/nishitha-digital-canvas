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
    { id: '03', title: 'PORTFOLIO WEBSITE DESIGN', category: 'UI/UX DESIGN', description: 'Crafted a visually striking portfolio experience with micro-interactions, scroll-driven animations, and responsive layouts — designed to leave a lasting impression on every visitor.' },
  ];

  useGSAP(() => {
    // 1. Header letter-by-letter scroll reveal (matches Hero "Building Digital Experiences")
    const headerChars = gsap.utils.toArray<HTMLSpanElement>('.works-char');
    gsap.fromTo(headerChars,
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

    // 2. Subtitle fade out and blur on scrub (anchors the section top)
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

    // 3. Project Rows Reveal
    const rows = gsap.utils.toArray<HTMLDivElement>('.project-row');
    rows.forEach((row) => {
      gsap.fromTo(row,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: row,
            start: "top 85%",
            toggleActions: "play none none reverse",
          }
        }
      );
    });

    // 3.5 Project Text Word-by-Word Scrub
    const projectWords = gsap.utils.toArray<HTMLSpanElement>('.project-word');
    gsap.fromTo(projectWords,
      { opacity: 0.2 },
      {
        opacity: 1,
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

    // 4. Mobile Press Button Visibility Scrub
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 60%",
      end: "bottom 30%",
      onEnter: () => gsap.to("#projects-mobile-press-wrapper", { opacity: 1, pointerEvents: "auto", duration: 0.3 }),
      onLeave: () => gsap.to("#projects-mobile-press-wrapper", { opacity: 0, pointerEvents: "none", duration: 0.3 }),
      onEnterBack: () => gsap.to("#projects-mobile-press-wrapper", { opacity: 1, pointerEvents: "auto", duration: 0.3 }),
      onLeaveBack: () => gsap.to("#projects-mobile-press-wrapper", { opacity: 0, pointerEvents: "none", duration: 0.3 }),
    });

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
                <span key={`s-${i}`} className="works-char inline-block will-change-[opacity,transform,filter]">
                  {char}
                </span>
              ))}
            </span>
            <span className="text-primary italic pr-4 block">
              {'WORKS'.split('').map((char, i) => (
                <span key={`w-${i}`} className="works-char inline-block will-change-[opacity,transform,filter]">
                  {char}
                </span>
              ))}
            </span>
          </h2>
          <p
            ref={subtitleRef}
            className="mt-6 md:mt-10 text-sm md:text-base font-medium text-muted-foreground uppercase tracking-[0.2em] leading-relaxed max-w-lg md:text-center will-change-[filter,opacity,transform]"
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
                className={`project-row group shutter-vertical flex items-center justify-between py-12 md:py-16 -mx-4 md:-mx-8 px-4 md:px-8 border-b border-border cursor-pointer max-md:pointer-events-none ${isGlobalPressed ? 'shutter-active' : ''}`}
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
                        <span key={i} className={`project-word will-change-[opacity,transform] ${isGlobalPressed ? '!opacity-100' : 'group-hover:!opacity-100'}`}>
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
            className="flex items-center gap-4 text-xl md:text-2xl font-bold tracking-tighter hover:text-primary transition-colors uppercase group"
            onClick={() => window.open('https://github.com', '_blank')}
          >
            VIEW FULL ARCHIVE
            <span className="bg-foreground text-background group-hover:bg-primary rounded-full p-2 transition-colors">
              <ArrowRight size={24} />
            </span>
          </button>
        </div>
      </div>

      {/* ── Mobile/Tablet "Press & Hold" Button ── */}
      <div
        id="projects-mobile-press-wrapper"
        className="md:hidden opacity-0 pointer-events-none fixed bottom-[5vh] left-1/2 -translate-x-1/2 z-50 transition-transform active:scale-95"
      >
        <div
          className="w-24 h-24 rounded-full bg-background border border-border flex items-center justify-center shadow-lg cursor-pointer"
          onTouchStart={() => setIsGlobalPressed(true)}
          onTouchEnd={() => setIsGlobalPressed(false)}
          onMouseDown={() => setIsGlobalPressed(true)}
          onMouseUp={() => setIsGlobalPressed(false)}
          onMouseLeave={() => setIsGlobalPressed(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          {/* Rotating Circular Text SVG */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-[spin_10s_linear_infinite]">
            <path
              id="circlePath2"
              d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
              fill="transparent"
            />
            <text fontSize="12" fontWeight="bold" letterSpacing="2" className="fill-foreground">
              <textPath href="#circlePath2" startOffset="0%">
                PRESS • HOLD • PRESS • HOLD •
              </textPath>
            </text>
          </svg>

          {/* Center Icon */}
          <div className={`w-10 h-10 rounded-full transition-colors duration-300 flex items-center justify-center ${isGlobalPressed ? 'bg-primary text-background' : 'bg-transparent text-primary'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;