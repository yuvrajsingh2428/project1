"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { softSpring } from "@/lib/animations";

interface CelebrationProps {
  onReplay: () => void;
}

export default function Celebration({ onReplay }: CelebrationProps) {
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const duration = 4500;
    const end = Date.now() + duration;

    const colors = ["#e76f71", "#f4a261", "#f8bbd0", "#e57373", "#e07a5f", "#ffd166"];

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.7 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Big burst
    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 110,
        origin: { y: 0.6 },
        colors,
      });
    }, 500);
  }, []);

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-dvh px-6 text-center relative z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Celebration Card */}
      <motion.div
        className="w-full max-w-sm sm:max-w-md mx-auto rounded-[2.5rem] bg-white/90 backdrop-blur-2xl border-2 border-white ring-1 ring-rose-200/60 p-8 sm:p-10 shadow-[0_22px_60px_-15px_rgba(231,111,113,0.25)] relative overflow-hidden"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ ...softSpring, delay: 0.15 }}
      >
        {/* Decorative Tape Accent */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-7 bg-rose-200/80 border border-rose-300/40 rounded-sm transform rotate-1 backdrop-blur-sm shadow-sm flex items-center justify-center">
          <span className="text-[10px] uppercase font-bold text-rose-700 tracking-wider">
            🎉 FOREVER TOGETHER
          </span>
        </div>

        {/* Glossy Sheen Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent pointer-events-none" />

        <motion.div
          className="text-6xl sm:text-7xl mb-4 mt-2 relative z-10"
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ ...softSpring, delay: 0.2 }}
        >
          🎉
        </motion.div>

        <motion.h1
          className="text-3xl sm:text-4xl font-serif-italic font-extrabold text-rose-500 mb-3 tracking-tight relative z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.3 }}
        >
          SUBSCRIPTION RENEWED! ❤️
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-rose-400 font-bold mb-4 relative z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.4 }}
        >
          Best decision ever 😌❤️
        </motion.p>

        <motion.div
          className="mt-4 mb-6 p-5 rounded-2xl bg-rose-50/70 border border-rose-100 relative z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.5 }}
        >
          <p className="text-base font-bold text-gray-800 mb-2">
            I knew you couldn&apos;t resist me! 🥰
          </p>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Thank you for being my girlfriend, my best friend, and my favorite person to annoy every single day. Here&apos;s to endless laughs, memories & nonsense! 🥂✨
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col items-center gap-4 relative z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.6 }}
        >
          {/* Animated hearts */}
          <motion.div
            className="flex gap-2 text-2xl"
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {["💖", "✨", "💕", "✨", "💖"].map((emoji, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut",
                }}
              >
                {emoji}
              </motion.span>
            ))}
          </motion.div>

          <motion.button
            onClick={onReplay}
            className="mt-2 px-8 py-3.5 rounded-2xl font-extrabold text-white bg-gradient-to-r from-rose-400 via-pink-400 to-amber-400 shadow-lg shadow-rose-400/30 cursor-pointer hover:brightness-105 transition-all"
            whileTap={{ scale: 0.93 }}
            whileHover={{ scale: 1.04 }}
          >
            Replay Experience ❤️
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
