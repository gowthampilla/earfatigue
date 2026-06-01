"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onStart: () => void;
}

export default function Hero({ onStart }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number] 
      } 
    },
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-4 pt-24 pb-16">
      
      {/* Subtle Background Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[600px] rounded-full bg-white/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[200px] w-[400px] rounded-full bg-neutral-800/20 blur-[100px] pointer-events-none" />

      <motion.div
        className="z-10 flex max-w-4xl flex-col items-center text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/60 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-white/80"></span>
          </span>
          AudioFatigue Wellness Engine
        </motion.div>

        <motion.h1 
          variants={itemVariants}
          className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-5xl font-medium tracking-tight text-transparent sm:text-7xl"
        >
          Your ears may be silently <br className="hidden sm:block" /> exhausting your brain.
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-white/60 sm:text-xl"
        >
          Analyze cognitive audio fatigue from meetings, calls, and daily earphone usage. Discover your auditory burnout risk.
        </motion.p>

        <motion.div variants={itemVariants} className="mt-12">
          <button
            onClick={onStart}
            className="group relative flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-medium text-black transition-all hover:scale-105 active:scale-95"
          >
            Start Analysis
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* Trust Statements */}
        <motion.div 
          variants={itemVariants}
          className="mt-24 grid grid-cols-1 gap-6 border-t border-white/10 pt-10 sm:grid-cols-3 sm:gap-12"
        >
          {["Built for remote workers", "Designed for developers", "Made for heavy headphone users"].map((text, i) => (
            <p key={i} className="text-sm font-light text-white/40">
              {text}
            </p>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}