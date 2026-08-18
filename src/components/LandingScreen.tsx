"use client";

import { motion } from "framer-motion";
import { buttonTap, softSpring } from "@/lib/animations";

interface LandingScreenProps {
  onStart: () => void;
}

export default function LandingScreen({ onStart }: LandingScreenProps) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-dvh px-6 text-center relative z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <motion.div
        className="mb-2"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.1 }}
      >
        <span className="text-5xl sm:text-6xl">👀</span>
      </motion.div>

      <motion.h1
        className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 via-rose-400 to-orange-300 bg-clip-text text-transparent mb-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.25 }}
      >
        Hey you...
      </motion.h1>

      <motion.p
        className="text-lg sm:text-xl text-white/60 mb-12 max-w-xs"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.4 }}
      >
        I have a few questions for you.
      </motion.p>

      <motion.button
        onClick={onStart}
        className="group relative px-8 py-4 rounded-2xl text-lg font-semibold text-white overflow-hidden cursor-pointer"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.55 }}
        {...buttonTap}
      >
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-rose-500 to-orange-400 rounded-2xl" />
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
        {/* Glass overlay */}
        <div className="absolute inset-0 rounded-2xl ring-1 ring-white/20 ring-inset" />
        <span className="relative z-10 flex items-center gap-2">
          Let&apos;s go
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            →
          </motion.span>
        </span>
      </motion.button>
    </motion.div>
  );
}
