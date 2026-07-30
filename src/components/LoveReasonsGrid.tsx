'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { SITE_CONTENT, ReasonItem } from '@/config/content';

export const LoveReasonsGrid: React.FC = () => {
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  const toggleFlip = (id: number) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="relative py-28 px-4 md:px-12 max-w-7xl mx-auto z-10">
      {/* Title */}
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest text-[#F4A6C1] font-semibold"
        >
          Endless Admiration
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif-playfair text-4xl md:text-6xl text-[#3D2B35] mt-2 font-normal"
        >
          30 Reasons Why I Love You
        </motion.h2>
        <p className="font-serif-cormorant text-lg text-[#7A5B69] mt-2 italic">
          Hover or tap any card to reveal the sweet truth inside
        </p>
      </div>

      {/* 30 Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {SITE_CONTENT.reasons.map((reason: ReasonItem, idx: number) => {
          const isFlipped = !!flippedCards[reason.id];

          return (
            <div
              key={reason.id}
              className="h-44 perspective-1000 cursor-pointer"
              onMouseEnter={() => toggleFlip(reason.id)}
              onMouseLeave={() => toggleFlip(reason.id)}
              onClick={() => toggleFlip(reason.id)}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (idx % 10) * 0.04 }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative w-full h-full duration-500"
              >
                {/* Front Side */}
                <div className="absolute inset-0 backface-hidden glass-card rounded-2xl p-4 flex flex-col justify-between items-center text-center border border-white/80 shadow-md">
                  <span className="text-xs font-semibold text-[#E8C872] self-start">
                    #{reason.id < 10 ? `0${reason.id}` : reason.id}
                  </span>
                  <div className="flex flex-col items-center">
                    <Heart className="w-6 h-6 text-[#F4A6C1] fill-[#F4A6C1]/30 mb-2" />
                    <h3 className="font-serif-playfair text-base md:text-lg text-[#3D2B35] font-normal leading-snug">
                      {reason.frontTitle}
                    </h3>
                  </div>
                  <Sparkles className="w-3.5 h-3.5 text-[#F4A6C1]/50 self-end" />
                </div>

                {/* Back Side */}
                <div
                  className="absolute inset-0 backface-hidden rounded-2xl p-4 flex flex-col justify-center items-center text-center glass-panel-dark border border-[#F4A6C1]/40 shadow-xl"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <p className="font-serif-cormorant text-sm md:text-base text-[#FFF9FB] italic leading-snug">
                    "{reason.backSentence}"
                  </p>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
