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
      {/* Proper Floating Card Container */}
      <motion.div
        className="w-full max-w-sm sm:max-w-md mx-auto rounded-[2.5rem] bg-white/90 backdrop-blur-2xl border-2 border-white ring-1 ring-rose-200/60 p-8 sm:p-10 shadow-[0_22px_60px_-15px_rgba(231,111,113,0.25)] relative overflow-hidden"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ ...softSpring, delay: 0.15 }}
      >
        {/* Decorative Washi Tape Accent */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-rose-200/70 border border-rose-300/40 rounded-sm transform -rotate-2 backdrop-blur-sm shadow-sm flex items-center justify-center">
          <span className="text-[10px] uppercase font-bold text-rose-700 tracking-wider">
            💌 FOR MY GIRL
          </span>
        </div>

        {/* Card Glossy Sheen Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent pointer-events-none" />

        {/* Emoji Icon Header */}
        <motion.div
          className="mb-4 mt-2 relative z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...softSpring, delay: 0.3 }}
        >
          <span className="text-5xl sm:text-6xl inline-block drop-shadow-md">👀❤️</span>
        </motion.div>

        {/* Question Title */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-serif-italic font-extrabold text-gray-800 mb-3 leading-tight relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.4 }}
        >
          Hey you...
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-base sm:text-lg text-gray-600 mb-8 max-w-xs mx-auto leading-relaxed relative z-10 font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.5 }}
        >
          I have a few very important questions for you.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          onClick={onStart}
          className="group relative w-full sm:w-auto px-9 py-4 rounded-2xl text-base sm:text-lg font-extrabold text-white overflow-hidden cursor-pointer shadow-lg shadow-rose-400/35 transition-all hover:shadow-xl hover:shadow-rose-400/50 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.6 }}
          {...buttonTap}
        >
          {/* Gradient fill */}
          <div className="absolute inset-0 bg-gradient-to-r from-rose-400 via-pink-400 to-amber-400 rounded-2xl" />
          {/* Shine animation */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
          <span className="relative z-10 flex items-center justify-center gap-2">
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
    </motion.div>
  );
}
