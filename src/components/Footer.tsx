'use client';

import React from 'react';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative py-16 px-4 text-center z-10 border-t border-[#F4A6C1]/20">
      <div className="flex items-center justify-center gap-2 font-serif-cormorant text-lg text-[#7A5B69] italic">
        <span>Made with</span>
        <Heart className="w-4 h-4 text-[#F4A6C1] fill-[#F4A6C1] animate-pulse" />
        <span>just for you.</span>
      </div>
      <p className="text-xs text-[#7A5B69]/60 uppercase tracking-widest mt-2">
        National Girlfriend's Day • August 1st
      </p>
    </footer>
  );
};
