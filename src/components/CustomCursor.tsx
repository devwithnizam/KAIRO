import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface CursorProps {
  cursorVariant: 'default' | 'link' | 'project' | 'drag' | 'sound';
  cursorText?: string;
}

export const CustomCursor: React.FC<CursorProps> = ({ cursorVariant, cursorText }) => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0) {
      setIsTouch(true);
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', updateMouse, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', updateMouse);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (isTouch || !isVisible) return null;

  const isExpanded = cursorVariant !== 'default';
  const label =
    cursorText ||
    (cursorVariant === 'project' ? 'OPEN' : cursorVariant === 'drag' ? 'MOVE' : cursorVariant === 'sound' ? 'SOUND' : 'VIEW');

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Small ivory circle */}
      <motion.div
        className="fixed top-0 left-0 rounded-full bg-[#F7F5EF]"
        animate={{
          x: mousePosition.x - (isExpanded ? 38 : 9),
          y: mousePosition.y - (isExpanded ? 38 : 9),
          width: isExpanded ? 76 : 18,
          height: isExpanded ? 76 : 18,
        }}
        transition={{
          type: 'spring',
          damping: isExpanded ? 26 : 30,
          stiffness: isExpanded ? 320 : 420,
          mass: 0.45,
        }}
      />

      {/* Red center dot (default state only) */}
      {!isExpanded && (
        <motion.span
          className="fixed w-[7px] h-[7px] rounded-full bg-[#E50914] shadow-[0_0_8px_#FF3B30]"
          animate={{
            x: mousePosition.x - 3.5,
            y: mousePosition.y - 3.5,
          }}
          transition={{
            type: 'spring',
            damping: 35,
            stiffness: 700,
            mass: 0.1,
          }}
        />
      )}

      {/* Label circle when hovering links / projects */}
      {isExpanded && (
        <motion.div
          className="fixed top-0 left-0 rounded-full bg-[#E50914] border border-white/60 flex items-center justify-center"
          animate={{
            x: mousePosition.x - 38,
            y: mousePosition.y - 38,
            width: 76,
            height: 76,
          }}
          transition={{
            type: 'spring',
            damping: 26,
            stiffness: 320,
            mass: 0.5,
          }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-tech text-[11px] font-bold tracking-[0.15em] text-white uppercase text-center px-1"
          >
            {label}
          </motion.span>
        </motion.div>
      )}
    </div>
  );
};