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

    const colors = ["#f472b6", "#fb923c", "#a78bfa", "#fbbf24", "#f87171", "#ec4899"];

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
        className="text-6xl sm:text-7xl mb-6"
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ ...softSpring, delay: 0.2 }}
      >
        🎉
      </motion.div>

      <motion.h1
        className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-pink-400 via-rose-400 to-orange-300 bg-clip-text text-transparent mb-3 tracking-tight"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.3 }}
      >
        SUBSCRIPTION RENEWED! ❤️
      </motion.h1>

      <motion.p
        className="text-xl sm:text-2xl text-pink-300/90 font-medium mb-2"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.4 }}
      >
        Best decision ever 😌❤️
      </motion.p>

      <motion.div
        className="mt-6 mb-10 max-w-sm mx-auto p-6 rounded-2xl bg-white/[0.05] backdrop-blur-xl border border-white/10 shadow-xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.5 }}
      >
        <p className="text-base sm:text-lg text-white/90 font-medium mb-3">
          I knew you couldn&apos;t resist me! 🥰
        </p>
        <p className="text-sm sm:text-base text-white/60 leading-relaxed">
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
          className="mt-4 px-7 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-pink-500 to-rose-500 shadow-lg shadow-pink-500/25 cursor-pointer hover:brightness-110 transition-all"
          whileTap={{ scale: 0.93 }}
          whileHover={{ scale: 1.04 }}
        >
          Replay Experience ❤️
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
