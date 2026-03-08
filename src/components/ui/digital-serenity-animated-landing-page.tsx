import React, { useState, useEffect, useRef } from 'react';

interface DigitalSerenityProps {
    children?: React.ReactNode;
}

const DigitalSerenity: React.FC<DigitalSerenityProps> = ({ children }) => {
    const [hasAnimated, setHasAnimated] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasAnimated) {
                setHasAnimated(true);
                // Trigger word animations based on data-delay
                const wordElements = containerRef.current!.querySelectorAll('.word-animate');
                wordElements.forEach(word => {
                    const delay = parseInt(word.getAttribute('data-delay') || '0');
                    setTimeout(() => {
                        if (word) (word as HTMLElement).style.animation = 'word-appear 0.8s ease-out forwards';
                    }, delay);
                });

                // Trigger floating elements
                const floatElements = containerRef.current!.querySelectorAll('.floating-element-animate');
                floatElements.forEach((el, index) => {
                    setTimeout(() => {
                        if (el) {
                            (el as HTMLElement).style.animationPlayState = 'running';
                            (el as HTMLElement).style.opacity = '';
                        }
                    }, (parseFloat((el as HTMLElement).style.animationDelay || "0") * 1000) + index * 100);
                });
            }
        }, { threshold: 0.2 });

        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, [hasAnimated]);


    useEffect(() => {
        if (!containerRef.current) return;
        const wordElements = containerRef.current.querySelectorAll('.word-animate');
        const handleMouseEnter = (e: Event) => { if (e.target) (e.target as HTMLElement).style.textShadow = '0 0 20px rgba(255, 80, 49, 0.4)'; };
        const handleMouseLeave = (e: Event) => { if (e.target) (e.target as HTMLElement).style.textShadow = 'none'; };

        wordElements.forEach(word => {
            word.addEventListener('mouseenter', handleMouseEnter);
            word.addEventListener('mouseleave', handleMouseLeave);
        });

        return () => {
            wordElements.forEach(word => {
                if (word) {
                    word.removeEventListener('mouseenter', handleMouseEnter);
                    word.removeEventListener('mouseleave', handleMouseLeave);
                }
            });
        };
    }, []);

    const pageStyles = `
    @keyframes word-appear { 0% { opacity: 0; transform: translateY(30px) scale(0.8); filter: blur(10px); } 50% { opacity: 0.8; transform: translateY(10px) scale(0.95); filter: blur(2px); } 100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }
    @keyframes grid-draw { 0% { stroke-dashoffset: 1000; opacity: 0; } 50% { opacity: 0.4; } 100% { stroke-dashoffset: 0; opacity: 0.25; } }
    @keyframes pulse-glow { 0%, 100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.2); } }
    
    .word-animate { display: inline-block; opacity: 0; transition: color 0.3s ease, transform 0.3s ease; }
    .word-animate:hover { color: #FF5031; transform: translateY(-2px); text-shadow: 0 0 20px rgba(255, 80, 49, 0.4); }
    
    .grid-line { stroke: currentColor; stroke-width: 0.5; opacity: 0; stroke-dasharray: 5 5; stroke-dashoffset: 1000; }
    .draw-grid-line { animation: grid-draw 2s ease-out forwards; }
    
    .detail-dot { fill: hsl(var(--primary)); opacity: 0; }
    .pulse-dot { animation: pulse-glow 3s ease-in-out infinite; }
    
    .corner-element-animate { position: absolute; width: 40px; height: 40px; border: 1px solid hsl(var(--primary) / 0.25); opacity: 0; }
    .show-corner { animation: word-appear 1s ease-out forwards; }
    
    .floating-element-animate { position: absolute; width: 4px; height: 4px; background: #FF5031; border-radius: 50%; opacity: 0; animation: float 4s ease-in-out infinite; animation-play-state: paused; }
    
    @keyframes float { 0%, 100% { transform: translateY(0) translateX(0); opacity: 0.3; } 25% { transform: translateY(-15px) translateX(8px); opacity: 0.8; } 50% { transform: translateY(-8px) translateX(-5px); opacity: 0.5; } 75% { transform: translateY(-20px) translateX(10px); opacity: 1; } }
  `;

    return (
        <div ref={containerRef} className="relative min-h-[40vh] md:min-h-[70vh] bg-background text-foreground overflow-hidden w-full flex items-center justify-center border-t border-border">
            <style>{pageStyles}</style>

            {/* Background SVG Grid */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none text-muted-foreground" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                    <pattern id="gridReactDarkResponsive" width="60" height="60" patternUnits="userSpaceOnUse">
                        <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.08" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#gridReactDarkResponsive)" />
                <line x1="0" y1="20%" x2="100%" y2="20%" className={`grid-line ${hasAnimated ? 'draw-grid-line' : ''}`} style={{ animationDelay: '0.5s' }} />
                <line x1="0" y1="80%" x2="100%" y2="80%" className={`grid-line ${hasAnimated ? 'draw-grid-line' : ''}`} style={{ animationDelay: '1s' }} />
                <line x1="20%" y1="0" x2="20%" y2="100%" className={`grid-line ${hasAnimated ? 'draw-grid-line' : ''}`} style={{ animationDelay: '1.5s' }} />
                <line x1="80%" y1="0" x2="80%" y2="100%" className={`grid-line ${hasAnimated ? 'draw-grid-line' : ''}`} style={{ animationDelay: '2s' }} />
                <line x1="50%" y1="0" x2="50%" y2="100%" className={`grid-line ${hasAnimated ? 'draw-grid-line' : ''}`} style={{ animationDelay: '2.5s' }} />
                <line x1="0" y1="50%" x2="100%" y2="50%" className={`grid-line ${hasAnimated ? 'draw-grid-line' : ''}`} style={{ animationDelay: '3s' }} />
                <circle cx="20%" cy="20%" r="3" className={`detail-dot ${hasAnimated ? 'pulse-dot' : ''}`} style={{ animationDelay: '3s' }} />
                <circle cx="80%" cy="20%" r="3" className={`detail-dot ${hasAnimated ? 'pulse-dot' : ''}`} style={{ animationDelay: '3.2s' }} />
                <circle cx="20%" cy="80%" r="3" className={`detail-dot ${hasAnimated ? 'pulse-dot' : ''}`} style={{ animationDelay: '3.4s' }} />
                <circle cx="80%" cy="80%" r="3" className={`detail-dot ${hasAnimated ? 'pulse-dot' : ''}`} style={{ animationDelay: '3.6s' }} />
                <circle cx="50%" cy="50%" r="2.5" className={`detail-dot ${hasAnimated ? 'pulse-dot' : ''}`} style={{ animationDelay: '4s' }} />
            </svg>

            {/* Decorative Corners */}
            <div className={`corner-element-animate top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8 ${hasAnimated ? 'show-corner' : ''}`} style={{ animationDelay: '1s' }}>
                <div className="absolute top-0 left-0 w-3 h-3 bg-primary opacity-50 rounded-full"></div>
            </div>
            <div className={`corner-element-animate top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 ${hasAnimated ? 'show-corner' : ''}`} style={{ animationDelay: '1.2s' }}>
                <div className="absolute top-0 right-0 w-3 h-3 bg-primary opacity-50 rounded-full"></div>
            </div>
            <div className={`corner-element-animate bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-8 md:left-8 ${hasAnimated ? 'show-corner' : ''}`} style={{ animationDelay: '1.4s' }}>
                <div className="absolute bottom-0 left-0 w-3 h-3 bg-primary opacity-50 rounded-full"></div>
            </div>
            <div className={`corner-element-animate bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 ${hasAnimated ? 'show-corner' : ''}`} style={{ animationDelay: '1.6s' }}>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary opacity-50 rounded-full"></div>
            </div>

            {/* Floating Elements — more particles, bigger */}
            <div className="floating-element-animate" style={{ top: '20%', left: '12%', animationDelay: '0.5s' }}></div>
            <div className="floating-element-animate" style={{ top: '55%', left: '88%', animationDelay: '1s' }}></div>
            <div className="floating-element-animate" style={{ top: '35%', left: '8%', animationDelay: '1.5s' }}></div>
            <div className="floating-element-animate" style={{ top: '70%', left: '92%', animationDelay: '2s' }}></div>
            <div className="floating-element-animate" style={{ top: '15%', left: '75%', animationDelay: '0.8s' }}></div>
            <div className="floating-element-animate" style={{ top: '80%', left: '25%', animationDelay: '1.3s' }}></div>
            <div className="floating-element-animate" style={{ top: '45%', left: '55%', animationDelay: '1.8s' }}></div>
            <div className="floating-element-animate" style={{ top: '30%', left: '40%', animationDelay: '2.2s' }}></div>

            {/* Primary Children Wrapper */}
            <div className="relative z-10 w-full flex flex-col items-center justify-center text-center px-4 md:px-20 py-10 md:py-20">
                {children}
            </div>
        </div>
    );
};

export default DigitalSerenity;
