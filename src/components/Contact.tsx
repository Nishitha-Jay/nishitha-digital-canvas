import { useRef, useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Company: ${formData.company || 'N/A'}\n\n` +
      `Message:\n${formData.message}`
    );
    window.location.href = `mailto:hello@nishitha.dev?subject=${subject}&body=${body}`;
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        full: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduced } = context.conditions!;

        // === 1. Heading letter-by-letter scroll reveal — no blur, transform-only ===
        const headerChars = gsap.utils.toArray<HTMLSpanElement>('.contact-char');
        gsap.fromTo(headerChars,
          { autoAlpha: 0, yPercent: 80, scale: 0.8 },
          {
            autoAlpha: 1,
            yPercent: 0,
            scale: 1,
            stagger: 0.04,
            duration: reduced ? 0 : undefined,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              end: 'top 35%',
              scrub: reduced ? false : 1,
            }
          }
        );

        // === 2. Subtitle slide up with overshoot ===
        if (subtitleRef.current) {
          gsap.fromTo(subtitleRef.current,
            { autoAlpha: 0, yPercent: 25 },
            {
              autoAlpha: 1,
              yPercent: 0,
              duration: reduced ? 0 : 1,
              ease: 'back.out(1.4)',
              scrollTrigger: {
                trigger: subtitleRef.current,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              }
            }
          );
        }

        // === 3. Book Call button slide-in ===
        gsap.fromTo('.contact-book-btn',
          { autoAlpha: 0, xPercent: -8, scale: 0.95 },
          {
            autoAlpha: 1,
            xPercent: 0,
            scale: 1,
            duration: reduced ? 0 : 0.8,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: '.contact-book-btn',
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            }
          }
        );

        // === 4. Form card — 3D perspective tilt entrance ===
        if (formCardRef.current) {
          gsap.fromTo(formCardRef.current,
            { autoAlpha: 0, yPercent: 8, scale: 0.95, rotationX: 5 },
            {
              autoAlpha: 1,
              yPercent: 0,
              scale: 1,
              rotationX: 0,
              duration: reduced ? 0 : 1.2,
              ease: 'back.out(1.4)',
              scrollTrigger: {
                trigger: formCardRef.current,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              }
            }
          );
        }

        // === 5. Form input rows staggered reveal — back.out cascade ===
        const formRows = gsap.utils.toArray<HTMLElement>('.contact-form-row');
        gsap.fromTo(formRows,
          { autoAlpha: 0, xPercent: 5 },
          {
            autoAlpha: 1,
            xPercent: 0,
            stagger: { each: 0.12, from: "start" },
            duration: reduced ? 0 : 0.8,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: formCardRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            }
          }
        );

        // === 6. Submit button — elastic bounce-in ===
        gsap.fromTo('.contact-submit-btn',
          { autoAlpha: 0, yPercent: 30, scale: 0.9 },
          {
            autoAlpha: 1,
            yPercent: 0,
            scale: 1,
            duration: reduced ? 0 : 0.9,
            ease: 'elastic.out(1, 0.4)',
            scrollTrigger: {
              trigger: '.contact-submit-btn',
              start: 'top 95%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      }
    );
  }, { scope: sectionRef });

  // Split text into animated characters
  const renderChars = (text: string, prefix: string) =>
    text.split('').map((char, i) => (
      <span
        key={`${prefix}-${i}`}
        className="contact-char inline-block invisible will-change-transform"
        style={{ perspective: '600px' }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-40 px-6 md:px-20 bg-background border-t border-border"
      id="contact"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

        {/* ── Left Column: Massive CTA & Info ── */}
        <div className="flex flex-col text-left">
          <h2
            ref={headerRef}
            className="text-[12vw] lg:text-[7vw] font-black leading-[0.85] tracking-tighter uppercase mb-6"
          >
            <span className="block">
              {renderChars('READY TO', 'r')}
            </span>
            <span className="block text-primary italic pr-4">
              {renderChars('WORK?', 'c')}
            </span>
          </h2>

          <p
            ref={subtitleRef}
            className="text-lg md:text-xl font-medium tracking-widest text-muted-foreground uppercase mt-8 mb-16 max-w-xl invisible will-change-transform"
          >
            Currently open for new opportunities. Let's build something exceptional together.
          </p>

          {/* Book Call Button — shutter style */}
          <a
            href="https://calendly.com"
            target="_blank"
            rel="noreferrer"
            className="contact-book-btn shutter-vertical group relative overflow-hidden flex items-center gap-6 w-fit py-5 px-10 border border-foreground/50 hover:border-transparent rounded-full font-black tracking-tighter text-xl md:text-2xl uppercase cursor-pointer transition-all duration-500 active:scale-[0.96] invisible will-change-transform"
          >
            <span className="relative z-[1] transition-colors duration-500 group-hover:text-background">
              BOOK A CALL
            </span>
            <span className="relative z-[1] flex items-center justify-center w-10 h-10 rounded-full bg-foreground text-background transition-all duration-500 group-hover:bg-background group-hover:text-primary group-hover:rotate-[-35deg] group-hover:scale-110">
              <ArrowUpRight size={20} />
            </span>
          </a>
        </div>

        {/* ── Right Column: Interactive Form ── */}
        <div
          ref={formCardRef}
          className="flex flex-col w-full bg-foreground/[0.06] p-8 md:p-12 rounded-3xl border border-foreground/15 backdrop-blur-md shadow-[0_8px_60px_-12px_rgba(var(--primary-rgb,120,120,255),0.15)] invisible will-change-transform"
          style={{ perspective: '800px' }}
        >
          <h3 className="contact-form-row text-2xl font-black uppercase tracking-widest mb-10 text-foreground invisible">
            Leave a message
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-8 w-full">

            {/* Name Input */}
            <div className="contact-form-row relative group w-full invisible">
              <input
                type="text"
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="peer w-full bg-transparent border-b border-muted-foreground/30 py-4 text-foreground text-lg focus:outline-none focus:border-primary transition-colors placeholder-transparent"
                placeholder="Your Name"
              />
              <label
                htmlFor="contact-name"
                className="absolute left-0 top-4 text-muted-foreground transition-all duration-300 -translate-y-8 text-xs font-bold tracking-widest uppercase peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-base peer-placeholder-shown:font-medium peer-focus:-translate-y-8 peer-focus:text-xs peer-focus:font-bold peer-focus:text-primary pointer-events-none"
              >
                Your Name
              </label>
              {/* Animated underline */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary transition-all duration-500 peer-focus:w-full" />
            </div>

            {/* Email Input */}
            <div className="contact-form-row relative group w-full invisible">
              <input
                type="email"
                id="contact-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="peer w-full bg-transparent border-b border-muted-foreground/30 py-4 text-foreground text-lg focus:outline-none focus:border-primary transition-colors placeholder-transparent"
                placeholder="Email Address"
              />
              <label
                htmlFor="contact-email"
                className="absolute left-0 top-4 text-muted-foreground transition-all duration-300 -translate-y-8 text-xs font-bold tracking-widest uppercase peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-base peer-placeholder-shown:font-medium peer-focus:-translate-y-8 peer-focus:text-xs peer-focus:font-bold peer-focus:text-primary pointer-events-none"
              >
                Email Address
              </label>
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary transition-all duration-500 peer-focus:w-full" />
            </div>

            {/* Company Input Optional */}
            <div className="contact-form-row relative group w-full invisible">
              <input
                type="text"
                id="contact-company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="peer w-full bg-transparent border-b border-muted-foreground/30 py-4 text-foreground text-lg focus:outline-none focus:border-primary transition-colors placeholder-transparent"
                placeholder="Company (Optional)"
              />
              <label
                htmlFor="contact-company"
                className="absolute left-0 top-4 text-muted-foreground transition-all duration-300 -translate-y-8 text-xs font-bold tracking-widest uppercase peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-base peer-placeholder-shown:font-medium peer-focus:-translate-y-8 peer-focus:text-xs peer-focus:font-bold peer-focus:text-primary pointer-events-none"
              >
                Company (Optional)
              </label>
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary transition-all duration-500 peer-focus:w-full" />
            </div>

            {/* Message Textarea */}
            <div className="contact-form-row relative group w-full mt-4 invisible">
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="peer w-full bg-transparent border-b border-muted-foreground/30 py-4 text-foreground text-lg focus:outline-none focus:border-primary transition-colors placeholder-transparent resize-none"
                placeholder="Tell me about your project..."
              ></textarea>
              <label
                htmlFor="contact-message"
                className="absolute left-0 top-4 text-muted-foreground transition-all duration-300 -translate-y-8 text-xs font-bold tracking-widest uppercase peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-base peer-placeholder-shown:font-medium peer-focus:-translate-y-8 peer-focus:text-xs peer-focus:font-bold peer-focus:text-primary pointer-events-none"
              >
                Tell me about your project...
              </label>
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary transition-all duration-500 peer-focus:w-full" />
            </div>

            {/* Submit Button — shutter style */}
            <button
              type="submit"
              className="contact-submit-btn shutter-vertical group relative overflow-hidden mt-6 flex justify-center items-center gap-4 py-5 px-8 border border-foreground/50 hover:border-transparent rounded-full font-black tracking-widest uppercase text-lg md:text-xl cursor-pointer transition-all duration-500 active:scale-[0.96] w-full invisible"
            >
              <span className="relative z-[1] transition-colors duration-500 group-hover:text-background">
                Send Message
              </span>
              <Send
                size={20}
                className="relative z-[1] transition-all duration-500 group-hover:text-background group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>

          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;