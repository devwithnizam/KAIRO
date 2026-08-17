import React, { useRef, useEffect, useState } from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { ArrowRight } from 'lucide-react';
import { sound } from '../utils/audio';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
  setCursorVariant: (v: 'default' | 'link' | 'project' | 'drag' | 'sound', text?: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
  setCursorVariant,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Section header intro
      if (!reduced) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
          }
        );
      } else {
        gsap.set(headerRef.current, { opacity: 1, y: 0 });
      }
    }, sectionRef);

    const mm = gsap.matchMedia();

    // Desktop: pinned horizontal scroll
    mm.add('(min-width: 1024px)', () => {
      const panels = gsap.utils.toArray<HTMLElement>('[data-work-panel]');
      const tween = gsap.to(trackRef.current, {
        x: () => -trackRef.current!.scrollWidth + window.innerWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: () => `+=${trackRef.current!.scrollWidth - window.innerWidth}`,
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(Math.floor(self.progress * panels.length), panels.length - 1);
            setActiveIndex(idx);
          },
        },
      });

      // Asymmetric vertical offsets per card
      panels.forEach((panel, i) => {
        const offset = i % 2 === 0 ? 0 : -36;
        gsap.set(panel.querySelector('[data-work-card]'), { y: offset });
      });

      // Image parallax inside cards while the track moves
      panels.forEach((panel) => {
        const img = panel.querySelector('[data-work-img]');
        const card = panel.querySelector('[data-work-card]');
        if (!img || !card) return;
        gsap.set(img, { xPercent: -8 });
        gsap
          .to(img, {
            xPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: 0.5,
            },
          });
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section id="work" ref={sectionRef} className="relative bg-[#090909] overflow-hidden">
      <div ref={triggerRef} className="min-h-screen flex flex-col justify-between relative">
        {/* Header */}
        <div
          ref={headerRef}
          className="max-w-[1280px] w-full mx-auto px-6 md:px-10 pt-24 pb-6 md:pt-28 md:pb-10 opacity-0 z-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div data-section-tag className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#E50914]" />
              <span className="text-[11px] font-mono-cyber font-bold tracking-[0.28em] text-[#E50914] uppercase">
                // 03 — SELECTED WORK
              </span>
            </div>
            <h2 className="font-display-giant text-[clamp(2.6rem,7.5vw,6.4rem)] text-[#F7F5EF]">
              SELECTED <span className="text-[#E50914] text-glow-red">WORKS</span>
            </h2>
          </div>

          <div className="flex items-center gap-5 pb-2">
            <span className="text-xs font-mono-cyber text-[#D7D2CC]">
              PROJECT 0{activeIndex + 1} <span className="text-white/35">/ 0{PROJECTS.length}</span>
            </span>
            <div className="hidden lg:flex flex-col gap-2">
              <span className="text-[10px] font-mono-cyber tracking-[0.25em] text-white/35 uppercase">
                Scroll to traverse →
              </span>
            </div>
          </div>
        </div>

        {/* Track: horizontal on desktop, vertical on mobile */}
        <div className="relative flex-1 flex items-center">
          <div
            ref={trackRef}
            data-work-track
            className="flex flex-col lg:flex-row lg:w-max lg:will-change-transform gap-10 lg:gap-24 px-6 md:px-10 lg:pl-[10vw] lg:pr-[8vw] py-10"
          >
            {PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                data-work-panel
                className="w-full lg:w-[70vw] max-w-[1140px] lg:max-w-none h-full lg:h-[62vh] flex items-center justify-center shrink-0"
              >
                <article
                  data-work-card
                  data-cursor-project
                  onClick={() => {
                    sound.playClick();
                    onSelectProject(project);
                  }}
                  onMouseEnter={() => {
                    sound.playHover();
                    setCursorVariant('project', 'OPEN');
                  }}
                  onMouseLeave={() => setCursorVariant('default')}
                  className="group relative w-full h-full min-h-[520px] bg-[#0f0f0f] border border-white/10 hover:border-[#E50914] transition-colors duration-500 overflow-hidden cursor-pointer flex flex-col"
                >
                  {/* Asymmetric layout composition */}
                  <div className="relative flex-1 overflow-hidden">
                    <img
                      data-work-img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      className="absolute inset-0 w-[116%] max-w-none h-full object-cover scale-[1.06] group-hover:scale-[1.14] transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />
                    {/* Red overlay on hover */}
                    <div className="absolute inset-0 bg-[#E50914] opacity-0 group-hover:opacity-25 mix-blend-multiply transition-opacity duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-transparent to-[#090909]/20" />

                    {/* Hover index number */}
                    <span className="absolute top-5 left-5 font-display-giant text-6xl text-white/90 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                      {project.number}
                    </span>

                    <div className="absolute top-6 right-6 flex items-center gap-3">
                      <span className="px-3 py-1 bg-[#090909]/70 backdrop-blur-sm border border-white/15 text-[10px] font-mono-cyber tracking-[0.2em] text-[#D7D2CC]">
                        {project.category}
                      </span>
                      <span className="text-[11px] font-mono-cyber text-white/70">{project.year}</span>
                    </div>

                    {/* VIEW chip (appears on desktop hover) */}
                    <div className="absolute bottom-5 right-5 w-14 h-14 bg-[#E50914] text-white rounded-full flex items-center justify-center opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 group-hover:rotate-45 transition-all duration-400">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Card footer: title + meta */}
                  <div className="relative px-6 py-5 md:px-8 md:py-6 flex items-end justify-between gap-6 bg-[#0f0f0f]">
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono-cyber tracking-[0.25em] text-[#E50914] uppercase block mb-1">
                        {project.client}
                      </span>
                      <h3 className="font-display-giant text-[clamp(2rem,4.5vw,3.6rem)] text-[#F7F5EF] group-hover:text-[#E50914] group-hover:translate-x-2 transition-all duration-400">
                        {project.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 text-xs font-tech font-bold tracking-[0.2em] text-[#D7D2CC] uppercase transition-colors">
                      <span className="group-hover:text-[#E50914] transition-colors">VIEW PROJECT</span>
                      <ArrowRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Progress rail (desktop) */}
        <div className="hidden lg:block max-w-[1280px] mx-auto w-full px-6 md:px-10 pb-8 z-20">
          <div className="h-px bg-white/10 relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-[#E50914] transition-all duration-300 ease-out"
              style={{ width: `${((activeIndex + 1) / PROJECTS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};