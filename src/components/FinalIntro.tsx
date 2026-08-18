"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { softSpring } from "@/lib/animations";

interface FinalIntroProps {
  onComplete: () => void;
}

const introLines = [
  { text: "Okay...", delay: 1200 },
  { text: "No more jokes.", delay: 1200 },
  { text: "One final question.", delay: 1800 },
];

export default function FinalIntro({ onComplete }: FinalIntroProps) {
  const [step, setStep] = useState(0);

  const advance = useCallback(() => {
    setStep((prev) => {
      const next = prev + 1;
      if (next >= introLines.length) {
        setTimeout(onComplete, 800);
        return prev;
      }
      return next;
    });
  }, [onComplete]);

  useEffect(() => {
    const delay = introLines[step]?.delay ?? 1200;
    const timer = setTimeout(advance, delay);
    return () => clearTimeout(timer);
  }, [step, advance]);

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-dvh px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <AnimatePresence mode="wait">
        <motion.p
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={softSpring}
          className="text-2xl sm:text-3xl font-serif-italic font-bold text-gray-700"
        >
          {introLines[step]?.text}
        </motion.p>
      </AnimatePresence>
    </motion.div>
  );
}
