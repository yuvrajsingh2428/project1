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
      <motion.div
        className="text-6xl sm:text-7xl mb-4"
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ ...softSpring, delay: 0.2 }}
      >
        🎉
      </motion.div>

      <motion.h1
        className="text-3xl sm:text-5xl font-serif-italic font-extrabold text-rose-500 mb-3 tracking-tight"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.3 }}
      >
        SUBSCRIPTION RENEWED! ❤️
      </motion.h1>

      <motion.p
        className="text-xl sm:text-2xl text-rose-400 font-medium mb-2"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.4 }}
      >
        Best decision ever 😌❤️
      </motion.p>

      <motion.div
        className="mt-6 mb-8 max-w-sm mx-auto p-6 rounded-3xl bg-white/90 backdrop-blur-xl border border-rose-100 shadow-xl shadow-rose-900/5"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.5 }}
      >
        <p className="text-base sm:text-lg text-gray-800 font-bold mb-3">
          I knew you couldn&apos;t resist me! 🥰
        </p>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
          Thank you for being my girlfriend, my best friend, and my favorite person to annoy every single day. Here&apos;s to endless laughs, memories & nonsense! 🥂✨
        </p>
      </motion.div>

      <motion.div
        className="flex flex-col items-center gap-4"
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
          className="mt-2 px-8 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-rose-400 via-pink-400 to-amber-400 shadow-lg shadow-rose-400/25 cursor-pointer hover:brightness-105 transition-all"
          whileTap={{ scale: 0.93 }}
          whileHover={{ scale: 1.04 }}
        >
          Replay Experience ❤️
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
