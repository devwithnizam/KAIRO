import React, { useEffect, useRef } from 'react';
import { STATS } from '../data/portfolioData';
import { sound } from '../utils/audio';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  setCursorVariant: (v: 'default' | 'link' | 'project' | 'drag' | 'sound', text?: string) => void;
}

const LINES = ['BUILT FOR THE', 'NEXT DIGITAL', 'GENERATION.'];

export const AboutSection: React.FC<AboutSectionProps> = ({ setCursorVariant }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduced) {
        gsap.set('[data-about-line-inner], [data-about-stat], [data-about-body]', { opacity: 1, y: 0 });
        return;
      }

      const mm = gsap.matchMedia();

      // Eagerly hide lines (GSAP owns transforms — no inline styles)
      gsap.set('[data-about-line-inner]', { yPercent: 118 });
      gsap.set('[data-about-line]', { clipPath: 'inset(0% 100% 0% 0%)' });

      // Headline: each line reveals with clip-path + yPercent
      gsap.utils.toArray<HTMLElement>('[data-about-line]').forEach((line, i) => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: '[data-about-headline]',
              start: 'top 72%',
              once: true,
            },
          })
          .to(
            line.querySelector('[data-about-line-inner]'),
            { yPercent: 0, duration: 1.05, ease: 'power4.out', immediateRender: false },
            i * 0.12
          )
          .to(
            line,
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.0, ease: 'power3.inOut', immediateRender: false },
            i * 0.12
          );
      });

      // Body paragraph
      gsap.fromTo(
        '[data-about-body]',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-about-body]', start: 'top 85%', once: true },
        }
      );

      // Number counters
      gsap.utils.toArray<HTMLElement>('[data-counter]').forEach((el) => {
        const target = Number(el.dataset.counterValue || '0');
        const targetEl = el.querySelector('[data-counter-value]');
        if (!targetEl) return;

        gsap.fromTo(
          targetEl,
          { textContent: 0 },
          {
            textContent: target,
            duration: 1.6,
            ease: 'power2.out',
            snap: { textContent: 1 },
            onUpdate: () => {
              const v = Number(targetEl.textContent);
              targetEl.textContent = String(v).padStart(target >= 100 ? 3 : 2, '0');
            },
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
        gsap.fromTo(
          el,
          { opacity: 0, y: 44 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: 0.2,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
      });

      // Giant background watermark drift
      mm.add('(min-width: 768px)', () => {
        gsap.to('[data-about-watermark]', {
          xPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 md:py-44 bg-[#0b0b0b] overflow-hidden"
    >
      {/* Red atmosphere accents */}
      <div className="absolute -top-40 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#8F0712]/25 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-8%] w-[460px] h-[460px] rounded-full bg-[#E50914]/15 blur-[140px] pointer-events-none" />

      {/* Giant outline watermark */}
      <div
        data-about-watermark
        className="absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-outline opacity-[0.07] font-display-giant text-[clamp(4rem,18vw,16rem)] pointer-events-none select-none"
      >
        IDENTITY_02
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 relative z-10">
        {/* Section tag */}
        <div data-section-tag className="flex items-center gap-3 mb-12">
          <span className="w-8 h-[2px] bg-[#E50914]" />
          <span className="text-[11px] font-mono-cyber font-bold tracking-[0.28em] text-[#E50914] uppercase">
            // 02 — IDENTITY
          </span>
        </div>

        {/* Giant headline */}
        <div data-about-headline className="mb-14 md:mb-20">
          {LINES.map((line, i) => (
            <div key={line} data-about-line className="block overflow-hidden">
              <h2
                data-about-line-inner
                className={`font-display-giant text-[clamp(2.8rem,10vw,9rem)] whitespace-nowrap ${
                  i === 1 ? 'text-[#E50914] text-glow-red' : 'text-[#F7F5EF]'
                } ${i === 1 ? 'ml-[8vw]' : ''}`}
              >
                {line}
              </h2>
            </div>
          ))}
        </div>

        {/* Editorial paragraph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-24 md:mb-32">
          <div className="lg:col-span-6 lg:col-start-7">
            <p
              data-about-body
              className="text-base md:text-lg font-tech font-medium text-[#D7D2CC] leading-relaxed"
            >
              I'm KAIRO — a digital designer and creative developer building high-impact
              interactive worlds at the intersection of editorial design, motion and code.
              Every project is engineered like a film set: typography as scenery, scroll as
              camera, and the cursor as the lead actor.
            </p>
          </div>
        </div>

        {/* Oversized counters */}
        <div className="flex flex-col md:flex-row border-t border-white/10">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              data-counter
              data-counter-value={stat.value}
              className={`flex-1 py-10 md:py-14 ${i > 0 ? 'md:border-l border-white/10 md:pl-10' : ''} ${i < STATS.length - 1 ? 'md:pr-10' : ''} flex flex-col justify-between min-h-[180px] md:min-h-[220px] opacity-0`}
            >
              <div className="flex items-baseline gap-1">
                <span
                  data-counter-value
                  className="font-display-giant text-[clamp(3.6rem,8vw,7rem)] text-[#F7F5EF]"
                >
                  00
                </span>
                <span data-counter-suffix className="font-display-giant text-[clamp(2rem,4vw,3.4rem)] text-[#E50914]">
                  {stat.suffix}
                </span>
              </div>
              <p
                className="mt-6 text-xs font-tech font-bold tracking-[0.3em] text-[#D7D2CC]"
                onMouseEnter={() => {
                  sound.playHover();
                  setCursorVariant('link', stat.label);
                }}
                onMouseLeave={() => setCursorVariant('default')}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};