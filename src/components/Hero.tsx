import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { FileText, Mail, Github, Linkedin } from 'lucide-react';
import heroBackground from '@/assets/hero-bg.jpg';
import Galaxy from './Galaxy';

const Hero = () => {
  const [text, setText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullText = "Nishitha Jayawardana";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowCursor(false), 1000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Galaxy Background Animation - Fixed positioning and pointer events */}
      <div className="fixed inset-0 z-0 pointer-events-auto">
        <Galaxy 
          mouseRepulsion={true}
          mouseInteraction={true}
          density={1.2}
          glowIntensity={0.4}
          saturation={0.6}
          hueShift={260}
          transparent={true}
          rotationSpeed={0.05}
          twinkleIntensity={0.4}
        />
      </div>
      
      {/* Static Background Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-primary/10 rounded-full blur-xl float animate-pulse" />
        <div className="absolute top-40 right-32 w-24 h-24 bg-secondary/10 rounded-full blur-lg float-delayed animate-pulse" />
        <div className="absolute bottom-32 left-1/4 w-16 h-16 bg-accent/10 rounded-full blur-md float animate-pulse" />
      </div>

      {/* Main Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto pointer-events-auto">
        {/* Glass Card Container */}
        <div className="glass-card p-8 md:p-12 max-w-3xl mx-auto animate-fade-up">
          {/* Animated Name */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
            <span className="gradient-text">
              {text}
              {showCursor && <span className="animate-pulse">|</span>}
            </span>
          </h1>

          {/* Title */}
          <h2 className="text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-6 font-light">
            IT Undergraduate & Digital Innovator
          </h2>

          {/* Mission Statement */}
          <p className="text-lg md:text-xl text-foreground/80 mb-8 leading-relaxed text-balance">
            I help businesses embrace digital transformation through technology and modern web practices.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button 
              size="lg" 
              className="btn-gradient text-lg px-8 py-4 min-w-[200px]"
              onClick={() => window.open('#', '_blank')}
            >
              <FileText className="mr-2 h-5 w-5" />
              View My Resume
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="btn-glass text-lg px-8 py-4 min-w-[200px]"
              onClick={() => scrollToSection('contact')}
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact Me
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6">
            <Button
              variant="ghost"
              size="icon"
              className="w-12 h-12 rounded-full hover:bg-primary/10 hover:scale-110 transition-all duration-300"
              onClick={() => window.open('https://github.com', '_blank')}
            >
              <Github className="h-6 w-6" />
              <span className="sr-only">GitHub</span>
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="w-12 h-12 rounded-full hover:bg-primary/10 hover:scale-110 transition-all duration-300"
              onClick={() => window.open('https://linkedin.com', '_blank')}
            >
              <Linkedin className="h-6 w-6" />
              <span className="sr-only">LinkedIn</span>
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;