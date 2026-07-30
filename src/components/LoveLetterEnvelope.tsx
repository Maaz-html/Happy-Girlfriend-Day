'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Sparkles, Heart } from 'lucide-react';
import { SITE_CONTENT } from '@/config/content';

export const LoveLetterEnvelope: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="relative py-28 px-4 md:px-12 max-w-4xl mx-auto z-10 text-center">
      {/* Title */}
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest text-[#F4A6C1] font-semibold"
        >
          Sealed With A Kiss
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif-playfair text-4xl md:text-6xl text-[#3D2B35] mt-2 font-normal"
        >
          A Secret Love Letter
        </motion.h2>
        <p className="font-serif-cormorant text-lg text-[#7A5B69] mt-2 italic">
          Click the golden wax seal to open your letter
        </p>
      </div>

      {/* Envelope Interactive Box */}
      <div className="relative max-w-xl mx-auto min-h-[420px] flex justify-center items-center">
        {!isOpen ? (
          /* Sealed Envelope Front */
          <motion.div
            onClick={() => setIsOpen(true)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="w-full h-80 glass-card rounded-3xl p-8 flex flex-col justify-center items-center border border-white shadow-2xl cursor-pointer relative overflow-hidden group"
          >
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#FADADD]/60 to-transparent clip-triangle" />

            {/* Wax Seal Button */}
            <div className="w-16 h-16 rounded-full bg-[#E8C872] shadow-lg flex items-center justify-center border-2 border-white group-hover:scale-110 transition-transform mb-4">
              <Heart className="w-8 h-8 text-white fill-white" />
            </div>

            <span className="font-serif-playfair text-xl text-[#3D2B35] tracking-wide">
              To: The Love of My Life
            </span>
            <span className="font-serif-cormorant text-sm text-[#7A5B69] italic mt-1">
              (Click to break seal)
            </span>
          </motion.div>
        ) : (
          /* Opened Letter Paper */
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-[#FFFBF7] p-8 md:p-12 rounded-3xl shadow-2xl border border-pink-200 text-left relative"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-xs uppercase tracking-widest text-[#7A5B69] hover:text-[#F4A6C1]"
            >
              Close Letter
            </button>

            {/* Salutation */}
            <h3 className="font-handwriting-allura text-4xl text-[#F4A6C1] mb-6">
              {SITE_CONTENT.letter.salutation}
            </h3>

            {/* Letter Body */}
            {SITE_CONTENT.letter.paragraphs.map((para, i) => (
              <p
                key={i}
                className="font-serif-cormorant text-xl md:text-2xl text-[#3D2B35] leading-relaxed mb-6 font-normal"
              >
                {para}
              </p>
            ))}

            {/* Closing & Signature */}
            <div className="mt-8 text-right">
              <p className="font-serif-cormorant text-lg text-[#7A5B69] italic">
                {SITE_CONTENT.letter.closing}
              </p>
              <span className="font-handwriting-vibes text-4xl text-[#F4A6C1]">
                {SITE_CONTENT.letter.signature}
              </span>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
