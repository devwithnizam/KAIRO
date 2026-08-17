import React, { useState, useEffect, useRef } from 'react';
import { EXPERIMENTS } from '../data/portfolioData';
import { sound } from '../utils/audio';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ExperimentLabProps {
  setCursorVariant: (v: 'default' | 'link' | 'project' | 'drag' | 'sound', text?: string) => void;
}

const MARQUEE_ITEMS = ['INTERACTION', 'MOTION', 'TYPOGRAPHY', 'DIGITAL ART', 'CREATIVE CODE'];

export const ExperimentLab: React.FC<ExperimentLabProps> = ({ setCursorVariant }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedExperiment, setSelectedExperiment] = useState(EXPERIMENTS[0]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  // Marquee + floating fragment parallax + headline reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const mm = gsap.matchMedia();

      if (!reduced) {
        // Marquee
        gsap.to('[data-marquee-track]', {
          xPercent: -50,
          repeat: -1,
          duration: 22,
          ease: 'none',
        });

        // Headline reveal
        gsap.fromTo(
          '[data-lab-headline]',
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: '[data-lab-headline]', start: 'top 80%', once: true },
          }
        );

        // Floating fragments: independent float + scroll parallax layers
        gsap.utils.toArray<HTMLElement>('[data-frag]').forEach((frag, i) => {
          const depth = (i % 3) + 1; // 3 parallax depths
          gsap.to(frag, {
            y: `+=${20 + i * 9}`,
            x: `+=${i % 2 === 0 ? 14 : -10}`,
            duration: 4 + (i % 4) * 1.3,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
            delay: i * 0.35,
          });
          gsap.to(frag, {
            yPercent: -18 - depth * 8,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8 + depth * 0.3,
            },
          });
        });
      } else {
        gsap.set('[data-lab-headline], [data-frag]', { opacity: 1 });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Mouse tracking: rotate objects subtly toward cursor
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const frags = gsap.utils.toArray<HTMLElement>('[data-frag]');
    const rot = frags.map((f, i) => gsap.quickTo(f, 'rotation', { duration: 1.2, ease: 'power3.out' }));

    const handleMouse = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      rot.forEach((r, i) => {
        const f = frags[i];
        if (!f) return;
        const baseRot = Number(f.dataset.baseRot || 0);
        const target = gsap.utils.clamp(-14, 14, baseRot + nx * 8 * (i % 3 + 1) + ny * 4);
        r(target);
      });
    };

    window.addEventListener('mousemove', handleMouse, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <section id="lab" ref={sectionRef} className="relative bg-[#090909] overflow-hidden">
      {/* Section tag */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-28 md:pt-36">
        <div data-section-tag className="flex items-center gap-3 mb-8">
          <span className="w-8 h-[2px] bg-[#E50914]" />
          <span className="text-[11px] font-mono-cyber font-bold tracking-[0.28em] text-[#E50914] uppercase">
            // 05 — EXPERIMENT LAB
          </span>
        </div>

        {/* Heading */}
        <div data-lab-headline className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h2 className="font-display-giant text-[clamp(2.8rem,10vw,9rem)] text-[#F7F5EF]">
            EXPERIMENTS <br />
            <span className="text-[#E50914] text-glow-red">IN MOTION.</span>
          </h2>
          <p className="max-w-sm text-xs md:text-sm font-mono-cyber text-[#D7D2CC]/70 leading-relaxed">
            // Floating typography fragments, glowing lines and a live canvas engine —
            the cursor drives everything.
          </p>
        </div>
      </div>

      {/* Floating stage */}
      <div ref={stageRef} className="relative h-[420px] md:h-[520px] border-y border-white/10 overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(70% 80% at 50% 50%, rgba(143,7,18,0.5) 0%, rgba(9,9,9,0) 70%)' }} />

        {/* Typography fragments */}
        <span data-frag data-base-rot="-6" className="absolute top-[12%] left-[6%] font-display-giant text-[clamp(3rem,8vw,7rem)] text-outline opacity-60 select-none pointer-events-none">
          MOTION
        </span>
        <span data-frag data-base-rot="8" className="absolute bottom-[16%] right-[5%] font-display-giant text-[clamp(2.6rem,7vw,6rem)] text-outline-red opacity-50 select-none pointer-events-none">
          GLITCH
        </span>
        <span data-frag data-base-rot="-3" className="absolute top-[30%] right-[14%] font-display-giant text-[clamp(1.8rem,4vw,3.4rem)] text-[#E50914] text-glow-red select-none pointer-events-none">
          60FPS
        </span>
        <span data-frag data-base-rot="0" className="absolute bottom-[24%] left-[22%] font-tech text-[10px] font-bold tracking-[0.5em] text-[#F7F5EF] select-none pointer-events-none">
          SHADER:ACTIVE
        </span>

        {/* Glowing lines */}
        <div data-frag data-base-rot="-12" className="absolute top-[18%] left-[38%] w-40 md:w-64 h-px bg-gradient-to-r from-transparent via-[#FF3B30] to-transparent" />
        <div data-frag data-base-rot="0" className="absolute bottom-[30%] left-[8%] md:left-[12%] w-56 md:w-80 h-px bg-gradient-to-r from-[#E50914]/70 via-[#E50914]/20 to-transparent" />

        {/* Small interface chips */}
        <div data-frag data-base-rot="4" className="absolute top-[42%] left-[40%] md:left-[46%] hidden md:flex items-center gap-2 px-3 py-1.5 bg-[#0f0f0f]/90 border border-white/15 text-[9px] font-mono-cyber tracking-[0.2em] text-[#D7D2CC]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] animate-pulse" />
          CURSOR.LINK
        </div>
        <div data-frag data-base-rot="-5" className="absolute bottom-[18%] right-[26%] hidden md:block w-14 h-14 border border-[#E50914]/60 rotate-45" />

        {/* Center focal ornament */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 md:w-56 md:h-56 rounded-full border border-[#E50914]/25 pointer-events-none">
          <div className="absolute inset-6 rounded-full border border-white/15" />
          <div className="absolute inset-10 rounded-full bg-[#E50914]/20 blur-[2px]" />
        </div>
      </div>

      {/* Marquee */}
      <div className="w-full overflow-hidden border-b border-white/10 bg-[#42040A]/25 py-5">
        <div data-marquee-track className="marquee-track whitespace-nowrap">
          {[0, 1, 2, 3].map((rep) => (
            <div key={rep} className="flex items-center gap-10 pr-10">
              {MARQUEE_ITEMS.map((item, i) => (
                <React.Fragment key={`${rep}-${item}`}>
                  <span
                    className={`font-display-giant text-3xl md:text-5xl ${
                      i % 2 === 0 ? 'text-[#F7F5EF]' : 'text-[#E50914]'
                    }`}
                  >
                    {item}
                  </span>
                  <span className="text-[#E50914] text-xl">✦</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive canvas stage */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Selector */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[10px] font-mono-cyber tracking-[0.25em] text-[#E50914] uppercase block mb-4">
              [ SELECT EXPERIMENT ]
            </span>
            {EXPERIMENTS.slice(0, 3).map((exp, idx) => {
              const isSelected = selectedExperiment.id === exp.id;
              return (
                <button
                  key={exp.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedExperiment(exp);
                  }}
                  onMouseEnter={() => {
                    sound.playHover();
                    setCursorVariant('link', 'RUN');
                  }}
                  onMouseLeave={() => setCursorVariant('default')}
                  className={`w-full text-left px-6 py-5 border transition-all duration-300 flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#42040A] border-[#E50914]'
                      : 'bg-[#0f0f0f] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono-cyber text-[#E50914] font-bold">0{idx + 1}</span>
                      <h4 className="font-syne text-base md:text-lg font-extrabold uppercase text-[#F7F5EF] tracking-tight">
                        {exp.title}
                      </h4>
                    </div>
                    <p className="text-[11px] font-mono-cyber text-[#D7D2CC]/60 mt-1.5">
                      {exp.category} — {exp.description}
                    </p>
                  </div>
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${isSelected ? 'bg-[#E50914] shadow-[0_0_10px_#FF3B30]' : 'bg-white/15'}`} />
                </button>
              );
            })}
          </div>

          {/* Canvas */}
          <div className="lg:col-span-7">
            <LabCanvas experiment={selectedExperiment} mousePos={mousePos} setMousePos={setMousePos} setCursorVariant={setCursorVariant} />
          </div>
        </div>
      </div>
    </section>
  );
};

const LabCanvas: React.FC<{
  experiment: (typeof EXPERIMENTS)[number];
  mousePos: { x: number; y: number };
  setMousePos: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
  setCursorVariant: ExperimentLabProps['setCursorVariant'];
}> = ({ experiment, mousePos, setMousePos, setCursorVariant }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let frame = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = 90;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 1.2,
      vy: (Math.random() - 0.5) * 1.2,
      size: Math.random() * 2.4 + 0.8,
      color: Math.random() > 0.35 ? '#E50914' : '#F7F5EF',
    }));

    const katakana = 'アイウエオカキクケコサシスセソタチツテト0123456789';
    const cols = Math.floor(width / 18);
    const drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -60));

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, width, height);

      if (experiment.interactiveType === 'matrix') {
        ctx.font = '13px "JetBrains Mono", monospace';
        for (let i = 0; i < drops.length; i++) {
          const char = katakana[Math.floor(Math.random() * katakana.length)];
          const x = i * 18;
          const y = drops[i] * 18;
          ctx.fillStyle = drops[i] % 4 === 0 ? 'rgba(247,245,239,0.9)' : `rgba(229,9,20,${0.4 + Math.random() * 0.6})`;
          ctx.fillText(char, x, y);
          if (y > height && Math.random() > 0.97) drops[i] = 0;
          drops[i]++;
        }
      } else {
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#E50914';
        ctx.beginPath();
        const slice = width / 90;
        let x = 0;
        for (let i = 0; i < 90; i++) {
          const v =
            Math.sin(i * 0.16 + frame * 0.07) * 45 * Math.sin(frame * 0.02 + 1) +
            Math.cos(i * 0.06 + frame * 0.045) * 28;
          const y = height / 2 + v;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          x += slice;
        }
        ctx.stroke();

        particles.forEach((p, idx) => {
          const dx = mousePos.x - p.x;
          const dy = mousePos.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180 && dist > 1) {
            p.vx += (dx / dist) * 0.25;
            p.vy += (dy / dist) * 0.25;
          }
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.97;
          p.vy *= 0.97;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();

          for (let j = idx + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const d = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (d < 60) {
              ctx.strokeStyle = `rgba(229,9,20,${1 - d / 60})`;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        });
      }

      raf = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
    };
  }, [experiment, mousePos]);

  return (
    <div className="relative bg-[#060606] border border-white/15 h-[380px] md:h-[440px] overflow-hidden">
      {/* HUD top bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 text-[10px] font-mono-cyber text-[#D7D2CC]/80">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#E50914] animate-pulse" />
          <span className="text-white font-bold tracking-wider">{experiment.title}</span>
        </span>
        <span>STAGE: LIVE</span>
      </div>

      <canvas
        ref={canvasRef}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        }}
        onMouseEnter={() => setCursorVariant('drag', 'INTERACT')}
        onMouseLeave={() => setCursorVariant('default')}
        className="w-full h-[calc(100%-40px)] cursor-crosshair"
      />

      {/* Bottom bar */}
      <div className="absolute bottom-0 inset-x-0 flex items-center justify-between px-5 py-2 border-t border-white/10 bg-[#0f0f0f] text-[9px] font-mono-cyber text-neutral-400">
        <span>X:{Math.round(mousePos.x)} Y:{Math.round(mousePos.y)}</span>
        <span className="text-[#E50914]">60FPS // GPU</span>
      </div>
    </div>
  );
};