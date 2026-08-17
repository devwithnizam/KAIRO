import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { X, ExternalLink, ArrowRight, ArrowLeft, CheckCircle2, Sparkles, Layers, Cpu } from 'lucide-react';
import { sound } from '../utils/audio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  allProjects: Project[];
  setCursorVariant: (v: 'default' | 'link' | 'project' | 'drag' | 'sound', text?: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProject,
  allProjects,
  setCursorVariant,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="fixed inset-0 bg-[#090909]/90 backdrop-blur-xl"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#0f0f0f] border border-[#E50914]/60 rounded-[3px] shadow-[0_25px_70px_rgba(229,9,20,0.3)] z-10 text-white"
        >
          {/* Top Bar HUD */}
          <div className="sticky top-0 z-20 bg-[#141414]/95 backdrop-blur-md px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-syne text-xl font-black text-[#E50914]">
                {project.number}
              </span>
              <span className="text-xs font-mono-cyber text-[#D7D2CC] uppercase tracking-wider">
                {project.category} // {project.year}
              </span>
            </div>

            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              onMouseEnter={() => sound.playHover()}
              aria-label="Close project modal"
              className="p-2 rounded-full border border-white/20 hover:border-[#E50914] hover:bg-[#E50914] text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-10 space-y-8">
            
            {/* Project Hero Banner */}
            <div className="relative aspect-video w-full rounded-[2px] overflow-hidden bg-black border border-white/10">
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono-cyber text-[#E50914] uppercase tracking-widest block">
                    CLIENT: {project.client}
                  </span>
                  <h2 className="font-syne text-4xl sm:text-5xl md:text-6xl font-black uppercase text-white tracking-tight">
                    {project.title}
                  </h2>
                </div>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => sound.playClick()}
                    className="h-11 px-5 bg-[#E50914] hover:bg-[#FF3B30] text-white font-tech text-xs font-bold uppercase tracking-wider rounded-[2px] flex items-center gap-2 self-start sm:self-auto transition-colors"
                  >
                    <span>LAUNCH ARCHIVE</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Overview & Architecture Details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
              
              {/* Left Column: Narrative & Technical Challenges */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <h4 className="font-syne text-lg font-bold uppercase text-[#E50914] tracking-wider mb-2">
                    // CASE STUDY & EXECUTIVE SUMMARY
                  </h4>
                  <p className="text-sm sm:text-base text-[#F7F5EF] leading-relaxed">
                    {project.description} Engineered as a bespoke spatial showcase pushing modern browser hardware to its utmost limits, maintaining uncompromising 60fps frame budgets while rendering volumetric lighting and reactive audio synthesis.
                  </p>
                </div>

                <div>
                  <h4 className="font-syne text-lg font-bold uppercase text-[#E50914] tracking-wider mb-2">
                    // KEY TECHNICAL INNOVATIONS
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#D7D2CC]">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                      <span>Custom GLSL shader passes optimized for mobile GPU bandwidth without visual degradation.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                      <span>Procedural audio synthesis integrated with real-time mouse acceleration and scroll velocity.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                      <span>Zero-dependency design token architecture synchronized across Figma and React 19 codebase.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Column: Meta Specs & Deliverables */}
              <div className="lg:col-span-4 space-y-6 bg-[#111111] p-6 rounded-[2px] border border-white/10">
                <div>
                  <span className="text-[10px] font-mono-cyber text-[#E50914] uppercase tracking-widest block">
                    ROLE & CONTRIBUTION
                  </span>
                  <p className="font-tech text-sm font-bold text-white mt-1">
                    {project.role}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] font-mono-cyber text-[#E50914] uppercase tracking-widest block mb-2">
                    TECH STACK & TOOLS
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-[#090909] border border-white/10 text-[10px] font-mono-cyber text-[#D7D2CC] rounded-[2px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono-cyber text-[#E50914] uppercase tracking-widest block mb-2">
                    DELIVERABLES SHIPPED
                  </span>
                  <ul className="space-y-1 text-xs font-mono-cyber text-[#D7D2CC]/80">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#E50914] rounded-full" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom Project Traverse Navigation */}
            <div className="pt-8 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={() => {
                  sound.playClick();
                  onSelectProject(prevProject);
                }}
                className="flex items-center gap-2 text-xs font-tech font-bold uppercase tracking-wider text-[#D7D2CC] hover:text-[#E50914] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>PREV: {prevProject.title}</span>
              </button>

              <button
                onClick={() => {
                  sound.playClick();
                  onSelectProject(nextProject);
                }}
                className="flex items-center gap-2 text-xs font-tech font-bold uppercase tracking-wider text-[#D7D2CC] hover:text-[#E50914] transition-colors"
              >
                <span>NEXT: {nextProject.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
