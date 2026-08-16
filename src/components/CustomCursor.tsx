import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState<'default' | 'cta' | 'bottle' | 'link'>('default');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only run on non-touch desktop screens
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const button = target.closest('button, .btn-cta, [data-cursor="cta"]');
      const bottle = target.closest('[data-cursor="bottle"]');
      const link = target.closest('a, [role="button"], input, select');

      if (button) {
        setCursorType('cta');
      } else if (bottle) {
        setCursorType('bottle');
      } else if (link) {
        setCursorType('link');
      } else {
        setCursorType('default');
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', updateMouse);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', updateMouse);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  const isCTA = cursorType === 'cta';
  const isBottle = cursorType === 'bottle';
  const isLink = cursorType === 'link';

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden hidden lg:block">
      {/* Main Cursor Circle */}
      <motion.div
        className="fixed top-0 left-0 rounded-full flex items-center justify-center pointer-events-none transition-colors duration-200"
        style={{
          boxShadow: isCTA || isBottle ? '0 0 25px rgba(196, 22, 22, 0.7)' : 'none',
        }}
        animate={{
          x: mousePosition.x - (isCTA ? 24 : isBottle ? 28 : isLink ? 16 : 5),
          y: mousePosition.y - (isCTA ? 24 : isBottle ? 28 : isLink ? 16 : 5),
          width: isCTA ? 48 : isBottle ? 56 : isLink ? 32 : 10,
          height: isCTA ? 48 : isBottle ? 56 : isLink ? 32 : 10,
          backgroundColor: isCTA ? '#C41616' : isBottle ? '#C41616' : isLink ? 'rgba(242, 238, 232, 0.2)' : '#F2EEE8',
          border: isCTA || isBottle ? '1px solid rgba(255,255,255,0.4)' : isLink ? '1px solid #C41616' : 'none'
        }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 350,
          mass: 0.5
        }}
      >
        {isCTA && (
          <span className="text-white font-bold text-lg leading-none -mt-0.5 select-none font-sans">
            →
          </span>
        )}
        {isBottle && (
          <span className="text-white font-extrabold text-[10px] tracking-widest uppercase select-none font-display">
            VIEW
          </span>
        )}
      </motion.div>
    </div>
  );
};
