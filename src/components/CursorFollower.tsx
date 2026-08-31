import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CursorFollower: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on fine pointer (desktop mouse)
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('interactive-hover')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseover', handleElementHover);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseover', handleElementHover);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Large Ambient Glow Spotlight */}
      <motion.div
        className="fixed pointer-events-none z-10 rounded-full blur-[100px] opacity-25 dark:opacity-30"
        animate={{
          x: mousePosition.x - 200,
          y: mousePosition.y - 200,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 200, mass: 0.5 }}
        style={{
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.4) 0%, rgba(168, 85, 247, 0.2) 40%, transparent 70%)',
        }}
      />

      {/* Precision Reticle Dot */}
      <motion.div
        className="fixed pointer-events-none z-50 rounded-full mix-blend-screen"
        animate={{
          x: mousePosition.x - (isHovering ? 20 : 6),
          y: mousePosition.y - (isHovering ? 20 : 6),
          width: isHovering ? 40 : 12,
          height: isHovering ? 40 : 12,
          backgroundColor: isHovering ? 'rgba(0, 240, 255, 0.25)' : 'rgba(0, 240, 255, 0.8)',
          borderColor: 'rgba(0, 240, 255, 0.9)',
          borderWidth: isHovering ? 2 : 0,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 350, mass: 0.2 }}
        style={{
          boxShadow: '0 0 15px rgba(0, 240, 255, 0.6)',
        }}
      />
    </>
  );
};
