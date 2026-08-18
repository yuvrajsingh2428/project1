"use client";

import { motion } from "framer-motion";
import FloatingHearts from "./FloatingHearts";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Canvas particle floating hearts & sparkles */}
      <FloatingHearts intensity={1} />

      {/* Floating Animated Gradient Blobs in the background */}
      <motion.div
        className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-gradient-to-tr from-pink-300/40 via-rose-200/30 to-amber-200/40 blur-3xl"
        animate={{
          x: [0, 60, -40, 0],
          y: [0, 50, 30, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-gradient-to-bl from-rose-300/35 via-purple-200/30 to-pink-200/40 blur-3xl"
        animate={{
          x: [0, -50, 40, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute -bottom-24 left-1/4 w-[32rem] h-[32rem] rounded-full bg-gradient-to-t from-amber-200/35 via-rose-200/30 to-pink-300/35 blur-3xl"
        animate={{
          x: [0, 40, -50, 0],
          y: [0, -40, -20, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Drifting background floating mini icons (including Coco 🐶🐾) */}
      {[
        { emoji: "🐶", left: "8%", delay: 0, duration: 16 },
        { emoji: "✨", left: "22%", delay: 4, duration: 18 },
        { emoji: "💖", left: "40%", delay: 2, duration: 20 },
        { emoji: "🐾", left: "58%", delay: 5, duration: 17 },
        { emoji: "🌸", left: "75%", delay: 1, duration: 19 },
        { emoji: "🐶", left: "88%", delay: 3, duration: 21 },
      ].map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-xl sm:text-2xl opacity-40 select-none"
          style={{ left: item.left, bottom: "-50px" }}
          animate={{
            y: ["0vh", "-115vh"],
            x: ["0px", i % 2 === 0 ? "35px" : "-35px", "0px"],
            rotate: [0, 360],
          }}
          transition={{
            y: { duration: item.duration, repeat: Infinity, ease: "linear", delay: item.delay },
            x: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 12, repeat: Infinity, ease: "linear" },
          }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
}
