import { ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const Contact = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      className={`py-32 px-4 md:px-20 bg-background border-t border-border transition-all duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-24'
        }`}
      id="contact"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
        {/* Massive CTA */}
        <h2 className="text-[12vw] font-black leading-[0.85] tracking-tighter uppercase mb-6">
          <span className="block">READY TO</span>
          <span className="block text-primary italic pr-4">COLLABORATE?</span>
        </h2>

        <p className="text-xl font-medium tracking-widest text-muted-foreground uppercase mt-8 mb-20 max-w-2xl">
          Currently open for new opportunities. Let's build something exceptional together.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6">
          <a
            href="mailto:nishitha.jayawardana@example.com"
            className="group flex justify-between items-center bg-foreground text-background font-black tracking-tighter text-2xl md:text-4xl py-6 px-10 hover:bg-primary transition-colors duration-300 w-full md:w-auto"
          >
            SEND EMAIL
            <div className="bg-background text-foreground group-hover:text-primary rounded-full p-2 ml-8 transition-colors">
              <ArrowUpRight size={24} />
            </div>
          </a>

          <a
            href="https://calendly.com"
            target="_blank"
            rel="noreferrer"
            className="group flex justify-between items-center bg-card text-foreground font-black tracking-tighter text-2xl md:text-4xl py-6 px-10 hover:bg-border transition-colors duration-300 w-full md:w-auto border border-border"
          >
            BOOK CALL
            <div className="bg-foreground text-background rounded-full p-2 ml-8 transition-colors">
              <ArrowUpRight size={24} />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;