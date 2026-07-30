'use client';

import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'framer-motion';

import { AmbientBackground } from '@/components/AmbientBackground';
import { CustomCursor } from '@/components/CustomCursor';
import { LandingHero } from '@/components/LandingHero';
import { LdrDistanceTracker } from '@/components/LdrDistanceTracker';
import { FavoritePersonSection } from '@/components/FavoritePersonSection';
import { OpenWhenLetters } from '@/components/OpenWhenLetters';
import { LoveReasonsGrid } from '@/components/LoveReasonsGrid';
import { VirtualHugButton } from '@/components/VirtualHugButton';
import { JourneyPath } from '@/components/JourneyPath';
import { PromiseJar } from '@/components/PromiseJar';
import { MusicPlayer } from '@/components/MusicPlayer';
import { LoveLetterEnvelope } from '@/components/LoveLetterEnvelope';
import { InteractiveNightSky } from '@/components/InteractiveNightSky';
import { EasterEggs } from '@/components/EasterEggs';
import { Footer } from '@/components/Footer';

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const handleOpenHeart = () => {
    setIsOpen(true);
    setTimeout(() => {
      window.scrollTo({ top: window.innerHeight * 0.7, behavior: 'smooth' });
    }, 300);
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Ambient Canvas Layer */}
      <AmbientBackground />

      {/* Follower Cursor */}
      <CustomCursor />

      {/* Easter Egg Event Listener */}
      <EasterEggs />

      {/* Music Player playing 'Belong Together' */}
      <MusicPlayer />

      {/* Landing Hero */}
      <LandingHero isOpen={isOpen} onOpen={handleOpenHeart} />

      {/* Unfolding LDR Sections */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* LDR Distance Tracker */}
            <LdrDistanceTracker />

            {/* Section 1: To My Favorite Person (Includes Apology) */}
            <FavoritePersonSection />

            {/* Virtual "Open When..." Letters */}
            <OpenWhenLetters />

            {/* 30 Reasons Why I Love You Grid */}
            <LoveReasonsGrid />

            {/* Virtual Hug Button */}
            <VirtualHugButton />

            {/* Long Distance Journey Path */}
            <JourneyPath />

            {/* Promise Jar */}
            <PromiseJar />

            {/* Sealed Love Letter Envelope (Includes Apology Note) */}
            <LoveLetterEnvelope />

            {/* Interactive Night Sky */}
            <InteractiveNightSky />

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
