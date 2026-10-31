import ThemeToggle from './ThemeToggle';
import { useRef, useCallback, useEffect } from 'react';
import gsap from 'gsap';

const AnimatedNavItem = ({ name, onClick }: { name: string; onClick: () => void }) => {
  const containerRef = useRef<HTMLButtonElement>(null);
  const isAnimating = useRef(false);
  const initialized = useRef(false);

  // Use gsap.set() to initialize bottom chars so GSAP correctly tracks yPercent
  useEffect(() => {
    if (!containerRef.current || initialized.current) return;
    const bottomChars = containerRef.current.querySelectorAll('.nav-char-bottom');
    gsap.set(bottomChars, { yPercent: 100, opacity: 0 });
    initialized.current = true;
  }, []);

  const animateChars = useCallback((direction: 'in' | 'out') => {
    if (!containerRef.current) return;
    const topChars = containerRef.current.querySelectorAll('.nav-char-top');
    const bottomChars = containerRef.current.querySelectorAll('.nav-char-bottom');

    if (direction === 'in') {
      // Top row slides up and fades
      gsap.to(topChars, {
        yPercent: -100,
        opacity: 0,
        duration: 0.35,
        stagger: 0.02,
        ease: 'power3.inOut',
        overwrite: true,
      });
      // Bottom row slides up into position
      gsap.to(bottomChars, {
        yPercent: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.02,
        ease: 'power3.inOut',
        overwrite: true,
      });
    } else {
      // Reverse: top row returns
      gsap.to(topChars, {
        yPercent: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.02,
        ease: 'power3.inOut',
        overwrite: true,
      });
      // Bottom row slides back down
      gsap.to(bottomChars, {
        yPercent: 100,
        opacity: 0,
        duration: 0.35,
        stagger: 0.02,
        ease: 'power3.inOut',
        overwrite: true,
      });
    }
  }, []);

  const handleClick = () => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    animateChars('in');
    onClick();
    setTimeout(() => {
      animateChars('out');
      isAnimating.current = false;
    }, 600);
  };

  return (
    <button
      ref={containerRef}
      onClick={handleClick}
      onMouseEnter={() => animateChars('in')}
      onMouseLeave={() => animateChars('out')}
      className="group relative overflow-hidden focus:outline-none uppercase text-muted-foreground"
    >
      {/* Top row — visible by default */}
      <div className="flex">
        {name.split('').map((char, i) => (
          <span
            key={`top-${i}`}
            className="nav-char-top inline-block will-change-transform"
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
      {/* Bottom row — hidden below, slides up on hover */}
      <div className="absolute inset-0 flex text-primary">
        {name.split('').map((char, i) => (
          <span
            key={`bot-${i}`}
            className="nav-char-bottom inline-block will-change-transform"
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
    </button>
  );
};

const Navigation = () => {
  const navItems = [
    { name: 'ABOUT', url: '#' },
    { name: 'SKILLS', url: '#skills' },
    { name: 'WORK', url: '#projects' },
    { name: 'CONTACT', url: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Right Navigation */}
      <nav className="fixed top-6 right-6 md:top-8 md:right-8 z-50 flex flex-col items-end gap-3 font-bold tracking-wider text-xs md:text-sm">
        {navItems.map((item) => (
          <AnimatedNavItem
            key={item.name}
            name={item.name}
            onClick={() => scrollToSection(item.url)}
          />
        ))}
      </nav>

      {/* Top Left Logo */}
      <div className="fixed top-6 left-6 md:top-8 md:left-8 z-50 font-black text-xl md:text-2xl tracking-tighter">
        <button onClick={() => scrollToSection('#')} className="focus:outline-none hover:text-primary transition-colors">
          nishitha jay.com
        </button>
      </div>


      {/* Theme Toggle (Top Left, scrolls away with document) */}
      <div className="absolute top-20 left-6 md:top-24 md:left-8 z-[60]">
        <ThemeToggle />
      </div>
    </>
  );
};

export default Navigation;