import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { ExperimentLab } from './components/ExperimentLab';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { ProjectModal } from './components/ProjectModal';
import { ContactModal } from './components/ContactModal';
import { Project } from './types';
import { PROJECTS } from './data/portfolioData';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [cursorVariant, setCursorVariant] = useState<'default' | 'link' | 'project' | 'drag' | 'sound'>('default');
  const [cursorText, setCursorText] = useState<string | undefined>(undefined);

  // Initialize Lenis smooth scroll and synchronize with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Recalculate ScrollTrigger positions once media (images) finished loading
    const refreshTimer = window.setInterval(() => {
      ScrollTrigger.refresh();
    }, 1200);
    window.setTimeout(() => {
      clearInterval(refreshTimer);
    }, 8000);

    return () => {
      clearInterval(refreshTimer);
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  // Global scroll progress hairline + section-tag reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      gsap.set('#scroll-progress', { scaleX: 0 });
      gsap.to('#scroll-progress', {
        scaleX: 1,
        ease: 'none',
        immediateRender: false,
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      });

      if (!reduced) {
        gsap.set('[data-section-tag]', { opacity: 0, y: 16 });
        gsap.utils.toArray<HTMLElement>('[data-section-tag]').forEach((tag) => {
          gsap.to(tag, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: { trigger: tag, start: 'top 88%', once: true },
          });
        });
      } else {
        gsap.set('[data-section-tag]', { opacity: 1, y: 0 });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleSetCursor = (v: 'default' | 'link' | 'project' | 'drag' | 'sound', text?: string) => {
    setCursorVariant(v);
    setCursorText(text);
  };

  const handleExploreClick = () => {
    const target = document.querySelector('#work');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#090909] text-[#F7F5EF] relative selection:bg-[#E50914] selection:text-white grain">
      {/* Scroll progress hairline */}
      <div id="scroll-progress" className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-[#E50914] z-[70] pointer-events-none" />

      {/* Custom Dynamic Follow Cursor */}
      <CustomCursor cursorVariant={cursorVariant} cursorText={cursorText} />

      {/* Floating Minimal Navigation */}
      <Navbar
        onOpenContact={() => setIsContactOpen(true)}
        setCursorVariant={handleSetCursor}
      />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* Hero Section */}
        <HeroSection
          onExploreClick={handleExploreClick}
          onOpenContact={() => setIsContactOpen(true)}
          setCursorVariant={handleSetCursor}
        />

        {/* Section 02: About / Identity */}
        <AboutSection setCursorVariant={handleSetCursor} />

        {/* Section 03: Selected Work (Horizontal Pinned Scroll) */}
        <ProjectsSection
          onSelectProject={(p) => setSelectedProject(p)}
          setCursorVariant={handleSetCursor}
        />

        {/* Section 04: Services */}
        <ServicesSection
          onOpenContact={() => setIsContactOpen(true)}
          setCursorVariant={handleSetCursor}
        />

        {/* Section 05: Experiment Lab */}
        <ExperimentLab setCursorVariant={handleSetCursor} />

        {/* Section 06: Process */}
        <ProcessSection setCursorVariant={handleSetCursor} />

        {/* Section 07: Testimonial & Social Proof */}
        <TestimonialsSection setCursorVariant={handleSetCursor} />

        {/* Section 08: Final Viewport-Breaking CTA */}
        <FinalCTA
          onOpenContact={() => setIsContactOpen(true)}
          setCursorVariant={handleSetCursor}
        />
      </main>

      {/* Editorial Footer */}
      <Footer setCursorVariant={handleSetCursor} />

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(p) => setSelectedProject(p)}
        allProjects={PROJECTS}
        setCursorVariant={handleSetCursor}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        setCursorVariant={handleSetCursor}
      />
    </div>
  );
}
