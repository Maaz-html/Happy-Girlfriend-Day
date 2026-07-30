'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { SITE_CONTENT } from '@/config/content';

interface LandingHeroProps {
  onOpen: () => void;
  isOpen: boolean;
}

export const LandingHero: React.FC<LandingHeroProps> = ({ onOpen, isOpen }) => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden z-10">
      {/* Decorative Floating Glass Badges */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-xs md:text-sm text-[#F4A6C1] uppercase tracking-widest font-semibold mb-8 shadow-sm"
      >
        <Sparkles className="w-4 h-4 text-[#E8C872] animate-pulse" />
        <span>{SITE_CONTENT.hero.targetDate} • Dedicated To You</span>
        <Heart className="w-3.5 h-3.5 text-[#F4A6C1] fill-[#F4A6C1]" />
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="font-serif-playfair text-5xl md:text-7xl lg:text-8xl font-normal text-[#3D2B35] tracking-tight leading-none mb-6 max-w-4xl"
      >
        {SITE_CONTENT.hero.title}
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="font-serif-cormorant text-xl md:text-2xl lg:text-3xl italic text-[#7A5B69] mb-12 max-w-xl font-light"
      >
        "{SITE_CONTENT.hero.subtitle}"
      </motion.p>

      {/* Elegant Glass Magnetic Button */}
      {!isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <motion.button
            onClick={onOpen}
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -10px rgba(244, 166, 193, 0.4)' }}
            whileTap={{ scale: 0.96 }}
            className="group relative px-8 py-4 rounded-full glass-panel border border-white/80 text-[#3D2B35] font-medium text-base tracking-wide flex items-center gap-3 overflow-hidden shadow-lg hover:border-[#E8C872] transition-colors"
          >
            {/* Ambient Shimmer Light */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            
            <Heart className="w-5 h-5 text-[#F4A6C1] group-hover:text-[#E8C872] fill-[#F4A6C1]/20 transition-colors" />
            <span>{SITE_CONTENT.hero.buttonText}</span>
            <Sparkles className="w-4 h-4 text-[#E8C872] opacity-80 group-hover:rotate-45 transition-transform" />
          </motion.button>
        </motion.div>
      )}

      {/* Downward indicator after opening */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ repeat: Infinity, repeatType: 'reverse', duration: 1.5 }}
          className="mt-8 text-xs text-[#7A5B69] uppercase tracking-widest flex flex-col items-center gap-2"
        >
          <span>Scroll down into our story</span>
          <div className="w-0.5 h-6 bg-gradient-to-b from-[#F4A6C1] to-transparent rounded-full" />
        </motion.div>
      )}
    </section>
  );
};
