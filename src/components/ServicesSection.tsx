import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { sound } from '../utils/audio';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onOpenContact: () => void;
  setCursorVariant: (v: 'default' | 'link' | 'project' | 'drag' | 'sound', text?: string) => void;
}

// Each block enters from a different direction
const ENTER_DIRECTIONS = [
  { from: 'left' }, // 01 — clip from left
  { from: 'right' }, // 02 — clip from right
  { from: 'left' }, // 03 — clip from left, staggered
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenContact,
  setCursorVariant,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | null>('s1');

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      gsap.fromTo(
        '[data-services-headline]',
        { opacity: 0, y: 46 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-services-headline]', start: 'top 80%', once: true },
          ...(reduced ? { duration: 0 } : {}),
        }
      );

      gsap.utils.toArray<HTMLElement>('[data-service-block]').forEach((block, i) => {
        const dir = ENTER_DIRECTIONS[i % ENTER_DIRECTIONS.length].from;
        const clipFrom = dir === 'left' ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)';

        if (reduced) {
          gsap.set(block, { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' });
          return;
        }

        gsap
          .timeline({
            scrollTrigger: {
              trigger: block,
              start: 'top 86%',
              once: true,
            },
          })
          .fromTo(block, { clipPath: clipFrom, opacity: 0.4 }, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.2, ease: 'power3.inOut' }, i * 0.12)
          .fromTo(
            block.querySelector('[data-service-body]'),
            { x: dir === 'left' ? 60 : -60 },
            { x: 0, duration: 1.0, ease: 'power3.out' },
            i * 0.12 + 0.25
          );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Hover: active expands, siblings compress
  const handleHover = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-32 md:py-44 bg-[#1c0306] overflow-hidden"
    >
      {/* Deep burgundy atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[70vh] blur-[160px]"
          style={{ background: 'radial-gradient(circle, rgba(229,9,20,0.35) 0%, transparent 70%)' }}
        />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 100% at 50% 100%, #090909 30%, transparent 75%)' }} />
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 relative z-10">
        {/* Tag */}
        <div data-section-tag className="flex items-center gap-3 mb-10">
          <span className="w-8 h-[2px] bg-[#E50914]" />
          <span className="text-[11px] font-mono-cyber font-bold tracking-[0.28em] text-[#E50914] uppercase">
            // 04 — CAPABILITIES
          </span>
        </div>

        {/* Heading */}
        <div data-services-headline className="mb-16 md:mb-24">
          <h2 className="font-display-giant text-[clamp(3rem,11vw,10rem)] text-[#F7F5EF] leading-[0.9]">
            WHAT I
            <br />
            <span className="text-[#E50914] text-glow-red ml-[6vw]">CREATE.</span>
          </h2>
        </div>

        {/* Oversized service blocks */}
        <div className="space-y-8 md:space-y-10">
          {SERVICES.map((service) => {
            const isActive = activeId === service.id;
            return (
              <div
                key={service.id}
                data-service-block
                className="will-change-transform"
                style={{ clipPath: 'inset(0% 100% 0% 0%)' }}
              >
                <div
                  data-service-body
                  onClick={() => {
                    sound.playClick();
                    handleHover(service.id);
                  }}
                  onMouseEnter={() => {
                    sound.playHover();
                    setCursorVariant('link', 'EXPAND');
                  }}
                  onMouseLeave={() => setCursorVariant('default')}
                  className={`group relative border transition-all duration-500 cursor-pointer overflow-hidden ${
                    isActive
                      ? 'bg-[#42040A] border-[#E50914] shadow-[0_25px_70px_rgba(229,9,20,0.25)]'
                      : 'bg-[#090909]/60 border-white/12 hover:border-white/30'
                  }`}
                  style={{
                    transform: isActive ? 'scale(1.01)' : 'scale(0.985)',
                    opacity: isActive ? 1 : 0.75,
                  }}
                >
                  {/* Giant ghost number */}
                  <span className="absolute -right-4 -bottom-12 font-display-giant text-[clamp(6rem,16vw,14rem)] text-white/[0.035] pointer-events-none select-none leading-none">
                    {service.number}
                  </span>

                  {/* Header row */}
                  <div className="relative px-6 md:px-14 py-10 md:py-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-6 md:gap-12">
                      <span className="font-display-giant text-4xl md:text-6xl text-[#E50914]">
                        {service.number}
                      </span>
                      <div>
                        <h3 className="font-display-giant text-[clamp(1.9rem,5.5vw,4.6rem)] text-[#F7F5EF] group-hover:text-white group-hover:translate-x-2 transition-all duration-400">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-[11px] md:text-xs font-tech font-semibold tracking-[0.25em] text-[#D7D2CC]/70 uppercase">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-5 shrink-0">
                      <span className="hidden sm:inline text-[10px] font-mono-cyber tracking-[0.25em] text-[#E50914] uppercase">
                        {isActive ? '[ ACTIVE ]' : '[ EXPAND ]'}
                      </span>
                      <span
                        className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-400 ${
                          isActive
                            ? 'bg-[#E50914] border-[#E50914] text-white rotate-45'
                            : 'border-white/25 text-[#D7D2CC] group-hover:border-white'
                        }`}
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </span>
                    </div>
                  </div>

                  {/* Expanding details */}
                  <div
                    className="grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      gridTemplateRows: isActive ? '1fr' : '0fr',
                    }}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 md:px-14 pb-10 md:pb-14 pt-2 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                        <div className="lg:col-span-6">
                          <p className="text-sm md:text-base text-[#F7F5EF] leading-relaxed max-w-lg">
                            {service.description}
                          </p>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              sound.playClick();
                              onOpenContact();
                            }}
                            onMouseEnter={() => setCursorVariant('link', 'START')}
                            onMouseLeave={() => setCursorVariant('default')}
                            className="mt-8 h-12 px-6 bg-[#F7F5EF] text-[#8F0712] font-tech text-xs font-bold tracking-[0.2em] uppercase rounded-[2px] border border-white/80 hover:bg-[#E50914] hover:text-white transition-all duration-200 flex items-center gap-2 group/btn"
                          >
                            <span>COMMISSION THIS</span>
                            <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                          </button>
                        </div>

                        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
                          <div>
                            <span className="text-[10px] font-mono-cyber tracking-[0.25em] text-[#E50914] uppercase block mb-4">
                              [ EXPERTISE ]
                            </span>
                            <ul className="space-y-2.5">
                              {service.skills.map((skill) => (
                                <li key={skill} className="flex items-center gap-2.5 text-xs md:text-[13px] font-tech text-[#D7D2CC]">
                                  <span className="w-1.5 h-1.5 bg-[#E50914] shrink-0" />
                                  {skill}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <span className="text-[10px] font-mono-cyber tracking-[0.25em] text-[#E50914] uppercase block mb-4">
                              [ DELIVERABLES ]
                            </span>
                            <ul className="space-y-2.5">
                              {service.deliverables.map((item) => (
                                <li key={item} className="text-xs md:text-[13px] font-tech text-[#D7D2CC]">
                                  — {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};