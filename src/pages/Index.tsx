import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import ScrollToTop from '@/components/ScrollToTop';

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            Built with 💜 by Nishitha Jayawardana • {new Date().getFullYear()}
          </p>
          <p className="text-sm text-muted-foreground/70 mt-2">
            Crafted with React, TypeScript, and Tailwind CSS
          </p>
        </div>
      </footer>

      <ScrollToTop />
    </div>
  );
};

export default Index;
