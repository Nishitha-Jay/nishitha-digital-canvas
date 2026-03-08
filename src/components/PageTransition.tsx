import { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import gsap from 'gsap';

const PageTransition = () => {
    const overlayRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    const location = useLocation();
    const [isTransitioning, setIsTransitioning] = useState(false);

    useEffect(() => {
        // Intializing overlay to be hidden offscreen at the bottom
        gsap.set(overlayRef.current, { yPercent: 100 });
    }, []);

    useEffect(() => {
        const handleTransitionEvent = (e: Event) => {
            const customEvent = e as CustomEvent<{ to: string; label?: string }>;
            const { to, label } = customEvent.detail;

            // Ignore if currently animating or already on target path
            if (location.pathname === to || isTransitioning) return;

            setIsTransitioning(true);

            // We explicitly make the overlay block all mouse events so user can't click things mid-transition
            gsap.set(overlayRef.current, { pointerEvents: "auto" });

            if (textRef.current && label) {
                textRef.current.innerText = label;
            }

            const tl = gsap.timeline({
                onComplete: () => {
                    // Perform the actual React Router navigation while completely covered
                    navigate(to);

                    // Wait briefly for React to mount the new page components
                    setTimeout(() => {
                        gsap.to(overlayRef.current, {
                            yPercent: -100, // swoosh upwards
                            duration: 1.2,
                            ease: "power4.inOut",
                            onComplete: () => {
                                // Return to bottom, hidden, pointer-events none ready for next time
                                gsap.set(overlayRef.current, { yPercent: 100, pointerEvents: "none" });
                                setIsTransitioning(false);
                            }
                        });
                    }, 100);
                }
            });

            // Overlay swooshing upwards from the bottom
            tl.to(overlayRef.current, {
                yPercent: 0,
                duration: 1.2,
                ease: "power4.inOut"
            });

            // Quick snappy text animation
            if (textRef.current) {
                tl.fromTo(textRef.current,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
                    "-=0.7" // start while covering the screen
                );
                tl.to(textRef.current,
                    { opacity: 0, y: -30, duration: 0.4, ease: "power3.in" },
                    "-=0.2" // disappear just before overlay finishes
                );
            }
        };

        window.addEventListener('page-transition', handleTransitionEvent);
        return () => window.removeEventListener('page-transition', handleTransitionEvent);
    }, [navigate, location.pathname, isTransitioning]);

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 z-[9999] bg-primary flex items-center justify-center pointer-events-none"
        >
            <div
                ref={textRef}
                className="text-[8vw] md:text-[5vw] font-black uppercase tracking-[0.2em] text-primary-foreground opacity-0"
            >
                Loading
            </div>
        </div>
    );
};

export default PageTransition;
