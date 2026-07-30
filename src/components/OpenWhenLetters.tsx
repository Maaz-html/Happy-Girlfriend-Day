'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart, Moon, Smile, AlertCircle, X, Sparkles } from 'lucide-react';
import { SITE_CONTENT, OpenWhenNote } from '@/config/content';

const ICON_MAP: Record<string, React.ReactNode> = {
  Heart: <Heart className="w-6 h-6 text-[#F4A6C1] fill-[#F4A6C1]" />,
  Apology: <AlertCircle className="w-6 h-6 text-[#E8C872]" />,
  Moon: <Moon className="w-6 h-6 text-purple-400" />,
  Smile: <Smile className="w-6 h-6 text-amber-400" />,
};

export const OpenWhenLetters: React.FC = () => {
  const [selectedNote, setSelectedNote] = useState<OpenWhenNote | null>(null);

  return (
    <section className="relative py-24 px-4 md:px-12 max-w-6xl mx-auto z-10">
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest text-[#F4A6C1] font-semibold"
        >
          For Any Moment
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif-playfair text-4xl md:text-6xl text-[#3D2B35] mt-2 font-normal"
        >
          "Open When..." Envelopes
        </motion.h2>
        <p className="font-serif-cormorant text-lg text-[#7A5B69] mt-2 italic">
          Click any envelope whenever you need a piece of my heart
        </p>
      </div>

      {/* Grid of Virtual Envelopes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SITE_CONTENT.openWhen.map((note: OpenWhenNote) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.04, y: -5 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setSelectedNote(note)}
            className="glass-card p-6 rounded-3xl border border-white/80 shadow-xl cursor-pointer flex flex-col justify-between h-64 text-center group hover:border-[#E8C872] transition-colors relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-[#F4A6C1] to-[#E8C872]" />

            <div className="w-12 h-12 rounded-full glass-panel mx-auto flex items-center justify-center border border-pink-200 group-hover:scale-110 transition-transform">
              {ICON_MAP[note.iconName] || <Mail className="w-6 h-6 text-[#F4A6C1]" />}
            </div>

            <div>
              <h3 className="font-serif-playfair text-xl text-[#3D2B35] font-normal group-hover:text-[#F4A6C1] transition-colors">
                {note.title}
              </h3>
              <p className="font-serif-cormorant text-sm text-[#7A5B69] italic mt-1">
                {note.subtitle}
              </p>
            </div>

            <span className="text-xs uppercase tracking-widest text-[#E8C872] font-semibold flex items-center justify-center gap-1">
              <span>Read Letter</span>
              <Sparkles className="w-3 h-3" />
            </span>
          </motion.div>
        ))}
      </div>

      {/* Modal Popup */}
      <AnimatePresence>
        {selectedNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedNote(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFFBF7] rounded-3xl p-8 max-w-lg w-full text-left relative shadow-2xl border border-pink-200"
            >
              <button
                onClick={() => setSelectedNote(null)}
                className="absolute top-4 right-4 p-2 rounded-full glass-panel text-[#3D2B35] hover:bg-pink-100"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center">
                  {ICON_MAP[selectedNote.iconName]}
                </div>
                <div>
                  <h3 className="font-serif-playfair text-2xl text-[#3D2B35] font-normal">
                    {selectedNote.title}
                  </h3>
                  <span className="text-xs uppercase tracking-widest text-[#E8C872] font-semibold">
                    Written with all my love
                  </span>
                </div>
              </div>

              <p className="font-serif-cormorant text-xl text-[#3D2B35] leading-relaxed italic mb-6">
                "{selectedNote.message}"
              </p>

              <div className="text-right">
                <span className="font-handwriting-vibes text-3xl text-[#F4A6C1]">
                  Yours Always ♡
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
