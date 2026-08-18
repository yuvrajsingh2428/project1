"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { softSpring } from "@/lib/animations";

interface FakeAnalysisProps {
  onComplete: () => void;
}

const steps = [
  { text: "Scanning answer logic...", duration: 1600, icon: "🔍" },
  { text: "Checking relationship database...", duration: 1800, icon: "💻" },
  { text: "Consulting relationship experts...", duration: 2000, icon: "🧐" },
  { text: "ALERT: Suspicious answer detected! 🚨", duration: 1600, icon: "⚠️" },
  { text: "Recalculating truth vector...", duration: 1800, icon: "⚙️" },
  { text: "RESULT OVERRIDE: You actually love my nonsense! 🥰❤️", duration: 2400, icon: "🎉" },
];

export default function FakeAnalysis({ onComplete }: FakeAnalysisProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const advanceStep = useCallback(() => {
    setCurrentStep((prev) => {
      const next = prev + 1;
      if (next >= steps.length) {
        setTimeout(onComplete, 1400);
        return prev;
      }
      setProgress(0);
      return next;
    });
  }, [onComplete]);

  useEffect(() => {
    const step = steps[currentStep];
    if (!step) return;

    const interval = 30;
    const increments = step.duration / interval;
    let count = 0;

    const timer = setInterval(() => {
      count++;
      setProgress(Math.min((count / increments) * 100, 100));
      if (count >= increments) {
        clearInterval(timer);
        setTimeout(advanceStep, 300);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [currentStep, advanceStep]);

  const step = steps[currentStep];
  const isAlert = step?.text.includes("ALERT") || step?.text.includes("Suspicious");
  const isFinalResult = step?.text.includes("RESULT OVERRIDE");

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-dvh px-4 sm:px-6 text-center relative z-10 py-10"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={softSpring}
    >
      <motion.div className="w-full max-w-sm sm:max-w-md md:max-w-lg mx-auto rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border-2 border-white ring-1 ring-rose-200/60 pt-10 pb-9 px-6 sm:px-10 shadow-[0_25px_60px_-15px_rgba(231,111,113,0.25)] relative preserve-3d">
        {/* Glow effect */}
        <div className={`absolute -inset-1 rounded-[2.5rem] bg-gradient-to-r ${isAlert ? "from-red-200/50 via-rose-200/50 to-orange-200/50" : "from-rose-100/50 via-pink-100/50 to-amber-100/50"} opacity-70 blur-xl pointer-events-none transition-colors duration-500`} />

        {/* Floating Tape Badge */}
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-32 h-8 bg-rose-200/90 border border-rose-300/60 rounded-md transform rotate-1 backdrop-blur-md shadow-md flex items-center justify-center z-20">
          <span className="text-[11px] uppercase font-extrabold text-rose-800 tracking-wider">
            🚨 LOVE SCANNER
          </span>
        </div>

        {/* Animated Icon */}
        <motion.div
          key={step?.icon}
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={softSpring}
          className="text-5xl sm:text-6xl mb-6 relative z-10 mt-2"
        >
          {step?.icon}
        </motion.div>

        {/* Step text — Unclipped & Padded */}
        <AnimatePresence mode="wait">
          <motion.h3
            key={currentStep}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={softSpring}
            className={`text-xl sm:text-2xl md:text-3xl font-serif-italic font-extrabold leading-normal mb-6 relative z-10 break-words px-2 ${
              isAlert
                ? "text-rose-500"
                : isFinalResult
                ? "text-rose-600"
                : "text-gray-800"
            }`}
          >
            {step?.text}
          </motion.h3>
        </AnimatePresence>

        {/* Progress Bar */}
        {!isFinalResult && (
          <div className="w-full h-3.5 bg-rose-50 rounded-full overflow-hidden p-0.5 border border-rose-100 relative z-10 shadow-inner">
            <motion.div
              className={`h-full rounded-full ${
                isAlert
                  ? "bg-gradient-to-r from-red-400 to-rose-500 animate-pulse"
                  : "bg-gradient-to-r from-rose-400 via-pink-400 to-amber-400"
              }`}
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.05 }}
            />
          </div>
        )}

        {/* Pulse scanner ring effect */}
        {!isFinalResult && (
          <motion.div
            className="w-16 h-16 rounded-full border-2 border-rose-300/40 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            animate={{
              scale: [1, 2.2, 1],
              opacity: [0.6, 0, 0.6],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}
