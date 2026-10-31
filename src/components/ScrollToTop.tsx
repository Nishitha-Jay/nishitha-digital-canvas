import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import UISoundManager from '@/lib/audio';

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    // Constants for the circular path
    const radius = 24;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

    useEffect(() => {
        const handleScroll = () => {
            // Show button after scrolling down 1 viewport height
            if (window.scrollY > window.innerHeight * 0.5) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }

            // Calculate scroll progress percentage
            const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (window.scrollY / totalScrollHeight) * 100;
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        // Initial calculation
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        UISoundManager.playClick();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <div
            className={`fixed bottom-40 right-4 md:bottom-24 md:right-8 z-50 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
                }`}
        >
            <div
                onClick={scrollToTop}
                className="scroll-to-top-btn relative group cursor-pointer flex items-center justify-center p-3 rounded-full bg-background border-2 border-primary active:translate-y-1 active:translate-x-1 active:shadow-none transition-all shadow-[4px_4px_0_0_#FF5031]"
            >
                <ArrowUp className="text-foreground z-10 w-6 h-6" />

                {/* SVG Progress Circle Wrapper */}
                <svg
                    className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none scale-[1.05]"
                    viewBox="0 0 60 60"
                >
                    <circle
                        className="text-muted-foreground/20"
                        strokeWidth="3"
                        stroke="currentColor"
                        fill="transparent"
                        r={radius}
                        cx="30"
                        cy="30"
                    />
                    <circle
                        className="text-primary transition-all duration-100 ease-out"
                        strokeWidth="3"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r={radius}
                        cx="30"
                        cy="30"
                    />
                </svg>
            </div>
        </div>
    );
};

export default ScrollToTop;
