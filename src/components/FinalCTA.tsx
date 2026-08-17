import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { sound } from '../utils/audio';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FinalCTAProps {
  onOpenContact: () => void;
  setCursorVariant: (v: 'default' | 'link' | 'project' | 'drag' | 'sound', text?: string) => void;
}

const LINES: { text: string; cls: string; bleed: string }[] = [
  { text: 'LET\u2019S', cls: 'text-[#F7F5EF]', bleed: 'ml-[-4vw]' },
  { text: 'CREATE', cls: 'text-[#090909]', bleed: 'ml-[6vw]' },
  { text: 'SOMETHING', cls: 'text-[#F7F5EF]', bleed: 'ml-[-8vw]' },
  { text: 'UNFORGETTABLE.', cls: 'text-[#090909]', bleed: 'ml-[2vw]' },
];

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenContact, setCursorVariant }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Eagerly hide lines + UI (GSAP owns transforms — no inline styles)
      gsap.set('[data-cta-line]', { clipPath: 'inset(0% 0% 100% 0%)' });
      gsap.set('[data-cta-line-inner]', { yPercent: 115 });
      gsap.set('[data-cta-btn]', { opacity: 0, y: 34 });
      gsap.set('[data-cta-meta]', { opacity: 0 });
      gsap.set('[data-cta-tag], [data-cta-ribbon]', { opacity: 0 });

      if (reduced) {
        gsap.set('[data-cta-line], [data-cta-line-inner], [data-cta-btn], [data-cta-meta], [data-cta-tag], [data-cta-ribbon]', {
          opacity: 1,
          y: 0,
          yPercent: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
        });
        return;
      }

      const st: ScrollTrigger.Vars = {
        trigger: sectionRef.current,
        start: 'top 62%',
        toggleActions: 'play none none reverse',
      };

      gsap.utils.toArray<HTMLElement>('[data-cta-line]').forEach((line, i) => {
        const tl = gsap.timeline({ scrollTrigger: st });
        tl.to(line, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power4.inOut', immediateRender: false }, i * 0.14)
          .to(
            line.querySelector('[data-cta-line-inner]'),
            { yPercent: 0, duration: 1.0, ease: 'power4.out', immediateRender: false },
            i * 0.14
          );
      });

      gsap.to('[data-cta-tag]', { opacity: 1, y: 0, duration: 0.7, immediateRender: false, scrollTrigger: st });
      gsap.to('[data-cta-ribbon]', { opacity: 1, duration: 0.8, delay: 0.4, immediateRender: false, scrollTrigger: st });
      gsap.to('[data-cta-btn]', {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.7,
        immediateRender: false,
        scrollTrigger: st,
      });
      gsap.to('[data-cta-meta]', {
        opacity: 1,
        duration: 0.8,
        delay: 1.0,
        immediateRender: false,
        scrollTrigger: st,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Pointer spotlight that follows the cursor across the section
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      const xTo = gsap.quickTo(glowRef.current, 'x', { duration: 0.8, ease: 'power3.out' });
      const yTo = gsap.quickTo(glowRef.current, 'y', { duration: 0.8, ease: 'power3.out' });
      const move = (e: MouseEvent) => {
        const rect = sectionRef.current?.getBoundingClientRect();
        if (!rect) return;
        xTo(e.clientX - rect.left - rect.width / 2);
        yTo(e.clientY - rect.top - rect.height / 2);
      };
      sectionRef.current?.addEventListener('mousemove', move, { passive: true });
      return () => sectionRef.current?.removeEventListener('mousemove', move);
    });
    return () => ctx.revert();
  }, []);

  const scrollTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #8F0712 0%, #E50914 55%, #FF3B30 130%)',
      }}
    >
      {/* Vignette + atmos */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(90% 70% at 50% 45%, rgba(9,9,9,0.35) 0%, transparent 60%)' }}
      />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(120% 100% at 50% 100%, rgba(9,9,9,0.55) 0%, transparent 60%)' }} />

      {/* Cursor spotlight */}
      <div
        ref={glowRef}
        data-cta-glow
        className="absolute top-1/2 left-1/2 w-[70vw] max-w-[900px] h-[70vh] rounded-full blur-[120px] pointer-events-none opacity-0 transition-opacity duration-500"
        style={{ background: 'radial-gradient(circle, rgba(247,245,239,0.16) 0%, transparent 62%)' }}
      />
      <style>{`#cta:hover [data-cta-glow] { opacity: 1; }`}</style>

      <div className="relative min-h-[92svh] py-16 md:py-20 flex flex-col justify-center">
        {/* Corner meta */}
        <div className="absolute top-6 left-6 hidden md:flex items-center gap-2 text-[10px] font-mono-cyber tracking-[0.3em] text-[#090909]/60 uppercase">
          <span className="w-6 h-[2px] bg-[#090909]/50" />
          KAIRO — INTERACTIVE STUDIO
        </div>
        <button
          onClick={scrollTop}
          onMouseEnter={() => setCursorVariant('link', 'TOP')}
          onMouseLeave={() => setCursorVariant('default')}
          className="absolute top-6 right-6 hidden md:flex items-center gap-2 text-[10px] font-mono-cyber tracking-[0.3em] text-[#F7F5EF]/80 uppercase hover:text-[#F7F5EF] transition-colors duration-300"
        >
          BACK TO TOP
          <ArrowRight className="w-3.5 h-3.5 -rotate-90" />
        </button>

        {/* Section tag */}
        <div data-cta-tag className="mb-10 md:mb-14 flex items-center justify-center gap-3">
          <span className="w-8 h-[2px] bg-[#090909]/60" />
          <span className="text-[11px] font-mono-cyber font-bold tracking-[0.28em] text-[#090909]/70 uppercase">
            // 09 — FINAL TRANSMISSION
          </span>
          <span className="w-8 h-[2px] bg-[#090909]/60" />
        </div>

        {/* Bleeding oversized typography */}
        <div className="cta-spot-area text-center leading-[0.88] select-none">
          {LINES.map((line) => (
            <div key={line.text} data-cta-line className={line.bleed}>
              <span
                data-cta-line-inner
                className={`cta-type block font-display-giant whitespace-nowrap ${line.cls}`}
                style={{ textShadow: line.cls.includes('090909') ? '0 8px 40px rgba(0,0,0,0.35)' : 'none' }}
              >
                {line.text}
              </span>
            </div>
          ))}
        </div>

        {/* Action */}
        <div className="mt-10 md:mt-12 flex flex-col items-center gap-6">
          <button
            id="cta-start-project-btn"
            data-cta-btn
            onClick={() => {
              sound.playClick();
              onOpenContact();
            }}
            onMouseEnter={() => {
              sound.playHover();
              setCursorVariant('link', 'START');
            }}
            onMouseLeave={() => setCursorVariant('default')}
            className="group h-[58px] px-8 sm:px-10 bg-[#F7F5EF] text-[#8F0712] font-tech text-sm font-bold tracking-[0.22em] uppercase rounded-[3px] border border-white flex items-center gap-3 transition-all duration-200 hover:bg-[#090909] hover:text-[#F7F5EF] hover:shadow-[0_24px_70px_rgba(0,0,0,0.5)] shadow-[0_18px_50px_rgba(0,0,0,0.35)]"
          >
            <span>START A PROJECT</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-200" />
          </button>

          <p data-cta-meta className="text-[10px] md:text-[11px] font-mono-cyber tracking-[0.3em] text-white/85 uppercase">
            //Responding within 24 hours — direct founder inbox
          </p>
        </div>
      </div>

      {/* Credit ribbon marquee */}
      <div data-cta-ribbon className="relative border-t border-[#090909]/15 overflow-hidden">
        <div className="cta-marquee-track flex items-center whitespace-nowrap py-3.5">
          {[0, 1].map((k) => (
            <div key={k} aria-hidden={k === 1} className="flex items-center shrink-0">
              {Array.from({ length: 6 }).map((_, i) => (
                <span
                  key={i}
                  className="flex items-center text-[11px] md:text-xs font-mono-cyber tracking-[0.32em] text-[#090909]/70 uppercase"
                >
                  <span className="px-6">Let&apos;s work together</span>
                  <span className="text-base leading-none text-[#090909]/50">✦</span>
                  <span className="px-6 font-bold text-[#090909]">@DevWithNizam</span>
                  <span className="text-base leading-none text-[#090909]/50">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};