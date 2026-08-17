import React, { useEffect, useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { HERO_CHARACTER_IMAGE } from '../data/portfolioData';
import { sound } from '../utils/audio';
import gsap from 'gsap';

interface HeroSectionProps {
  onExploreClick: () => void;
  onOpenContact: () => void;
  setCursorVariant: (v: 'default' | 'link' | 'project' | 'drag' | 'sound', text?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onOpenContact,
  setCursorVariant,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const typeLayerRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);
  const loadStarted = useRef(false);

  // Mouse parallax: character against cursor, type at a different speed
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;

    if (!isDesktop || reduced) return;

    const charX = gsap.quickTo(characterRef.current, 'x', { duration: 0.9, ease: 'power3.out' });
    const charY = gsap.quickTo(characterRef.current, 'y', { duration: 0.9, ease: 'power3.out' });
    const typeX = gsap.quickTo(typeLayerRef.current, 'x', { duration: 1.3, ease: 'power3.out' });
    const typeY = gsap.quickTo(typeLayerRef.current, 'y', { duration: 1.3, ease: 'power3.out' });
    const glowX = gsap.quickTo(glowRef.current, 'x', { duration: 1.6, ease: 'power3.out' });
    const glowY = gsap.quickTo(glowRef.current, 'y', { duration: 1.6, ease: 'power3.out' });
    const decoX = gsap.quickTo(decorRef.current, 'x', { duration: 2, ease: 'power3.out' });
    const decoY = gsap.quickTo(decorRef.current, 'y', { duration: 2, ease: 'power3.out' });

    let scale = 1;
    const handleMouse = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      charX(nx * -22 * scale);
      charY(ny * -16 * scale);
      typeX(nx * 14 * scale);
      typeY(ny * 10 * scale);
      glowX(nx * -34 * scale);
      glowY(ny * -26 * scale);
      decoX(nx * 8 * scale);
      decoY(ny * 6 * scale);
    };

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      window.addEventListener('mousemove', handleMouse, { passive: true });
      return () => window.removeEventListener('mousemove', handleMouse);
    });

    return () => {
      mm.revert();
      scale = 0;
    };
  }, []);

  // Load timeline: bg fade, type clip-path reveal, character rise, UI sequence, camera push
  useEffect(() => {
    // Guard: React 19 StrictMode mounts effects twice — build the timeline once only.
    if (loadStarted.current) return;
    loadStarted.current = true;

    const gsapCtx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduced) {
        gsap.set('[data-hero-type-line-inner], [data-hero-type-line], [data-hero-char], [data-hero-ui]', {
          opacity: 1,
        });
        gsap.set('[data-hero-type-line]', { clipPath: 'inset(0% 0% 0% 0%)' });
        return;
      }

      const tl = gsap.timeline({ delay: 0.15 });

      tweenInners();
      tweenClipLines();

      function tweenInners() {
        const el = gsap.utils.toArray<HTMLElement>('[data-hero-type-line-inner]');
        el.forEach((target, i) => {
          const start = 0.25 + i * 0.14;
          tl.set(target, { yPercent: 115 }, start).to(target, { yPercent: 0, duration: 1.1, ease: 'power4.out' }, start);
        });
      }

      function tweenClipLines() {
        const el = gsap.utils.toArray<HTMLElement>('[data-hero-type-line]');
        el.forEach((target, i) => {
          const start = 0.25 + i * 0.14;
          tl.set(target, { clipPath: 'inset(0% 0% 100% 0%)' }, start).to(
            target,
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power4.inOut' },
            start
          );
        });
      }

      tl.set('[data-hero-bg]', { opacity: 0 }, 0)
        .to('[data-hero-bg]', { opacity: 1, duration: 1.1, ease: 'power2.inOut' }, 0)
        .fromTo(
          sectionRef.current,
          { scale: 1.06, filter: 'blur(6px)' },
          { scale: 1, filter: 'blur(0px)', duration: 1.9, ease: 'power3.out' },
          0
        )
        .fromTo(
          '[data-hero-char]',
          { y: 100, opacity: 0, filter: 'blur(10px)' },
          { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power4.out' },
          0.55
        )
        .fromTo(
          '[data-hero-char]',
          { scale: 1.06 },
          { scale: 1, duration: 1.4, ease: 'power3.out' },
          0.55
        );

      gsap.utils.toArray<HTMLElement>('[data-hero-ui]').forEach((el, i) => {
        tl.fromTo(
          el,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          1.0 + i * 0.09
        );
      });

      // Ambient float for character + particles
      gsap.to('[data-hero-char]', {
        y: '+=10',
        duration: 3.6,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        delay: 2.2,
      });

      gsap.utils.toArray<HTMLElement>('[data-particle]').forEach((p, i) => {
        gsap.to(p, {
          y: `+=${20 + (i % 4) * 14}`,
          x: `+=${(i % 3) * 10 - 10}`,
          opacity: 0.25 + ((i * 7) % 5) * 0.12,
          duration: 3 + (i % 5) * 1.1,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
          delay: i * 0.22,
        });
      });
    }, sectionRef);

    // NOTE: intentionally no cleanup — React StrictMode would revert/restart these
    // page-load tweens on the double mount. The hero lives for the whole page session.
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-[#090909]"
    >
      {/* LAYER 0 — Deep red cinematic background (fades in from black) */}
      <div data-hero-bg className="absolute inset-0 opacity-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 90% at 50% 42%, #8F0712 0%, #42040A 52%, #090909 100%)',
          }}
        />
        {/* Radial crimson core */}
        <div
          ref={glowRef}
          className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] max-w-[1100px] h-[70vh] rounded-full blur-[130px] opacity-80"
          style={{ background: 'radial-gradient(circle, #E50914 0%, rgba(229,9,20,0.45) 45%, transparent 72%)' }}
        />
        {/* Faint geometric pattern */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, #000 55%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, #000 55%, transparent 100%)',
          }}
        />
        {/* Vignette */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(9,9,9,0.75) 100%)' }} />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            data-particle
            className="absolute rounded-full"
            style={{
              width: i % 3 === 0 ? 3 : 2,
              height: i % 3 === 0 ? 3 : 2,
              background: i % 4 === 0 ? '#F7F5EF' : '#FF3B30',
              boxShadow: i % 4 === 0 ? '0 0 6px rgba(247,245,239,0.9)' : '0 0 8px rgba(255,59,48,0.9)',
              left: `${8 + ((i * 13) % 84)}%`,
              top: `${12 + ((i * 29) % 60)}%`,
              opacity: 0,
            }}
          />
        ))}
      </div>

      {/* LAYER 1 — Enormous stacked typography (behind subject) */}
      <div
        ref={typeLayerRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <div className="relative text-center w-full leading-none">
          <div className="text-[clamp(3.4rem,13.5vw,13rem)] font-display-giant text-[#F7F5EF] tracking-[0.01em] -ml-[6vw]">
            <span data-hero-type-line className="block overflow-hidden" style={{ clipPath: 'inset(0% 0% 100% 0%)' }}>
              <span data-hero-type-line-inner className="block will-change-transform">
                WELCOME
              </span>
            </span>
          </div>
          <div className="text-[clamp(1.6rem,6vw,5.2rem)] font-tech font-bold tracking-[0.5em] text-[#E50914] text-glow-red mt-2 md:mt-4 ml-[4vw]">
            <span data-hero-type-line className="block overflow-hidden" style={{ clipPath: 'inset(0% 0% 100% 0%)' }}>
              <span data-hero-type-line-inner className="block will-change-transform">
                TO&nbsp;THE
              </span>
            </span>
          </div>
          <div className="text-[clamp(3.4rem,13.5vw,13rem)] font-display-giant text-[#F7F5EF] ml-[7vw]">
            <span data-hero-type-line className="block overflow-hidden" style={{ clipPath: 'inset(0% 0% 100% 0%)' }}>
              <span data-hero-type-line-inner className="block will-change-transform">
                FUTURE
              </span>
            </span>
          </div>
          {/* Under-glow sweep on type */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[70%] h-24 bg-[#E50914]/40 blur-[70px] rounded-full" />
        </div>
      </div>

      {/* Decorative geometry */}
      <div ref={decorRef} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[22%] left-[7%] hidden lg:flex flex-col gap-2 text-[10px] font-mono-cyber tracking-[0.2em] text-white/45 uppercase">
          <span className="text-[#E50914]">// DIR. 001</span>
          <span>DIGITAL ARCHITECT</span>
          <span className="text-white/25">EST. 2018 — TOKYO</span>
        </div>
        <div className="absolute top-[24%] right-[6%] hidden lg:block w-40 h-[1px] bg-white/25 rotate-[-8deg]" />
        <div className="absolute bottom-[30%] right-[8%] hidden lg:block w-24 h-24 border border-white/15 rotate-45" />
        <div className="absolute top-[58%] left-[9%] hidden lg:block w-16 h-16 border border-[#E50914]/50 rotate-12" />
      </div>

      {/* LAYER 2 — Central character (cutout PNG overlapping type) */}
      <div
        className="absolute z-20 left-1/2 -translate-x-1/2 bottom-[-2%] pointer-events-none"
        style={{ width: 'clamp(240px, 34vw, 500px)' }}
      >
        <div ref={characterRef} data-hero-char className="relative will-change-transform">
          {/* Red rim backlight */}
          <div className="absolute inset-x-[-18%] bottom-0 top-[6%] rounded-t-full bg-[#E50914]/45 blur-[80px] opacity-70" />
          <img
            src={HERO_CHARACTER_IMAGE}
            alt="KAIRO — futuristic creative character"
            referrerPolicy="no-referrer"
            loading="eager"
            className="relative z-10 w-full h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.85)]"
            style={{ filter: 'saturate(1.05) contrast(1.04)' }}
          />
          {/* Foreground HUD chip over the subject */}
          <div className="relative z-20 mx-auto -mt-10 sm:-mt-14 w-max px-4 py-1.5 bg-[#090909]/85 border border-[#E50914]/70 text-[10px] font-mono-cyber tracking-[0.25em] text-[#F7F5EF] backdrop-blur-sm">
            KAIRO&nbsp;//&nbsp;CREATIVE&nbsp;DEVELOPER
          </div>
        </div>
      </div>

      {/* LAYER 3 — Foreground UI / poster frame (1280px) */}
      <div className="absolute inset-x-0 bottom-0 z-30">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 pb-8 md:pb-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          {/* Copy */}
          <div data-hero-ui className="opacity-0 max-w-xl">
            <h1 className="font-display-giant text-[clamp(1.8rem,4.6vw,3.4rem)] text-[#F7F5EF]">
              CREATE<span className="text-[#E50914]">.</span>
              <br />WITHOUT LIMITS<span className="text-[#E50914]">.</span>
            </h1>
            <p className="mt-3 text-sm md:text-[15px] font-tech font-medium text-[#D7D2CC] tracking-wide">
              Digital experiences, visual systems and interactive worlds.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-6">
            <button
              id="hero-explore-work-btn"
              data-hero-ui
              className="opacity-0 group h-12 px-6 bg-[#F7F5EF] text-[#8F0712] font-tech text-xs font-bold tracking-[0.2em] uppercase rounded-[2px] border border-white/80 flex items-center gap-2 transition-all duration-200 hover:bg-[#E50914] hover:text-white hover:border-[#E50914]"
              style={{ transitionDuration: '200ms' }}
              onClick={() => {
                sound.playClick();
                onExploreClick();
              }}
              onMouseEnter={() => {
                sound.playHover();
                setCursorVariant('link', 'VIEW');
              }}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <span>EXPLORE&nbsp;WORK</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
            </button>

            <button
              data-hero-ui
              className="opacity-0 group flex items-center gap-2.5 text-[11px] font-mono-cyber tracking-[0.25em] text-[#D7D2CC] transition-colors duration-200 hover:text-white"
              onClick={() => {
                sound.playClick();
                onExploreClick();
              }}
              onMouseEnter={() => {
                sound.playHover();
                setCursorVariant('link', 'SCROLL');
              }}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <span>SCROLL TO ENTER</span>
              <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-[#E50914] group-hover:bg-[#E50914] transition-all duration-300">
                <ChevronDown className="w-3.5 h-3.5" />
              </span>
            </button>

            <a
              data-hero-ui
              className="opacity-0 hidden sm:block text-[10px] font-mono-cyber tracking-[0.2em] text-white/40 hover:text-[#E50914] transition-colors uppercase"
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                sound.playClick();
                onOpenContact();
              }}
            >
              AVAILABLE&nbsp;2026&nbsp;→
            </a>
          </div>
        </div>

        {/* Hairline bottom frame */}
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 pb-0">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        </div>
      </div>
    </section>
  );
};