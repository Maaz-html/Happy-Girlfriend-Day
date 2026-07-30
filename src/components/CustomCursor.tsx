'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on non-touch screens
    if (window.matchMedia('(pointer: coarse)').matches) return;

    setIsVisible(true);
    document.body.classList.add('custom-cursor-active');

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Check if hovering interactive elements
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button') ||
          target.closest('a') ||
          target.getAttribute('role') === 'button' ||
          target.classList.contains('interactive-hover'))
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Glowing Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-50 mix-blend-mode-screen"
        animate={{
          x: mousePosition.x - (isHovered ? 24 : 16),
          y: mousePosition.y - (isHovered ? 24 : 16),
          width: isHovered ? 48 : 32,
          height: isHovered ? 48 : 32,
          scale: isClicked ? 0.8 : 1,
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 25, mass: 0.5 }}
        style={{
          background: isHovered
            ? 'radial-gradient(circle, rgba(232, 200, 114, 0.4) 0%, rgba(244, 166, 193, 0.2) 70%, transparent 100%)'
            : 'radial-gradient(circle, rgba(244, 166, 193, 0.35) 0%, transparent 80%)',
          border: isHovered ? '1px solid rgba(232, 200, 114, 0.6)' : '1px solid rgba(244, 166, 193, 0.5)',
        }}
      />

      {/* Inner Sparkle Dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-50"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isClicked ? 1.5 : isHovered ? 1.2 : 1,
        }}
        transition={{ type: 'spring', stiffness: 800, damping: 35 }}
        style={{
          width: 8,
          height: 8,
          backgroundColor: isHovered ? '#E8C872' : '#F4A6C1',
          boxShadow: isHovered
            ? '0 0 12px #E8C872, 0 0 20px #F4A6C1'
            : '0 0 8px #F4A6C1',
        }}
      />
    </>
  );
};
