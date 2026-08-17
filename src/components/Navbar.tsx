import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { sound } from '../utils/audio';

interface NavbarProps {
  onOpenContact: () => void;
  setCursorVariant: (v: 'default' | 'link' | 'project' | 'drag' | 'sound', text?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact, setCursorVariant }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '#hero' },
    { label: 'ABOUT', href: '#about' },
    { label: 'WORK', href: '#work' },
    { label: 'SERVICES', href: '#services' }
  ];

  const handleNavClick = (href: string) => {
    sound.playClick();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        id="main-navigation"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-[#090909]/70 backdrop-blur-md border-b border-white/10'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Left: Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            onMouseEnter={() => {
              sound.playHover();
              setCursorVariant('link', 'KAIRO');
            }}
            onMouseLeave={() => setCursorVariant('default')}
            className="group flex items-center gap-1.5"
          >
            <span className="font-display-giant text-[1.6rem] md:text-3xl text-[#F7F5EF] tracking-wide group-hover:text-[#E50914] transition-colors duration-300">
              KAIRO
            </span>
            <span className="inline-block w-1.5 h-1.5 bg-[#E50914] rounded-full shadow-[0_0_8px_#FF3B30]" />
          </a>

          {/* Center: Links */}
          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                onMouseEnter={() => {
                  sound.playHover();
                  setCursorVariant('link', 'VIEW');
                }}
                onMouseLeave={() => setCursorVariant('default')}
                className="relative group py-1 text-[11px] font-tech font-semibold tracking-[0.22em] text-[#D7D2CC] hover:text-white transition-colors duration-200"
              >
                <span className="inline-block group-hover:translate-x-1 transition-transform duration-200">
                  {link.label}
                </span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#E50914] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right: Contact with circular arrow */}
          <div className="flex items-center gap-3">
            <button
              id="nav-contact-btn"
              onClick={() => {
                sound.playClick();
                onOpenContact();
              }}
              onMouseEnter={() => {
                sound.playHover();
                setCursorVariant('link', 'HELLO');
              }}
              onMouseLeave={() => setCursorVariant('default')}
              className="group flex items-center gap-2.5 text-[11px] font-tech font-bold tracking-[0.22em] text-[#F7F5EF] uppercase transition-colors duration-200"
            >
              <span className="group-hover:text-[#E50914] transition-colors">CONTACT</span>
              <span className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-[#E50914] group-hover:border-[#E50914] transition-all duration-300">
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform duration-300" />
              </span>
            </button>

            {/* Mobile Toggle */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 text-[#F7F5EF]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#42040A]/97 backdrop-blur-2xl md:hidden pt-28 px-8 pb-12 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.07 + 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="font-display-giant text-5xl text-[#F7F5EF] hover:text-[#E50914] transition-colors flex items-center justify-between border-b border-white/10 pb-4"
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-mono-cyber text-white/40">0{idx + 1}</span>
                </motion.a>
              ))}
            </div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full min-h-[52px] bg-[#E50914] text-white font-tech text-xs font-bold tracking-[0.25em] uppercase flex items-center justify-center gap-2"
            >
              <span>CONTACT</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
