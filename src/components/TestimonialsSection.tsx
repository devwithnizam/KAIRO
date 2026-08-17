import React, { useEffect, useRef, useState } from 'react';
import { TESTIMONIALS } from '../data/portfolioData';
import { sound } from '../utils/audio';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TestimonialsSectionProps {
  setCursorVariant: (v: 'default' | 'link' | 'project' | 'drag' | 'sound', text?: string) => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ setCursorVariant }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const words = current.quote.split(' ');

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Eagerly hide words + meta (GSAP owns transforms — no inline styles)
      gsap.set('[data-qword]', { yPercent: 120 });
      gsap.set('[data-quote-meta]', { opacity: 0, y: 20 });

      if (reduced) {
        gsap.set('[data-qword], [data-quote-meta]', { yPercent: 0, y: 0, opacity: 1 });
        return;
      }

      const runQuoteReveal = () => {
        gsap.to('[data-qword]', {
          yPercent: 0,
          duration: 0.8,
          ease: 'power4.out',
          stagger: 0.045,
          delay: 0.15,
          immediateRender: false,
        });
        gsap.to(
          '[data-quote-meta]',
          { opacity: 1, y: 0, duration: 0.7, delay: words.length * 0.045 + 0.3, ease: 'power3.out', immediateRender: false }
        );
      };

      runQuoteReveal();

      const scrollT = ScrollTrigger.create({
        trigger: quoteRef.current,
        start: 'top 80%',
        once: true,
        onEnter: runQuoteReveal,
      });

      return () => scrollT.kill();
    }, sectionRef);

    return () => ctx.revert();
  }, [activeIndex]); // re-run when testimonial changes

  const select = (i: number) => {
    sound.playClick();
    setActiveIndex(i);
  };

  return (
    <section id="testimonials" ref={sectionRef} className="relative py-32 md:py-44 bg-[#0b0b0b] overflow-hidden">
      {/* Atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[60vh] rounded-full blur-[160px] pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(143,7,18,0.35) 0%, transparent 70%)' }} />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 relative z-10">
        {/* Tag */}
        <div data-section-tag className="flex items-center gap-3 mb-12">
          <span className="w-8 h-[2px] bg-[#E50914]" />
          <span className="text-[11px] font-mono-cyber font-bold tracking-[0.28em] text-[#E50914] uppercase">
            // 07 — TRANSMISSIONS
          </span>
        </div>

        {/* Giant quote mark */}
        <span className="font-display-giant text-[clamp(6rem,16vw,14rem)] leading-none text-[#E50914]/15 select-none block -mb-8 md:-mb-14">
          “
        </span>

        {/* Word-by-word oversized quote */}
        <div ref={quoteRef} className="max-w-5xl">
          <blockquote className="font-display-giant text-[clamp(1.7rem,4.6vw,3.9rem)] text-[#F7F5EF] leading-[1.15]">
            {words.map((word, i) => (
              <span key={`${activeIndex}-${i}`} className="word-wrap" data-qword>
                <span className="word-inner">
                  {word}
                  {i < words.length - 1 ? '\u00A0' : ''}
                </span>
              </span>
            ))}
          </blockquote>
        </div>

        {/* Attribution */}
        <div data-quote-meta className="opacity-0 mt-10 flex flex-col md:flex-row md:items-center justify-between gap-8 border-t border-white/10 pt-8">
          <div className="flex items-center gap-5">
            <img
              src={current.avatar}
              alt={current.author}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-14 h-14 rounded-full object-cover border-2 border-[#E50914] shadow-[0_0_16px_rgba(229,9,20,0.5)]"
            />
            <div>
              <h4 className="font-syne text-lg font-bold uppercase text-white tracking-wide">
                {current.author}
              </h4>
              <p className="text-xs md:text-sm font-tech text-[#D7D2CC]/80">
                {current.role} — <span className="text-[#E50914] font-semibold">{current.company}</span>
              </p>
            </div>
          </div>

          {/* Avatar row */}
          <div className="flex items-center -space-x-3">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                onClick={() => select(i)}
                onMouseEnter={() => {
                  sound.playHover();
                  setCursorVariant('link', t.author.split(' ')[0]);
                }}
                onMouseLeave={() => setCursorVariant('default')}
                aria-label={`Quote from ${t.author}`}
                className={`relative rounded-full transition-all duration-300 ${
                  activeIndex === i
                    ? 'ring-2 ring-[#E50914] ring-offset-2 ring-offset-[#0b0b0b] z-10 scale-110'
                    : 'opacity-60 hover:opacity-100 hover:z-10'
                }`}
              >
                <img
                  src={t.avatar}
                  alt={t.author}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#090909]"
                />
              </button>
            ))}
            <span className="ml-5 text-[10px] font-mono-cyber tracking-[0.25em] text-[#D7D2CC]/50 uppercase">
              {activeIndex + 1} / {TESTIMONIALS.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};