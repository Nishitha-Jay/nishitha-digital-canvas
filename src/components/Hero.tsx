import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { ShinyButton } from "@/components/ui/shiny-button";
import { FileText, Mail, Github, Linkedin } from 'lucide-react';
import heroBackground from '@/assets/hero-bg.jpg';
import Galaxy from './Galaxy';
import DecryptedText from '@/components/ui/decrypted-text';

const Hero = () => {

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Galaxy Background Animation - Contained to hero section */}
      <div className="absolute inset-0 z-0 [&>*]:pointer-events-auto">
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

      {/* Button interaction blocker - prevents galaxy interaction over buttons */}
      <div className="absolute inset-0 z-50 pointer-events-none">
        <div className="relative max-w-4xl mx-auto h-full flex items-center justify-center">
          <div className="text-center px-4">
            {/* Block galaxy interaction in CTA button area */}
            <div className="h-16 w-full max-w-lg mx-auto mb-8 pointer-events-auto bg-transparent" style={{ marginTop: 'calc(100vh * 0.6)' }} />
            {/* Block galaxy interaction in social button area */}
            <div className="h-16 w-48 mx-auto pointer-events-auto bg-transparent" />
          </div>
        </div>
      </div>
      
      {/* Static Background Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none z-0"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-primary/10 rounded-full blur-xl float animate-pulse" />
        <div className="absolute top-40 right-32 w-24 h-24 bg-secondary/10 rounded-full blur-lg float-delayed animate-pulse" />
        <div className="absolute bottom-32 left-1/4 w-16 h-16 bg-accent/10 rounded-full blur-md float animate-pulse" />
      </div>

      {/* Main Content */}
      <div className="relative z-[60] text-center px-4 max-w-4xl mx-auto pointer-events-auto">
        {/* Animated Name */}
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 tracking-tight font-sans">
          <DecryptedText
            text="Nishitha Jayawardana"
            animateOn="view"
            speed={60}
            maxIterations={15}
            sequential={true}
            revealDirection="start"
            className="text-foreground"
            encryptedClassName="text-foreground/30"
            parentClassName="block"
          />
        </h1>

        {/* Title */}
        <h2 className="text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-6 font-light">
          IT Undergraduate & Digital Innovator
        </h2>

        {/* Mission Statement */}
        <p className="text-lg md:text-xl text-foreground/80 mb-8 leading-relaxed text-balance max-w-2xl mx-auto">
          I help businesses embrace digital transformation through technology and modern web practices.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <ShinyButton 
            className="primary-variant min-w-[200px]"
            onClick={() => window.open('#', '_blank')}
          >
            <FileText className="mr-2 h-5 w-5" />
            View My Resume
          </ShinyButton>
          
          <ShinyButton 
            className="secondary-variant min-w-[200px]"
            onClick={() => scrollToSection('contact')}
          >
            <Mail className="mr-2 h-5 w-5" />
            Contact Me
          </ShinyButton>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6">
          <Button
            variant="ghost"
            size="icon"
            className="w-12 h-12 rounded-full bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-primary/10 hover:border-primary/50 hover:scale-110 transition-all duration-300 active:scale-95"
            onClick={() => window.open('https://github.com', '_blank')}
          >
            <Github className="h-6 w-6 text-foreground hover:text-primary transition-colors" />
            <span className="sr-only">GitHub</span>
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="w-12 h-12 rounded-full bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-primary/10 hover:border-primary/50 hover:scale-110 transition-all duration-300 active:scale-95"
            onClick={() => window.open('https://linkedin.com', '_blank')}
          >
            <Linkedin className="h-6 w-6 text-foreground hover:text-primary transition-colors" />
            <span className="sr-only">LinkedIn</span>
          </Button>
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