'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const VirtualHugButton: React.FC = () => {
  const [isHolding, setIsHolding] = useState(false);
  const [hugCount, setHugCount] = useState(0);

  const triggerHug = () => {
    setIsHolding(true);
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([100, 50, 100]);
    }
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#F4A6C1', '#FADADD', '#E8C872'],
    });
    setHugCount((prev) => prev + 1);

    setTimeout(() => setIsHolding(false), 2000);
  };

  return (
    <section className="relative py-20 px-4 md:px-12 max-w-2xl mx-auto z-10 text-center">
      <div className="glass-card rounded-3xl p-8 border border-white shadow-2xl relative overflow-hidden">
        <span className="text-xs uppercase tracking-widest text-[#F4A6C1] font-semibold">
          Long Distance Touch
        </span>
        <h2 className="font-serif-playfair text-3xl md:text-5xl text-[#3D2B35] mt-1 font-normal mb-3">
          Send A Warm Virtual Hug
        </h2>
        <p className="font-serif-cormorant text-lg text-[#7A5B69] italic mb-8">
          Tap the heart whenever you need to feel me hugging you close
        </p>

        {/* Holdable Pulsing Heart */}
        <motion.button
          onClick={triggerHug}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative inline-flex items-center justify-center p-8 rounded-full bg-gradient-to-tr from-[#F4A6C1] to-[#E8C872] text-white shadow-2xl focus:outline-none group"
        >
          {isHolding && (
            <motion.div
              initial={{ scale: 0.8, opacity: 1 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-[#F4A6C1]/50 pointer-events-none"
            />
          )}

          <Heart className="w-16 h-16 fill-white drop-shadow-md group-hover:scale-110 transition-transform" />
        </motion.button>

        {hugCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex items-center justify-center gap-2 text-sm text-[#3D2B35] font-medium"
          >
            <Sparkles className="w-4 h-4 text-[#E8C872]" />
            <span>Virtual Hug #{hugCount} Sent across the miles! ♡</span>
          </motion.div>
        )}
      </div>
    </section>
  );
};
