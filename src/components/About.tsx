import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const About = () => {
    const containerRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const imageContainerRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();
        const words = gsap.utils.toArray('.about-word') as HTMLElement[];

        // Text opacity scrub (All Devices)
        gsap.fromTo(
            words,
            { opacity: 0.1 },
            {
                opacity: 1,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                    end: 'bottom 80%',
                    scrub: 1,
                }
            }
        );

        // Landscape/Desktop: parallax + slide-in reveal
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
                    { opacity: 0, x: 100 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 1.5,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: "top 60%",
                            end: "top 20%",
                        }
                    }
                );
            }
        });

        // Portrait/Mobile/Tablet: image below text, pulls into full view on scroll
        mm.add("(orientation: portrait), (max-width: 767px)", () => {
            if (imageContainerRef.current) {
                gsap.fromTo(imageContainerRef.current,
                    {
                        yPercent: 30,
                        opacity: 0,
                        scale: 0.9,
                        filter: "grayscale(100%)",
                    },
                    {
                        yPercent: 0,
                        opacity: 1,
                        scale: 1,
                        filter: "grayscale(0%)",
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: imageContainerRef.current,
                            start: "top 90%",
                            end: "top 40%",
                            scrub: 1,
                        }
                    }
                );
            }
        });
    }, { scope: containerRef });

    const rawText = "I'm a selectively skilled contemporary designer with business background focused on producing high quality & visually captivating experiences.";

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
                >
                    {word}
                </span>
            );
        });
    };

    return (
        <section ref={containerRef} className="relative min-h-[50vh] landscape:md:min-h-[100vh] flex items-start bg-background px-4 landscape:md:px-20 py-16 landscape:md:py-32 select-none border-t border-border overflow-visible landscape:md:overflow-hidden">
            <div className="w-full mx-auto flex flex-col landscape:lg:flex-row items-start justify-between gap-12 landscape:lg:gap-8">
                {/* Left Side: Text Content */}
                <div className="flex-1 w-full relative z-10">
                    {/* Kicker */}
                    <div className="mb-4 md:mb-16 text-xs md:text-sm font-bold tracking-[0.4em] uppercase text-muted-foreground">
                        A B O U T &nbsp;&nbsp; M E
                    </div>

                    {/* Scrubbing Text Container */}
                    <div
                        ref={textRef}
                        className="text-[12vw] md:text-[6.5vw] lg:text-[5vw] leading-[0.85] font-black tracking-tighter w-full"
                    >
                        {renderWords()}
                        <div className="h-[10vh] landscape:md:h-[15vh]"></div>
                    </div>
                </div>

                {/* Right Side: Parallax Image */}
                {/* On mobile (portrait): absolute behind text, same space, GSAP floats it into view on scroll */}
                {/* On desktop (landscape): relative sticky side column */}
                <div className="relative w-full landscape:lg:w-[450px] landscape:xl:w-[550px] shrink-0 ml-auto">
                    <div
                        ref={imageContainerRef}
                        className="w-full aspect-[3/4] overflow-hidden rounded-sm landscape:md:sticky landscape:md:top-24 landscape:md:opacity-80 landscape:md:hover:opacity-100 landscape:md:grayscale landscape:md:hover:grayscale-0 transition-all duration-700"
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
        </section>
    );
};

export default About;
