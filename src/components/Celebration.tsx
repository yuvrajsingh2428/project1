"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { softSpring, buttonTap } from "@/lib/animations";
import { notifyAnswer } from "@/lib/notify";

interface CelebrationProps {
  onReplay: () => void;
}

export default function Celebration({ onReplay }: CelebrationProps) {
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    // Send telemetry notification
    notifyAnswer(
      "Final Celebration",
      "RENEWED SUBSCRIPTION FOREVER ❤️🎉",
      "Nidhi completed all questions and reached the celebration screen!"
    );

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
      className="flex flex-col items-center justify-center min-h-dvh px-4 sm:px-6 text-center relative z-10 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* 3D Celebration Card */}
      <motion.div
        className="w-full max-w-sm sm:max-w-md md:max-w-lg mx-auto rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border-2 border-white ring-1 ring-rose-200/60 pt-10 pb-9 px-6 sm:px-10 shadow-[0_25px_60px_-15px_rgba(231,111,113,0.25)] relative preserve-3d"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={{ scale: 1.015, rotateY: 1 }}
        transition={{ ...softSpring, delay: 0.15 }}
      >
        {/* Decorative Washi Tape Accent */}
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-40 h-8 bg-rose-200/90 border border-rose-300/60 rounded-md transform rotate-1 backdrop-blur-md shadow-md flex items-center justify-center z-20">
          <span className="text-[11px] uppercase font-extrabold text-rose-800 tracking-wider">
            🎉 NIDHI + YOU + COCO 🐶
          </span>
        </div>

        <motion.div
          className="text-6xl sm:text-7xl mb-4 mt-2 relative z-10"
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ ...softSpring, delay: 0.2 }}
        >
          🎉🐶
        </motion.div>

        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-serif-italic font-extrabold text-rose-500 mb-3 leading-normal tracking-tight relative z-10 break-words px-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.3 }}
        >
          SUBSCRIPTION RENEWED! ❤️
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-rose-400 font-extrabold mb-4 relative z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.4 }}
        >
          Best decision ever 😌❤️
        </motion.p>

        <motion.div
          className="mt-4 mb-6 p-5 rounded-2xl bg-rose-50/80 border border-rose-100 relative z-10 shadow-sm"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.5 }}
        >
          <p className="text-base font-extrabold text-gray-800 mb-2">
            I knew you couldn&apos;t resist me, Nidhi! 🥰
          </p>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
            Thank you Nidhi Singh for being my girlfriend, my best friend, and Coco&apos;s favorite human every single day! Here&apos;s to endless laughs, memories & nonsense together! 🐶🥂✨
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col items-center gap-4 relative z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.6 }}
        >
          {/* Animated hearts & paw icons */}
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
            {["💖", "🐶", "💕", "🐾", "💖"].map((emoji, i) => (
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
            className="mt-2 px-9 py-4 rounded-2xl font-extrabold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 shadow-xl shadow-rose-400/35 border-b-4 border-rose-600/40 active:border-b-0 active:translate-y-1 transition-all cursor-pointer"
            {...buttonTap}
          >
            Replay Experience ❤️
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
