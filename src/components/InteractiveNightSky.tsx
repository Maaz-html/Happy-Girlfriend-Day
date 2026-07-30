'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Heart, Sparkles, X } from 'lucide-react';
import { SITE_CONTENT } from '@/config/content';

export const InteractiveNightSky: React.FC = () => {
  const [selectedCompliment, setSelectedCompliment] = useState<string | null>(null);

  // Generate 25 fixed star positions for balanced sky distribution
  const starsData = SITE_CONTENT.starCompliments.map((compliment, idx) => ({
    id: idx + 1,
    x: 8 + ((idx * 17) % 84),
    y: 10 + ((idx * 23) % 78),
    size: 14 + (idx % 3) * 6,
    compliment,
  }));

  return (
    <section className="relative py-28 px-4 md:px-12 max-w-6xl mx-auto z-10">
      {/* Container with Dark Dreamy Pink Sky */}
      <div className="relative w-full h-[650px] rounded-3xl glass-panel-dark overflow-hidden p-8 flex flex-col justify-between border border-[#F4A6C1]/30 shadow-2xl">
        {/* Sky Header */}
        <div className="relative z-20 text-center">
          <span className="text-xs uppercase tracking-widest text-[#E8C872] font-semibold">
            Under The Stars
          </span>
          <h2 className="font-serif-playfair text-3xl md:text-5xl text-white mt-1 font-normal">
            Interactive Night Sky
          </h2>
          <p className="font-serif-cormorant text-base md:text-lg text-pink-200 italic mt-1">
            Tap any glowing star to catch a floating compliment written just for you
          </p>
        </div>

        {/* Moon Accent */}
        <div className="absolute top-8 right-8 w-20 h-20 rounded-full bg-gradient-to-tr from-amber-100 to-amber-200/80 shadow-[0_0_40px_rgba(232,200,114,0.5)] border border-amber-300/40" />

        {/* 25 Clickable Stars */}
        <div className="absolute inset-0 z-10">
          {starsData.map((star) => (
            <motion.button
              key={star.id}
              onClick={() => setSelectedCompliment(star.compliment)}
              style={{ top: `${star.y}%`, left: `${star.x}%` }}
              whileHover={{ scale: 1.4, filter: 'drop-shadow(0 0 12px #E8C872)' }}
              whileTap={{ scale: 0.9 }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 + (star.id % 3), ease: 'easeInOut' }}
              className="absolute p-2 -translate-x-1/2 -translate-y-1/2 focus:outline-none"
            >
              <Star className="text-[#E8C872] fill-[#E8C872]" style={{ width: star.size, height: star.size }} />
            </motion.button>
          ))}
        </div>

        {/* Footer Prompt */}
        <div className="relative z-20 text-center text-xs text-pink-300/80 uppercase tracking-widest">
          ✨ 25 Wishes & Compliments Hidden In The Sky
        </div>
      </div>

      {/* Floating Compliment Glass Modal */}
      <AnimatePresence>
        {selectedCompliment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCompliment(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-3xl p-8 max-w-md w-full text-center relative border border-white shadow-2xl"
            >
              <button
                onClick={() => setSelectedCompliment(null)}
                className="absolute top-4 right-4 p-2 rounded-full glass-panel text-[#3D2B35] hover:bg-pink-100"
              >
                <X className="w-5 h-5" />
              </button>

              <Heart className="w-10 h-10 text-[#F4A6C1] fill-[#F4A6C1] mx-auto mb-4 animate-bounce" />

              <p className="font-serif-cormorant text-2xl text-[#3D2B35] italic leading-relaxed">
                "{selectedCompliment}"
              </p>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs font-semibold text-[#E8C872] uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Written with love</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
