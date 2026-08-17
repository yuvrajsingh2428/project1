"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { buttonTap, springTransition } from "@/lib/animations";

interface RunawayButtonProps {
  label: string;
  funnyMessages: string[];
  onGiveUp?: () => void;
}

export default function RunawayButton({
  label,
  funnyMessages,
  onGiveUp,
}: RunawayButtonProps) {
  const [attempts, setAttempts] = useState(0);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [message, setMessage] = useState("");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveButton = useCallback(() => {
    const btn = buttonRef.current;
    if (!btn) return;

    const btnRect = btn.getBoundingClientRect();
    const padding = 20;
    const maxX = window.innerWidth - btnRect.width - padding;
    const maxY = window.innerHeight - btnRect.height - padding;

    const newX = padding + Math.random() * Math.max(0, maxX - padding);
    const newY = padding + Math.random() * Math.max(0, maxY - padding);

    setPosition({ x: newX, y: newY });
  }, []);

  const handleInteraction = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      moveButton();

      if (funnyMessages.length > 0) {
        const msgIndex = Math.min(newAttempts - 1, funnyMessages.length - 1);
        setMessage(funnyMessages[msgIndex]);
      }

      if (onGiveUp && newAttempts >= funnyMessages.length) {
        // After all messages shown, let them keep trying but it stays funny
      }
    },
    [attempts, funnyMessages, moveButton, onGiveUp]
  );

  // Touch start prevention
  useEffect(() => {
    const btn = buttonRef.current;
    if (!btn) return;
    const prevent = (e: TouchEvent) => {
      if (position) {
        e.preventDefault();
      }
    };
    btn.addEventListener("touchstart", prevent, { passive: false });
    return () => btn.removeEventListener("touchstart", prevent);
  }, [position]);

  const isAbsolute = position !== null;

  return (
    <>
      {/* Message display */}
      <AnimatePresence mode="wait">
        {message && (
          <motion.p
            key={message}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-sm text-white/50 mt-3 text-center"
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Container for the runaway button */}
      <div ref={containerRef}>
        <motion.button
          ref={buttonRef}
          onPointerEnter={handleInteraction}
          onPointerDown={handleInteraction}
          className="px-6 py-3 rounded-xl font-semibold text-white/80 bg-white/10 backdrop-blur-sm border border-white/10 cursor-pointer select-none touch-none"
          style={
            isAbsolute
              ? { position: "fixed", zIndex: 50 }
              : {}
          }
          animate={
            isAbsolute
              ? { x: position.x, y: position.y }
              : {}
          }
          transition={{
            ...springTransition,
            stiffness: 200 + attempts * 30,
            damping: 15,
          }}
          {...buttonTap}
        >
          {label}
        </motion.button>
      </div>
    </>
  );
}
