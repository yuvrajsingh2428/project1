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
      {/* Cute pill badge */}
      <motion.div
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/80 border border-rose-200/60 text-rose-600 text-xs sm:text-sm font-medium mb-6 shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.1 }}
      >
        <span>✨</span>
        <span>A little surprise for you</span>
        <span>✨</span>
      </motion.div>

      {/* Main card */}
      <motion.div
        className="w-full max-w-sm sm:max-w-md mx-auto rounded-3xl bg-white/80 backdrop-blur-xl border border-rose-100 p-8 sm:p-10 shadow-xl shadow-rose-900/5 relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.2 }}
      >
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...softSpring, delay: 0.3 }}
        >
          <span className="text-5xl sm:text-6xl">👀❤️</span>
        </motion.div>

        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-serif-italic font-bold text-gray-800 mb-3 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.4 }}
        >
          Hey you...
        </motion.h1>

        <motion.p
          className="text-base sm:text-lg text-gray-600 mb-8 max-w-xs mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.5 }}
        >
          I have a few very important questions for you.
        </motion.p>

        <motion.button
          onClick={onStart}
          className="group relative w-full sm:w-auto px-9 py-4 rounded-2xl text-base sm:text-lg font-bold text-white overflow-hidden cursor-pointer shadow-lg shadow-rose-400/30 transition-all hover:shadow-xl hover:shadow-rose-400/40"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.6 }}
          {...buttonTap}
        >
          {/* Soft warm gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-rose-400 via-pink-400 to-amber-400 rounded-2xl" />
          {/* Subtle shine line */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
          <span className="relative z-10 flex items-center justify-center gap-2">
            Let&apos;s go
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
