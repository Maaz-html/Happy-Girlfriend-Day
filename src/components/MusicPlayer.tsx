'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Disc, Volume2, VolumeX } from 'lucide-react';
import { SITE_CONTENT } from '@/config/content';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <audio ref={audioRef} src={SITE_CONTENT.music.audioSrc} loop />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel p-3 pr-5 rounded-full border border-white/80 shadow-2xl flex items-center gap-4 bg-white/70 backdrop-blur-lg"
      >
        {/* Spinning Vinyl Animation */}
        <div className="relative w-12 h-12 flex items-center justify-center">
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
            className="w-12 h-12 rounded-full bg-neutral-900 border-2 border-amber-200/50 flex items-center justify-center shadow-md relative overflow-hidden"
          >
            <Disc className="w-8 h-8 text-neutral-400 opacity-60" />
            <div className="w-4 h-4 rounded-full bg-[#F4A6C1] absolute border border-white" />
          </motion.div>
        </div>

        {/* Track Title Info */}
        <div className="hidden sm:block text-left pr-2">
          <h4 className="font-serif-playfair text-sm font-semibold text-[#3D2B35] leading-none">
            {SITE_CONTENT.music.title}
          </h4>
          <p className="font-serif-cormorant text-xs text-[#7A5B69] italic mt-1">
            {SITE_CONTENT.music.artist}
          </p>
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="p-2.5 rounded-full bg-[#F4A6C1] text-white hover:bg-[#E8C872] transition-colors shadow-sm"
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
        </button>

        {/* Mute Button */}
        <button
          onClick={toggleMute}
          className="p-2 rounded-full text-[#7A5B69] hover:text-[#3D2B35] transition-colors"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </motion.div>
    </div>
  );
};
