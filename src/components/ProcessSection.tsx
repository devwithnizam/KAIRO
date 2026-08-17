import React, { useEffect, useRef } from 'react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { sound } from '../utils/audio';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  setCursorVariant: (v: 'default' | 'link' | 'project' | 'drag' | 'sound', text?: string) => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ setCursorVariant }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduced) {
        gsap.set('[data-process-line], [data-step], [data-process-headline]', { opacity: 1, scaleY: 1 });
        return;
      }

      // Headline reveal
      gsap.fromTo(
        '[data-process-headline]',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-process-headline]', start: 'top 82%', once: true },
        }
      );

      // Timeline line grows as user scrolls through steps
      const line = lineRef.current;
      const steps = gsap.utils.toArray<HTMLElement>('[data-step]');

      steps.forEach((step, i) => {
        // Active/inactive state driven by scroll
        gsap.timeline({
          scrollTrigger: {
            trigger: step,
            start: 'top 68%',
            end: 'bottom 45%',
            toggleActions: 'play reverse play reverse',
            onEnter: () => setStepActive(step, true),
            onLeaveBack: () => setStepActive(step, false),
            onLeave: () => setStepActive(step, false),
          },
        });

        // Number brightens when entering
        gsap.fromTo(
          step.querySelector('[data-step-number]'),
          { color: 'rgba(247,245,239,0.22)' },
          {
            color: '#E50914',
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 68%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );

        // Title slides horizontally from the left, desc fades in
        gsap.fromTo(
          step.querySelector('[data-step-title]'),
          { x: -60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
        gsap.fromTo(
          step.querySelector('[data-step-desc]'),
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.2,
            scrollTrigger: {
              trigger: step,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // The rail grows: scaleY from 0 to 1 across the whole step list
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-process-list]',
            start: 'top 72%',
            end: 'bottom 55%',
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const setStepActive = (step: HTMLElement, active: boolean) => {
    const title = step.querySelector('[data-step-title]');
    const desc = step.querySelector('[data-step-desc]');
    const meta = step.querySelector('[data-step-meta]');
    if (title) gsap.to(title, { opacity: active ? 1 : 0.35, x: active ? 0 : -8, duration: 0.4 });
    if (desc) gsap.to(desc, { opacity: active ? 1 : 0.25, duration: 0.4 });
    if (meta) gsap.to(meta, { opacity: active ? 1 : 0.3, duration: 0.4 });
  };

  return (
    <section id="process" ref={sectionRef} className="relative py-32 md:py-44 bg-[#090909] overflow-hidden">
      {/* Red accents */}
      <div className="absolute top-1/4 right-[-10%] w-[420px] h-[420px] rounded-full bg-[#8F0712]/20 blur-[140px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 relative z-10">
        {/* Tag */}
        <div data-section-tag className="flex items-center gap-3 mb-8">
          <span className="w-8 h-[2px] bg-[#E50914]" />
          <span className="text-[11px] font-mono-cyber font-bold tracking-[0.28em] text-[#E50914] uppercase">
            // 06 — PROCESS
          </span>
        </div>

        {/* Heading */}
        <div data-process-headline className="mb-20 md:mb-28">
          <h2 className="font-display-giant text-[clamp(2.8rem,10vw,9rem)] text-[#F7F5EF]">
            HOW I <span className="text-[#E50914] text-glow-red">WORK.</span>
          </h2>
        </div>

        {/* Vertical timeline */}
        <div data-process-list className="relative pl-10 md:pl-16">
          {/* Rail */}
          <div className="absolute left-0 md:left-4 top-0 bottom-0 w-px bg-white/10">
            <div
              ref={lineRef}
              data-process-line
              className="absolute inset-0 origin-top bg-gradient-to-b from-[#E50914] via-[#E50914] to-[#FF3B30]"
              style={{ transform: 'scaleY(0)' }}
            />
          </div>

          <div className="space-y-16 md:space-y-20">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                data-step
                onMouseEnter={() => {
                  sound.playHover();
                  setCursorVariant('link', step.title.split(' ')[0]);
                }}
                onMouseLeave={() => setCursorVariant('default')}
                className="relative group"
              >
                {/* Node */}
                <span
                  data-step-node
                  className="absolute -left-[41px] md:-left-[53px] top-1 w-3.5 h-3.5 rounded-full border-2 border-[#E50914] bg-[#090909] transition-all duration-300 group-hover:shadow-[0_0_12px_#FF3B30]"
                />

                {/* Meta line */}
                <div data-step-meta className="flex items-center gap-3 mb-2">
                  <span data-step-number className="font-display-giant text-5xl md:text-7xl leading-none" style={{ color: 'rgba(247,245,239,0.22)' }}>
                    {step.number}
                  </span>
                  <span className="text-[10px] font-mono-cyber tracking-[0.25em] text-[#D7D2CC]/60 uppercase">
                    {step.phase} — {step.duration}
                  </span>
                </div>

                {/* Title */}
                <h3 data-step-title className="font-display-giant text-[clamp(1.9rem,5.5vw,4.2rem)] text-[#F7F5EF] group-hover:translate-x-2 transition-transform duration-300" style={{ opacity: 0.35 }}>
                  {step.title}
                </h3>

                {/* Description */}
                <p data-step-desc className="mt-2 max-w-lg text-sm md:text-[15px] font-tech text-[#D7D2CC]/75 leading-relaxed" style={{ opacity: 0.25 }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};