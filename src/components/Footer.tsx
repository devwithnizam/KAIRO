import React from 'react';
import { ArrowUp } from 'lucide-react';
import { sound } from '../utils/audio';

interface FooterProps {
  setCursorVariant: (v: 'default' | 'link' | 'project' | 'drag' | 'sound', text?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCursorVariant }) => {
  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { label: 'INSTAGRAM', url: 'https://instagram.com' },
    { label: 'BEHANCE', url: 'https://behance.net' },
    { label: 'DRIBBBLE', url: 'https://dribbble.com' },
    { label: 'LINKEDIN', url: 'https://linkedin.com' },
    { label: 'EMAIL', url: 'mailto:kairo@kairo.design' }
  ];

  return (
    <footer className="relative bg-[#060606] text-white pt-16 pb-10 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Top: wordmark + back to top */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="font-display-giant text-4xl md:text-5xl text-[#F7F5EF]">KAIRO</span>
            <span className="w-2 h-2 rounded-full bg-[#E50914] shadow-[0_0_10px_#FF3B30]" />
          </div>

          <button
            id="footer-back-to-top-btn"
            onClick={scrollToTop}
            onMouseEnter={() => {
              sound.playHover();
              setCursorVariant('link', 'TOP');
            }}
            onMouseLeave={() => setCursorVariant('default')}
            className="group flex items-center gap-3 text-xs font-mono-cyber tracking-[0.25em] text-[#D7D2CC] hover:text-[#E50914] transition-colors"
          >
            <span>BACK TO TOP</span>
            <span className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#E50914] group-hover:bg-[#E50914] transition-all duration-300">
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </button>
        </div>

        {/* Social links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-6 py-10">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target={link.url.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              onMouseEnter={() => {
                sound.playHover();
                setCursorVariant('link', 'GO');
              }}
              onMouseLeave={() => setCursorVariant('default')}
              className="text-sm font-tech font-bold tracking-[0.25em] text-[#D7D2CC]/70 hover:text-[#E50914] hover:translate-x-1 transition-all duration-200 py-1 flex items-center gap-2 w-max"
            >
              <span>{link.label}</span>
              <span className="text-[10px] text-[#E50914]">↗</span>
            </a>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono-cyber text-neutral-500 border-t border-white/10">
          <span>© {new Date().getFullYear()} @DEVWITHNIZAM. ALL RIGHTS RESERVED.</span>
          <span className="text-[#E50914]">DESIGNED + BUILT BY @DEVWITHNIZAM — 2026</span>
        </div>
      </div>
    </footer>
  );
};