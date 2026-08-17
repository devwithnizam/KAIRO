import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Sparkles, CheckCircle2, Copy, Check, Mail, Phone, Clock } from 'lucide-react';
import { sound } from '../utils/audio';
import confetti from 'canvas-confetti';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  setCursorVariant: (v: 'default' | 'link' | 'project' | 'drag' | 'sound', text?: string) => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  setCursorVariant,
}) => {
  const [selectedService, setSelectedService] = useState('Digital Design & WebGL');
  const [selectedBudget, setSelectedBudget] = useState('$25k - $50k');
  const [selectedTimeline, setSelectedTimeline] = useState('1 - 2 Months');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.name) return;

    sound.playClick();
    setIsSubmitted(true);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#E50914', '#FF3B30', '#F7F5EF', '#42040A']
    });

    setTimeout(() => {
      // Auto close or reset
    }, 4000);
  };

  const copyEmail = () => {
    sound.playClick();
    navigator.clipboard.writeText('kairo@kairo.design');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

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
          className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#0f0f0f] border border-[#E50914] rounded-[3px] shadow-[0_25px_80px_rgba(229,9,20,0.35)] z-10 text-white"
        >
          {/* Header Bar */}
          <div className="sticky top-0 z-20 bg-[#141414]/95 backdrop-blur-md px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E50914] animate-ping" />
              <span className="font-syne text-lg font-extrabold uppercase text-white tracking-wider">
                INITIATE COMMISSION // TRANSMISSION
              </span>
            </div>

            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              aria-label="Close contact modal"
              className="p-2 rounded-full border border-white/20 hover:border-[#E50914] hover:bg-[#E50914] text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-10">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-6"
              >
                <div className="w-16 h-16 bg-[#E50914] text-white rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_#FF3B30]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-syne text-3xl sm:text-4xl font-black uppercase text-[#F7F5EF]">
                  TRANSMISSION RECEIVED.
                </h3>
                <p className="text-sm text-[#D7D2CC] max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out, <span className="text-white font-bold">{formData.name}</span>. KAIRO reviews all incoming project scopes and responds within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    onClose();
                  }}
                  className="px-8 py-3 bg-[#E50914] hover:bg-[#FF3B30] text-white font-tech text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
                >
                  RETURN TO ARCHIVE
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Intro statement */}
                <div>
                  <h3 className="font-syne text-2xl sm:text-3xl font-black uppercase text-[#F7F5EF]">
                    LET'S BUILD SOMETHING <span className="text-[#E50914]">EXTRAORDINARY.</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D7D2CC]/80 mt-1 font-mono-cyber">
                    // Direct founder communication. Tell me about your brand vision, scope, and objectives.
                  </p>
                </div>

                {/* Service Domain Selection */}
                <div className="space-y-2">
                  <label className="text-[11px] font-mono-cyber text-[#E50914] uppercase tracking-widest block">
                    [ 01. REQUIRED EXPERTISE ]
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      'Digital Design & WebGL',
                      'Creative Development',
                      'Motion & Interaction',
                      'Full Brand Universe'
                    ].map((service) => (
                      <button
                        type="button"
                        key={service}
                        onClick={() => {
                          sound.playClick();
                          setSelectedService(service);
                        }}
                        className={`p-2.5 text-left rounded-[2px] border text-xs font-tech font-bold transition-colors ${
                          selectedService === service
                            ? 'bg-[#E50914] border-[#E50914] text-white'
                            : 'bg-[#090909] border-white/15 text-[#D7D2CC] hover:border-white/40'
                        }`}
                      >
                        {service}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Budget Bracket */}
                <div className="space-y-2">
                  <label className="text-[11px] font-mono-cyber text-[#E50914] uppercase tracking-widest block">
                    [ 02. ESTIMATED BUDGET (USD) ]
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      '$10k - $25k',
                      '$25k - $50k',
                      '$50k - $100k',
                      '$100k+'
                    ].map((budget) => (
                      <button
                        type="button"
                        key={budget}
                        onClick={() => {
                          sound.playClick();
                          setSelectedBudget(budget);
                        }}
                        className={`p-2.5 text-center rounded-[2px] border text-xs font-mono-cyber font-bold transition-colors ${
                          selectedBudget === budget
                            ? 'bg-[#E50914] border-[#E50914] text-white'
                            : 'bg-[#090909] border-white/15 text-[#D7D2CC] hover:border-white/40'
                        }`}
                      >
                        {budget}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contact Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono-cyber text-[#D7D2CC] uppercase">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Elena Rostova"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#090909] border border-white/20 focus:border-[#E50914] rounded-[2px] p-3 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono-cyber text-[#D7D2CC] uppercase">
                      YOUR EMAIL *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="elena@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#090909] border border-white/20 focus:border-[#E50914] rounded-[2px] p-3 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono-cyber text-[#D7D2CC] uppercase">
                    PROJECT GOALS & TIMELINE
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Briefly describe your objectives, target launch date, and aesthetic aspirations..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#090909] border border-white/20 focus:border-[#E50914] rounded-[2px] p-3 text-xs sm:text-sm text-white focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit Action + Direct Email Copy */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    type="submit"
                    onMouseEnter={() => sound.playHover()}
                    className="w-full sm:w-auto h-12 px-8 bg-[#E50914] hover:bg-[#FF3B30] text-white font-syne text-xs font-bold uppercase tracking-widest rounded-[2px] flex items-center justify-center gap-2 transition-colors shadow-[0_0_20px_rgba(229,9,20,0.4)]"
                  >
                    <span>TRANSMIT PROPOSAL</span>
                    <Send className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="flex items-center gap-2 text-xs font-mono-cyber text-[#D7D2CC]/70 hover:text-white transition-colors"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[#E50914]" />}
                    <span>{copiedEmail ? 'COPIED TO CLIPBOARD' : 'COPY KAIRO@KAIRO.DESIGN'}</span>
                  </button>
                </div>

              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
