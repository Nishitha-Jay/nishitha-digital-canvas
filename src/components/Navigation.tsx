import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Menu, X, Home, User, Code, Mail } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#', icon: Home },
    { name: 'Skills', href: '#skills', icon: User },
    { name: 'Projects', href: '#projects', icon: Code },
    { name: 'Contact', href: '#contact', icon: Mail },
  ];

  const scrollToSection = (href: string) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-xl bg-background/80' : 'bg-transparent'
      }`}>
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="text-2xl font-bold gradient-text cursor-pointer" onClick={() => scrollToSection('#')}>
              NJ
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(item.href)}
                  className="text-foreground/80 hover:text-foreground transition-colors duration-300 relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
              
              <Button 
                size="sm" 
                className="btn-gradient"
                onClick={() => scrollToSection('#contact')}
              >
                Let's Talk
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        <div className="absolute inset-0 bg-background/95 backdrop-blur-xl" />
        
        {/* Mobile Menu Content */}
        <div className="relative z-50 flex flex-col items-center justify-center h-full">
          <div className="glass-card p-8 max-w-sm w-full mx-4">
            <div className="space-y-6">
              {navItems.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={index}
                    onClick={() => scrollToSection(item.href)}
                    className="flex items-center w-full p-4 rounded-xl hover:bg-primary/10 transition-colors duration-300 text-left group"
                  >
                    <IconComponent className="h-5 w-5 mr-4 text-primary group-hover:text-primary-glow transition-colors duration-300" />
                    <span className="text-lg font-medium">{item.name}</span>
                  </button>
                );
              })}
              
              <div className="pt-4 border-t border-glass-border/30">
                <Button 
                  size="lg" 
                  className="btn-gradient w-full"
                  onClick={() => scrollToSection('#contact')}
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Let's Talk
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;