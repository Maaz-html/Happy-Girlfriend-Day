'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Cat, Sparkles, Moon, Sun, X } from 'lucide-react';
import { SITE_CONTENT } from '@/config/content';

export const EasterEggs: React.FC = () => {
  const [konamiUnlocked, setKonamiUnlocked] = useState(false);
  const [catVisible, setCatVisible] = useState(false);
  const [catMessage, setCatMessage] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Konami Code sequence: up up down down left right left right b a
  useEffect(() => {
    const konamiCode = [
      'ArrowUp',
      'ArrowUp',
      'ArrowDown',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'ArrowLeft',
      'ArrowRight',
      'b',
      'a',
    ];
    let konamiIndex = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          setKonamiUnlocked(true);
          confetti({
            particleCount: 150,
            spread: 90,
            origin: { y: 0.6 },
            colors: ['#F4A6C1', '#FADADD', '#E8C872', '#FFFFFF'],
          });
          konamiIndex = 0;
        }
      } else {
        konamiIndex = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Random trigger for secret floating cat every 45s
    const catTimer = setTimeout(() => setCatVisible(true), 15000);

    // Double click title listener for confetti
    const handleDblClick = () => {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.5 },
        colors: ['#F4A6C1', '#E8C872'],
      });
    };
    window.addEventListener('dblclick', handleDblClick);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('dblclick', handleDblClick);
      clearTimeout(catTimer);
    };
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <>
      {/* Floating Theme Toggle (Moon/Sun) */}
      <button
        onClick={toggleTheme}
        className="fixed top-6 right-6 z-40 p-3 rounded-full glass-panel border border-white/80 text-[#3D2B35] hover:text-[#E8C872] shadow-lg transition-colors"
        title="Click to toggle dreamy twilight theme"
      >
        {isDarkMode ? <Sun className="w-5 h-5 text-[#E8C872]" /> : <Moon className="w-5 h-5 text-[#7A5B69]" />}
      </button>

      {/* Secret Floating Kitten Easter Egg */}
      <AnimatePresence>
        {catVisible && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            onClick={() => setCatMessage(true)}
            className="fixed bottom-6 left-6 z-40 p-3 rounded-full glass-panel border border-[#F4A6C1] shadow-xl cursor-pointer flex items-center gap-2 group"
          >
            <Cat className="w-6 h-6 text-[#F4A6C1] group-hover:scale-110 transition-transform" />
            <span className="text-xs text-[#7A5B69] font-medium hidden sm:inline">
              (Psst... Click me!)
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cat Message Modal */}
      <AnimatePresence>
        {catMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCatMessage(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 rounded-2xl max-w-sm text-center relative border border-white"
            >
              <button
                onClick={() => setCatMessage(false)}
                className="absolute top-3 right-3 text-gray-500"
              >
                <X className="w-4 h-4" />
              </button>
              <Cat className="w-10 h-10 text-[#F4A6C1] mx-auto mb-3" />
              <p className="font-serif-cormorant text-lg text-[#3D2B35] italic">
                {SITE_CONTENT.easterEggs.catMessage}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Konami Code Unlocked Modal */}
      <AnimatePresence>
        {konamiUnlocked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setKonamiUnlocked(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-8 rounded-3xl max-w-md text-center relative border border-[#E8C872] shadow-2xl"
            >
              <button
                onClick={() => setKonamiUnlocked(false)}
                className="absolute top-4 right-4 text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
              <Sparkles className="w-12 h-12 text-[#E8C872] mx-auto mb-4 animate-spin" />
              <h3 className="font-serif-playfair text-2xl text-[#3D2B35] mb-2 font-normal">
                Konami Code Discovered!
              </h3>
              <p className="font-serif-cormorant text-xl text-[#7A5B69] italic">
                {SITE_CONTENT.easterEggs.konamiMessage}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
