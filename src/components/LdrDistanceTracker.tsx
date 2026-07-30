'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Heart, MapPin } from 'lucide-react';
import { SITE_CONTENT } from '@/config/content';

export const LdrDistanceTracker: React.FC = () => {
  return (
    <section className="relative py-20 px-4 md:px-12 max-w-4xl mx-auto z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card rounded-3xl p-6 md:p-10 border border-white/80 shadow-2xl relative overflow-hidden"
      >
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#F4A6C1] font-semibold mb-6">
          <Compass className="w-4 h-4 text-[#E8C872] animate-spin" style={{ animationDuration: '10s' }} />
          <span>Long Distance Connection</span>
        </div>

        {/* Dual City Visual */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 md:gap-12 my-6">
          {/* Your Side */}
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full glass-panel flex items-center justify-center mb-3 shadow-inner border border-pink-200">
              <MapPin className="w-6 h-6 text-[#F4A6C1]" />
            </div>
            <span className="font-serif-playfair text-xl text-[#3D2B35] font-normal">
              {SITE_CONTENT.ldrTracker.yourLocation}
            </span>
            <span className="text-xs text-[#7A5B69] italic">Thinking of you constant</span>
          </div>

          {/* Connected Heart Beam */}
          <div className="flex-1 w-full flex flex-col items-center relative">
            <div className="w-full h-0.5 bg-gradient-to-r from-[#F4A6C1] via-[#E8C872] to-[#F4A6C1] relative rounded-full">
              <motion.div
                animate={{ x: ['0%', '100%', '0%'] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -top-3 -ml-3"
              >
                <Heart className="w-6 h-6 text-[#F4A6C1] fill-[#F4A6C1] drop-shadow-md" />
              </motion.div>
            </div>
            <span className="text-xs uppercase tracking-widest text-[#E8C872] font-semibold mt-4">
              Connected By Love
            </span>
          </div>

          {/* Her Side */}
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full glass-panel flex items-center justify-center mb-3 shadow-inner border border-amber-200">
              <MapPin className="w-6 h-6 text-[#E8C872]" />
            </div>
            <span className="font-serif-playfair text-xl text-[#3D2B35] font-normal">
              {SITE_CONTENT.ldrTracker.herLocation}
            </span>
            <span className="text-xs text-[#7A5B69] italic">Where my heart lives</span>
          </div>
        </div>

        <p className="font-serif-cormorant text-lg md:text-xl text-[#7A5B69] text-center italic mt-6">
          "{SITE_CONTENT.ldrTracker.distanceSubtitle}"
        </p>
      </motion.div>
    </section>
  );
};
