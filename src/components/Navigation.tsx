import { Github, Linkedin } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { motion } from 'framer-motion';
import { useState } from 'react';

const AnimatedNavItem = ({ name, onClick }: { name: string; onClick: () => void }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleClick = () => {
    setIsPlaying(true);
    onClick();
    // Allow animation to finish before resetting
    setTimeout(() => {
      setIsPlaying(false);
    }, 600);
  };

  return (
    <motion.button
      initial="initial"
      animate={isPlaying ? "hover" : "initial"}
      whileHover="hover"
      onClick={handleClick}
      className="group relative overflow-hidden focus:outline-none uppercase text-muted-foreground"
    >
      <div className="flex">
        {name.split('').map((char, i) => (
          <motion.span
            key={i}
            variants={{
              initial: { y: 0, opacity: 1 },
              hover: { y: '-100%', opacity: 0 }
            }}
            transition={{ duration: 0.3, delay: i * 0.02, ease: [0.76, 0, 0.24, 1] }}
            className="inline-block"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </div>
      <div className="absolute inset-0 flex text-primary">
        {name.split('').map((char, i) => (
          <motion.span
            key={i}
            variants={{
              initial: { y: '100%', opacity: 0 },
              hover: { y: 0, opacity: 1 }
            }}
            transition={{ duration: 0.3, delay: i * 0.02, ease: [0.76, 0, 0.24, 1] }}
            className="inline-block"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </div>
    </motion.button>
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

      {/* Bottom Left Social / Tools */}
      <div className="fixed bottom-6 left-6 md:bottom-8 md:left-8 z-50 hidden md:flex flex-col gap-4 text-muted-foreground">
        <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
          <Github size={20} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
          <Linkedin size={20} />
        </a>
      </div>

      {/* Theme Toggle (Top Left, scrolls away with document) */}
      <div className="absolute top-20 left-6 md:top-24 md:left-8 z-[60]">
        <ThemeToggle />
      </div>
    </>
  );
};

export default Navigation;