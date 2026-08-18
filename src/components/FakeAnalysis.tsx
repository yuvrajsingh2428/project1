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
      className="flex flex-col items-center justify-center min-h-dvh px-6 text-center relative z-10"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={softSpring}
    >
      <motion.div className="w-full max-w-md mx-auto rounded-3xl bg-white/[0.06] backdrop-blur-2xl border border-white/15 p-8 sm:p-10 shadow-2xl shadow-purple-950/40 relative overflow-hidden">
        {/* Glow effect */}
        <div className={`absolute -inset-1 rounded-3xl bg-gradient-to-r ${isAlert ? "from-red-500/30 via-rose-500/30 to-orange-500/30" : "from-pink-500/20 via-purple-500/20 to-orange-500/20"} opacity-70 blur-xl pointer-events-none transition-colors duration-500`} />

        {/* Animated Icon */}
        <motion.div
          key={step?.icon}
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={softSpring}
          className="text-5xl sm:text-6xl mb-6 relative z-10"
        >
          {step?.icon}
        </motion.div>

        {/* Step text */}
        <AnimatePresence mode="wait">
          <motion.h3
            key={currentStep}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={softSpring}
            className={`text-xl sm:text-2xl font-bold leading-relaxed mb-6 relative z-10 ${
              isAlert
                ? "text-rose-400 font-extrabold"
                : isFinalResult
                ? "bg-gradient-to-r from-pink-400 via-rose-400 to-orange-300 bg-clip-text text-transparent"
                : "text-white/90"
            }`}
          >
            {step?.text}
          </motion.h3>
        </AnimatePresence>

        {/* Progress Bar */}
        {!isFinalResult && (
          <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/10 relative z-10">
            <motion.div
              className={`h-full rounded-full ${
                isAlert
                  ? "bg-gradient-to-r from-red-500 to-rose-500 animate-pulse"
                  : "bg-gradient-to-r from-pink-500 via-rose-500 to-orange-400"
              }`}
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.05 }}
            />
          </div>
        )}

        {/* Pulse scanner ring effect */}
        {!isFinalResult && (
          <motion.div
            className="w-16 h-16 rounded-full border-2 border-pink-400/40 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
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
