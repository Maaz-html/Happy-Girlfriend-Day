'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SITE_CONTENT } from '@/config/content';

export const FavoritePersonSection: React.FC = () => {
  return (
    <section className="relative py-28 px-6 md:px-12 max-w-4xl mx-auto text-center z-10">
      {/* Soft Glow Ambient Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#FADADD]/40 rounded-full blur-3xl -z-10" />

      {/* Large Handwritten Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1 }}
      >
        <h2 className="font-handwriting-vibes text-6xl md:text-8xl text-[#F4A6C1] mb-6 drop-shadow-sm">
          {SITE_CONTENT.favoritePerson.heading}
        </h2>
      </motion.div>

      {/* Elegant Paragraph Glass Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="glass-card rounded-3xl p-8 md:p-12 text-left relative overflow-hidden shadow-xl border border-white/70"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#E8C872] to-transparent opacity-60" />

        <p className="font-serif-cormorant text-xl md:text-2xl text-[#3D2B35] leading-relaxed mb-6 font-normal">
          {SITE_CONTENT.favoritePerson.messageParagraph1}
        </p>

        <p className="font-serif-cormorant text-xl md:text-2xl text-[#3D2B35] leading-relaxed mb-8 font-normal">
          {SITE_CONTENT.favoritePerson.messageParagraph2}
        </p>

        <div className="text-right">
          <span className="font-handwriting-vibes text-3xl md:text-4xl text-[#F4A6C1]">
            {SITE_CONTENT.favoritePerson.signature}
          </span>
        </div>
      </motion.div>
    </section>
  );
};
