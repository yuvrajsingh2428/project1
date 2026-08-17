"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeSlideUp, softSpring } from "@/lib/animations";

interface FakeAnalysisProps {
  onComplete: () => void;
}

const steps = [
  { text: "Analyzing answer...", duration: 1800 },
  { text: "Checking compatibility...", duration: 2000 },
  { text: "Consulting highly qualified experts...", duration: 2200 },
  { text: "Result: Suspicious answer detected.", duration: 1500 },
  { text: "Recalculating...", duration: 1800 },
  { text: "Result: You actually like me ❤️", duration: 2500 },
];

export default function FakeAnalysis({ onComplete }: FakeAnalysisProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const advanceStep = useCallback(() => {
    setCurrentStep((prev) => {
      const next = prev + 1;
      if (next >= steps.length) {
        setTimeout(onComplete, 1500);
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

  return (
    <motion.div
      className="flex flex-col items-center justify-center gap-6 p-8 max-w-sm mx-auto"
      variants={fadeSlideUp}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <AnimatePresence mode="wait">
        <motion.p
          key={currentStep}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={softSpring}
          className={`text-lg text-center font-medium ${
            step?.text.startsWith("Result:")
              ? "text-pink-400"
              : "text-white/80"
          }`}
        >
          {step?.text}
        </motion.p>
      </AnimatePresence>

      {/* Progress bar */}
      {!step?.text.startsWith("Result:") && (
        <div className="w-full max-w-xs h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-500 to-orange-400 rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.05 }}
          />
        </div>
      )}

      {step?.text.startsWith("Result:") && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={softSpring}
          className="text-4xl"
        >
          {step.text.includes("❤️") ? "🥰" : "🤔"}
        </motion.div>
      )}
    </motion.div>
  );
}
