"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { fadeSlideUp, softSpring } from "@/lib/animations";

interface CelebrationProps {
  onReplay: () => void;
}

export default function Celebration({ onReplay }: CelebrationProps) {
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const duration = 4000;
    const end = Date.now() + duration;

    const colors = ["#f472b6", "#fb923c", "#a78bfa", "#fbbf24", "#f87171"];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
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
        particleCount: 100,
        spread: 100,
        origin: { y: 0.6 },
        colors,
      });
    }, 500);
  }, []);

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-dvh px-6 text-center relative z-10"
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <motion.div
        className="text-6xl sm:text-7xl mb-6"
        variants={fadeSlideUp}
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ ...softSpring, delay: 0.2 }}
      >
        🎉
      </motion.div>

      <motion.h1
        className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-400 via-rose-400 to-orange-300 bg-clip-text text-transparent mb-4"
        variants={fadeSlideUp}
      >
        YAYYYYY ❤️
      </motion.h1>

      <motion.p
        className="text-xl sm:text-2xl text-white/70 mb-2"
        variants={fadeSlideUp}
      >
        You said yes!
      </motion.p>

      <motion.div
        className="mt-8 mb-10 max-w-sm"
        variants={fadeSlideUp}
      >
        <p className="text-lg text-white/60 mb-3">
          I knew you would say yes 😌❤️
        </p>
        <p className="text-base text-white/40 leading-relaxed">
          Here&apos;s to more laughs, more memories,
          <br />
          and a lot more nonsense together.
        </p>
      </motion.div>

      <motion.div
        className="flex flex-col items-center gap-4"
        variants={fadeSlideUp}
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
          className="mt-4 px-6 py-3 rounded-xl font-semibold text-white/80 bg-white/10 backdrop-blur-sm border border-white/10 cursor-pointer"
          whileTap={{ scale: 0.93 }}
          whileHover={{ scale: 1.04 }}
        >
          Replay ❤️
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
