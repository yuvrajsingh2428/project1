"use client";

import { motion } from "framer-motion";
import { buttonTap, softSpring } from "@/lib/animations";

interface LandingScreenProps {
  onStart: () => void;
}

export default function LandingScreen({ onStart }: LandingScreenProps) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-dvh px-4 sm:px-6 text-center relative z-10 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
    >
      {/* 3D Elevated Card Wrapper */}
      <motion.div
        className="w-full max-w-sm sm:max-w-md md:max-w-lg mx-auto rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border-2 border-white ring-1 ring-rose-200/60 pt-10 pb-9 px-6 sm:px-10 shadow-[0_25px_60px_-15px_rgba(231,111,113,0.25)] relative preserve-3d"
        initial={{ opacity: 0, y: 40, scale: 0.95, rotateX: 6 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
        whileHover={{ scale: 1.02, rotateY: 1.5, rotateX: -1.5 }}
        transition={{ ...softSpring, delay: 0.15 }}
      >
        {/* Floating Washi Tape Stamp */}
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-32 h-8 bg-rose-200/90 border border-rose-300/60 rounded-md transform -rotate-2 backdrop-blur-md shadow-md flex items-center justify-center z-20">
          <span className="text-[11px] uppercase font-extrabold text-rose-800 tracking-wider">
            💌 FOR MY GIRL
          </span>
        </div>

        {/* Emoji Icon */}
        <motion.div
          className="mb-4 mt-2 relative z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...softSpring, delay: 0.3 }}
        >
          <span className="text-5xl sm:text-6xl inline-block drop-shadow-md animate-bounce">👀❤️</span>
        </motion.div>

        {/* Title — Fully Padded & Unclipped */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-serif-italic font-extrabold text-gray-800 mb-4 leading-normal relative z-10 break-words px-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.4 }}
        >
          Hey you...
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-base sm:text-lg text-gray-600 mb-8 max-w-xs sm:max-w-sm mx-auto leading-relaxed relative z-10 font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.5 }}
        >
          I have a few very important questions for you.
        </motion.p>

        {/* 3D Tactile CTA Button */}
        <motion.button
          onClick={onStart}
          className="group relative w-full sm:w-auto px-10 py-4 rounded-2xl text-base sm:text-lg font-extrabold text-white cursor-pointer shadow-xl shadow-rose-400/35 border-b-4 border-rose-600/40 active:border-b-0 active:translate-y-1 transition-all relative z-10 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.6 }}
          {...buttonTap}
        >
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 rounded-2xl" />
          {/* Shine line */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
          <span className="relative z-10 flex items-center justify-center gap-2 drop-shadow">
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
