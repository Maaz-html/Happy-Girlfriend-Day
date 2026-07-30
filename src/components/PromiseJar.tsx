'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Crown, X } from 'lucide-react';
import { SITE_CONTENT, PromiseItem } from '@/config/content';

export const PromiseJar: React.FC = () => {
  const [selectedPromise, setSelectedPromise] = useState<PromiseItem | null>(null);

  return (
    <section className="relative py-24 px-4 md:px-12 max-w-5xl mx-auto z-10">
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest text-[#F4A6C1] font-semibold"
        >
          For Our Reunion
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif-playfair text-4xl md:text-6xl text-[#3D2B35] mt-2 font-normal"
        >
          Long Distance Promise Jar
        </motion.h2>
        <p className="font-serif-cormorant text-lg text-[#7A5B69] mt-2 italic">
          Click any promise note to reveal what I pledge for when we finally meet
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SITE_CONTENT.promises.map((item: PromiseItem) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelectedPromise(item)}
            className="glass-card p-6 rounded-3xl border border-white/80 shadow-xl cursor-pointer text-center group hover:border-[#E8C872] transition-colors"
          >
            <div className="w-10 h-10 rounded-full glass-panel mx-auto flex items-center justify-center mb-3 text-[#E8C872]">
              <Crown className="w-5 h-5" />
            </div>
            <h3 className="font-serif-playfair text-xl text-[#3D2B35] font-normal group-hover:text-[#F4A6C1] transition-colors">
              {item.title}
            </h3>
            <span className="text-xs uppercase tracking-widest text-[#E8C872] font-semibold mt-2 inline-block">
              Tap to open promise
            </span>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedPromise && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPromise(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-3xl p-8 max-w-md w-full text-center relative border border-white shadow-2xl"
            >
              <button
                onClick={() => setSelectedPromise(null)}
                className="absolute top-4 right-4 p-2 rounded-full glass-panel text-[#3D2B35] hover:bg-pink-100"
              >
                <X className="w-5 h-5" />
              </button>

              <Heart className="w-10 h-10 text-[#F4A6C1] fill-[#F4A6C1] mx-auto mb-4" />

              <h3 className="font-serif-playfair text-2xl text-[#3D2B35] font-normal mb-2">
                {selectedPromise.title}
              </h3>

              <p className="font-serif-cormorant text-xl text-[#7A5B69] italic leading-relaxed">
                "{selectedPromise.promise}"
              </p>

              <div className="mt-6 text-xs uppercase tracking-widest text-[#E8C872] font-semibold flex items-center justify-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Pinky Promise</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
