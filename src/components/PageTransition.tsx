import { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import UISoundManager from '@/lib/audio';

gsap.registerPlugin(SplitText);

const PageTransition = () => {
    const overlayRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    const location = useLocation();
    const [isTransitioning, setIsTransitioning] = useState(false);

    useEffect(() => {
        // Initializing overlay to be hidden offscreen at the bottom
        gsap.set(overlayRef.current, { yPercent: 100 });
    }, []);

    useEffect(() => {
        const handleTransitionEvent = (e: Event) => {
            const customEvent = e as CustomEvent<{ to: string; label?: string }>;
            const { to, label } = customEvent.detail;

            // Ignore if currently animating or already on target path
            if (location.pathname === to || isTransitioning) return;

            setIsTransitioning(true);

            // Play transition whoosh sound effect
            UISoundManager.playTransition();

            // Block all mouse events during transition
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
                            yPercent: -100,
                            duration: 1.2,
                            ease: "power4.inOut",
                            onComplete: () => {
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

            // SplitText character cascade for the label
            if (textRef.current) {
                tl.fromTo(textRef.current,
                    { autoAlpha: 0, scale: 0.95 },
                    { autoAlpha: 1, scale: 1, duration: 0.3, ease: "power3.out" },
                    "-=0.7"
                );

                // After the text is visible, split and animate individual chars
                tl.add(() => {
                    if (!textRef.current) return;
                    const split = SplitText.create(textRef.current, { type: "chars" });
                    gsap.fromTo(split.chars,
                        { yPercent: 60, autoAlpha: 0 },
                        {
                            yPercent: 0,
                            autoAlpha: 1,
                            stagger: 0.03,
                            duration: 0.5,
                            ease: "back.out(2)",
                            onComplete: () => {
                                // Fade out text before overlay exits
                                gsap.to(textRef.current, {
                                    autoAlpha: 0,
                                    yPercent: -20,
                                    duration: 0.3,
                                    ease: "power3.in",
                                    onComplete: () => split.revert()
                                });
                            }
                        }
                    );
                }, "-=0.5");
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
                className="text-[8vw] md:text-[5vw] font-black uppercase tracking-[0.2em] text-primary-foreground invisible"
            >
                Loading
            </div>
        </div>
    );
};

export default PageTransition;
