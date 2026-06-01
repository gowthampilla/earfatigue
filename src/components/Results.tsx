"use client";

import { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Activity, Brain, Shield, Clock, RefreshCcw, Headphones, Waves, Wind, Zap } from "lucide-react";

interface ResultsProps {
  score: number;
  answers: number[]; // [hours, meetings, exhaustion, focus, volume, continuous]
  onRestart: () => void;
}

// --- Helper Component for AI Typing Effect ---
const TypewriterText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const words = text.split(" ");
  return (
    <motion.p className="text-white/70 font-light leading-relaxed">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: "blur(4px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.4, delay: delay + i * 0.05 }}
          className="inline-block mr-1"
        >
          {word}
        </motion.span>
      ))}
    </motion.p>
  );
};

// --- Helper Component for Animated Numbers ---
const AnimatedNumber = ({ value, duration = 2 }: { value: number; duration?: number }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  
  useEffect(() => {
    const controls = animate(count, value, { duration, ease: [0.16, 1, 0.3, 1] });
    return controls.stop;
  }, [value, count, duration]);

  return <motion.span>{rounded}</motion.span>;
};

export default function Results({ score, answers = [0, 0, 0, 0, 0, 0], onRestart }: ResultsProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [aiData, setAiData] = useState<{
    insights: string[];
    banner: string;
    projection: string;
  } | null>(null);

  // --- Core Intelligence & Logic ---
  
  // Calculate dynamic data based on severity
  const volumeLevel = answers[4]; // 0 to 3
  const continuousUsage = answers[5]; // 0 to 3
  
  // Baseline age 24 + fatigue penalty + volume penalty
  const hearingAge = 24 + Math.floor(score / 3) + (volumeLevel * 3);
  const recoveryMins = score > 20 ? Math.floor(score * 0.8) : 0;

  // Determine severity tier
  const isLow = score <= 30;
  const isMod = score > 30 && score <= 60;
  const isHigh = score > 60;

  // Dynamic Theme Colors
  const theme = isLow 
    ? { ring: "stroke-emerald-400", bg: "from-emerald-900/20", glow: "shadow-emerald-500/20", text: "text-emerald-400" }
    : isMod 
    ? { ring: "stroke-amber-400", bg: "from-amber-900/20", glow: "shadow-amber-500/20", text: "text-amber-400" }
    : { ring: "stroke-rose-500", bg: "from-rose-900/20", glow: "shadow-rose-500/20", text: "text-rose-400" };

  // Premium Labels
  const statusLabel = isLow ? "Auditory Workload Balanced" : isMod ? "Cognitive Strain Detected" : "Auditory Overload Observed";
  const focusLabel = isLow ? "Focus Stability Healthy" : isMod ? "Focus Instability Rising" : "Neural Depletion Critical";

  // Real API Call with Graceful Local Fallback
  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ score, answers }),
        });
        const data = await res.json();
        
        if (data.insights && data.insights.length > 0) {
          setAiData({
            insights: data.insights,
            banner: isHigh ? "Your cognitive audio load is currently elevated." : isMod ? "Recovery intervention is recommended." : "Your auditory cognitive baseline is stable.",
            projection: isHigh ? "If current audio patterns continue, cognitive fatigue risk will compound." : "Sustained habits indicate long-term neural resilience."
          });
        } else {
          throw new Error("Fallback required");
        }
      } catch (error) {
        // GRACEFUL FALLBACK: Never show errors. Generate intelligent local insights.
        setTimeout(() => {
          setAiData({
            insights: isHigh 
              ? ["Continuous audio exposure patterns indicate elevated cognitive fatigue.", "Back-to-back listening sessions are severely reducing your mental recovery efficiency.", "Lowering volume immediately will stabilize neural focus."]
              : isMod 
              ? ["Your listening behavior shows moderate but compounding cognitive strain.", "Focus consistency may fluctuate during your prolonged afternoon audio sessions.", "Introducing micro-breaks can restore optimal auditory processing."]
              : ["Your auditory workload appears balanced and well-managed.", "Healthy neural recovery intervals detected in your daily routine.", "Current volume levels are preserving long-term hearing health."],
            banner: isHigh ? "Immediate recovery intervention is recommended." : isMod ? "Auditory stress patterns indicate mild focus strain." : "Auditory cognitive baseline is optimal.",
            projection: isHigh ? "Without intervention, sustained high meeting density will impact long-term focus quality." : "Current audio patterns support sustainable long-term cognitive health."
          });
        }, 1500);
      } finally {
        setTimeout(() => setIsAnalyzing(false), 2000); // Ensure minimum load time for dramatic effect
      }
    };

    fetchInsights();
  }, [score, answers, isHigh, isMod]);

  // --- Loading State ---
  if (isAnalyzing || !aiData) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-white/5 to-transparent blur-3xl opacity-50" />
        <motion.div 
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.98, 1, 0.98] }} 
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="flex flex-col items-center gap-8 z-10"
        >
          <div className="relative flex h-16 w-16 items-center justify-center">
            <div className="absolute h-full w-full rounded-full border-t-2 border-l-2 border-white/20 animate-spin" />
            <div className="absolute h-10 w-10 rounded-full border-b-2 border-r-2 border-white/60 animate-spin-reverse" />
            <div className="h-2 w-2 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] animate-pulse" />
          </div>
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-white/60">
              Neural Processing
            </p>
            <p className="text-xs font-light text-white/30">Synthesizing cognitive load data...</p>
          </div>
        </motion.div>
      </div>
    );
  }

  // Circular progress math
  const radius = 110;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
      className="relative flex min-h-screen flex-col items-center bg-black px-4 py-16 sm:py-24 overflow-hidden"
    >
      {/* Background Gradients */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[1000px] bg-gradient-radial ${theme.bg} to-transparent blur-[120px] opacity-40 pointer-events-none`} />

      <div className="z-10 w-full max-w-5xl">
        
        {/* Emotional Summary Banner */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="mb-12 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center backdrop-blur-md"
        >
          <p className="text-sm font-light tracking-wide text-white/80">{aiData.banner}</p>
        </motion.div>

        {/* Top Section: Ring & Insights */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-24 mb-16">
          
          {/* Animated Score Ring */}
          <div className="flex flex-col items-center justify-center relative">
            <svg className="h-72 w-72 -rotate-90 transform drop-shadow-2xl" viewBox="0 0 256 256">
              <circle cx="128" cy="128" r={radius} fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="4" />
              <motion.circle
                cx="128" cy="128" r={radius} fill="transparent"
                stroke="currentColor" strokeWidth="6" strokeLinecap="round"
                className={theme.ring}
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-7xl font-light text-white tracking-tighter">
                <AnimatedNumber value={score} duration={2} />
              </span>
              <span className={`text-xs font-medium uppercase tracking-[0.15em] mt-2 ${theme.text}`}>
                Cognitive Load
              </span>
            </div>
          </div>

          {/* AI Typing Insights */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="text-xl font-medium text-white mb-2 flex items-center gap-2">
                <Zap className="h-4 w-4 text-white/50" />
                System Analysis
              </h3>
              <div className="h-px w-full bg-gradient-to-r from-white/20 to-transparent" />
            </div>
            
            <ul className="flex flex-col gap-6">
              {aiData.insights.map((insight, idx) => (
                <li key={idx} className="flex gap-4">
                  <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${isHigh ? 'bg-rose-500' : 'bg-white/40'} shadow-lg`} />
                  <TypewriterText text={insight} delay={1 + (idx * 0.8)} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Middle Section: Shock-Factor Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }}
            className={`relative overflow-hidden flex flex-col gap-2 rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md ${isHigh ? theme.glow : ''}`}
          >
            <Headphones className="h-5 w-5 text-white/40 mb-2" />
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">Auditory Stress Index</p>
            <p className="text-5xl font-light text-white mt-1">
              <AnimatedNumber value={hearingAge} duration={2.5} /> <span className="text-lg text-white/30 tracking-normal">Score</span>
            </p>
            <p className="text-sm font-light text-white/50 mt-4">Calculated via volume intensity and continuous exposure duration.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7 }}
            className="flex flex-col gap-2 rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md"
          >
            <Clock className="h-5 w-5 text-white/40 mb-2" />
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">Required Neural Recovery</p>
            <p className="text-5xl font-light text-white mt-1">
              <AnimatedNumber value={recoveryMins} duration={2.5} /> <span className="text-lg text-white/30 tracking-normal">mins</span>
            </p>
            <p className="text-sm font-light text-white/50 mt-4">Target zero-stimulation ambient environments to reset baseline.</p>
          </motion.div>
        </div>

        {/* Status Labels & Weekly Projection */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-16"
        >
          <div className="flex flex-col justify-center rounded-2xl border border-white/5 bg-white/[0.02] p-6">
            <p className="text-xs font-medium uppercase tracking-widest text-white/30 mb-1">Current State</p>
            <p className="text-sm font-light text-white/80">{statusLabel}</p>
          </div>
          <div className="flex flex-col justify-center rounded-2xl border border-white/5 bg-white/[0.02] p-6">
            <p className="text-xs font-medium uppercase tracking-widest text-white/30 mb-1">Focus Integrity</p>
            <p className="text-sm font-light text-white/80">{focusLabel}</p>
          </div>
          <div className="flex flex-col justify-center rounded-2xl border border-white/5 bg-white/[0.02] p-6">
            <p className="text-xs font-medium uppercase tracking-widest text-white/30 mb-1">Weekly Projection</p>
            <p className="text-sm font-light text-white/80">{aiData.projection}</p>
          </div>
        </motion.div>

        {/* AI Recovery Protocol */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}>
          <h3 className="text-xl font-medium text-white mb-6 flex items-center gap-2">
            <Shield className="h-4 w-4 text-white/50" />
            Recovery Protocol
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { title: "Immediate Action", icon: Zap, desc: isHigh ? "Remove headphones immediately for 15 mins." : "Lower volume by 10% for the next hour." },
              { title: "Focus Optimization", icon: Brain, desc: "Block 30 minutes of deep work with absolute silence." },
              { title: "Long-Term Routine", icon: Waves, desc: "Implement the 45/15 rule: 45m audio, 15m ambient silence." },
            ].map((protocol, idx) => (
              <div key={idx} className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/10">
                <protocol.icon className="h-5 w-5 text-white/60" />
                <h4 className="text-sm font-medium text-white">{protocol.title}</h4>
                <p className="text-xs font-light text-white/50 leading-relaxed">{protocol.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8 }}
          className="mt-20 flex flex-col items-center gap-4 sm:flex-row sm:justify-center border-t border-white/10 pt-16"
        >
         
          <button 
            onClick={onRestart}
            className="group flex w-full items-center justify-center gap-3 rounded-full border border-white/20 bg-transparent px-8 py-4 text-sm font-medium text-white transition-all hover:bg-white/5 active:scale-95 sm:w-auto"
          >
            <RefreshCcw className="h-4 w-4 transition-transform group-hover:rotate-180 duration-500" />
            Recalibrate
          </button>
        </motion.div>

        {/* Disclaimer */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }} className="mt-24 text-center pb-12">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">
            AudioFatigue Systems V1.0 • Performance Insights Only • Not Medical Advice
          </p>
        </motion.div>

      </div>
    </motion.div>
  );
}