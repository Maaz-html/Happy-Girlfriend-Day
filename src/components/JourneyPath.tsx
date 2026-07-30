'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Compass, Home, Crown, X } from 'lucide-react';
import { SITE_CONTENT, JourneyMilestone } from '@/config/content';

const ICON_MAP: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-5 h-5 text-[#E8C872]" />,
  Heart: <Heart className="w-5 h-5 text-[#F4A6C1] fill-[#F4A6C1]" />,
  Compass: <Compass className="w-5 h-5 text-[#E8C872]" />,
  Home: <Home className="w-5 h-5 text-[#F4A6C1]" />,
  Crown: <Crown className="w-5 h-5 text-[#E8C872]" />,
};

export const JourneyPath: React.FC = () => {
  const [activeMilestone, setActiveMilestone] = useState<JourneyMilestone | null>(null);

  return (
    <section className="relative py-28 px-4 md:px-12 max-w-5xl mx-auto z-10">
      {/* Title */}
      <div className="text-center mb-20">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest text-[#F4A6C1] font-semibold"
        >
          Winding Path
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif-playfair text-4xl md:text-6xl text-[#3D2B35] mt-2 font-normal"
        >
          Our Journey Together
        </motion.h2>
        <p className="font-serif-cormorant text-lg text-[#7A5B69] mt-2 italic">
          Click any glowing milestone star along our path
        </p>
      </div>

      {/* Interactive Path Container */}
      <div className="relative py-12 flex flex-col items-center">
        {/* Winding Glowing Path SVG */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none stroke-[#F4A6C1]/40"
          preserveAspectRatio="none"
          viewBox="0 0 100 500"
        >
          <path
            d="M 50,0 Q 80,100 50,200 T 50,400 T 50,500"
            fill="none"
            strokeWidth="3"
            strokeDasharray="6 6"
          />
        </svg>

        {/* Milestones List */}
        <div className="w-full space-y-24">
          {SITE_CONTENT.journey.map((m: JourneyMilestone, idx: number) => {
            const alignLeft = idx % 2 === 0;

            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`relative flex items-center justify-between w-full ${
                  alignLeft ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Milestone Node Button */}
                <div className="w-full md:w-1/2 flex justify-center md:justify-end px-4">
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveMilestone(m)}
                    className="glass-panel p-6 rounded-3xl border border-white/80 shadow-xl text-left max-w-sm w-full group hover:border-[#E8C872] transition-colors relative"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-[#E8C872] uppercase tracking-wider">
                        {m.date}
                      </span>
                      <div className="p-2 rounded-full glass-panel">
                        {ICON_MAP[m.icon] || <Sparkles className="w-4 h-4 text-[#E8C872]" />}
                      </div>
                    </div>
                    <h3 className="font-serif-playfair text-xl text-[#3D2B35] font-normal group-hover:text-[#F4A6C1] transition-colors">
                      {m.title}
                    </h3>
                    <p className="font-serif-cormorant text-base text-[#7A5B69] mt-1">
                      {m.summary}
                    </p>
                  </motion.button>
                </div>

                <div className="hidden md:block w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Floating Popup Modal */}
      <AnimatePresence>
        {activeMilestone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMilestone(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-dark rounded-3xl p-8 max-w-lg w-full text-white relative shadow-2xl border border-[#F4A6C1]/30"
            >
              <button
                onClick={() => setActiveMilestone(null)}
                className="absolute top-4 right-4 p-2 rounded-full glass-panel text-white hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-full glass-panel bg-white/10">
                  {ICON_MAP[activeMilestone.icon]}
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#E8C872]">
                    {activeMilestone.date}
                  </span>
                  <h3 className="font-serif-playfair text-2xl text-white font-normal">
                    {activeMilestone.title}
                  </h3>
                </div>
              </div>

              <p className="font-serif-cormorant text-xl text-pink-100 leading-relaxed italic mt-4">
                "{activeMilestone.details}"
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
