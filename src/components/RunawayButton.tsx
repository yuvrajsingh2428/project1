"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface RunawayButtonProps {
  label: string;
  funnyMessages: string[];
  onGiveUp?: () => void;
  onInteract?: () => void;
}

export default function RunawayButton({
  label,
  funnyMessages,
  onInteract,
}: RunawayButtonProps) {
  const [attempts, setAttempts] = useState(0);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [message, setMessage] = useState("");
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Calculate runaway coordinates that keep the button strictly inside the viewport
  const calculateRunawayPos = useCallback(
    (pointerX?: number, pointerY?: number) => {
      const btn = buttonRef.current;
      if (typeof window === "undefined") return { x: 100, y: 100 };

      const btnWidth = btn ? btn.offsetWidth : 120;
      const btnHeight = btn ? btn.offsetHeight : 48;
      const padding = 24;

      const minX = padding;
      const maxX = window.innerWidth - btnWidth - padding;
      const minY = padding;
      const maxY = window.innerHeight - btnHeight - padding;

      const currentX = position ? position.x : (window.innerWidth - btnWidth) / 2 + 100;
      const currentY = position ? position.y : (window.innerHeight - btnHeight) / 2;

      let targetX: number;
      let targetY: number;

      if (pointerX !== undefined && pointerY !== undefined) {
        const deltaX = currentX + btnWidth / 2 - pointerX;
        const deltaY = currentY + btnHeight / 2 - pointerY;

        const distance = Math.hypot(deltaX, deltaY) || 1;
        const pushDistance = Math.min(220 + attempts * 25, Math.min(window.innerWidth, window.innerHeight) * 0.4);

        let newX = currentX + (deltaX / distance) * pushDistance;
        let newY = currentY + (deltaY / distance) * pushDistance;

        if (newX < minX || newX > maxX || newY < minY || newY > maxY) {
          newX = minX + Math.random() * Math.max(0, maxX - minX);
          newY = minY + Math.random() * Math.max(0, maxY - minY);

          if (Math.hypot(newX - pointerX, newY - pointerY) < 150) {
            newX = pointerX < window.innerWidth / 2 ? maxX : minX;
            newY = pointerY < window.innerHeight / 2 ? maxY : minY;
          }
        }

        targetX = Math.max(minX, Math.min(maxX, newX));
        targetY = Math.max(minY, Math.min(maxY, newY));
      } else {
        targetX = minX + Math.random() * Math.max(0, maxX - minX);
        targetY = minY + Math.random() * Math.max(0, maxY - minY);
      }

      return { x: targetX, y: targetY };
    },
    [position, attempts]
  );

  const handleRunaway = useCallback(
    (clientX?: number, clientY?: number) => {
      const newPos = calculateRunawayPos(clientX, clientY);
      setPosition(newPos);

      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);

      if (funnyMessages && funnyMessages.length > 0) {
        const msgIdx = Math.min(nextAttempts - 1, funnyMessages.length - 1);
        setMessage(funnyMessages[msgIdx]);
      }

      if (onInteract) {
        onInteract();
      }
    },
    [calculateRunawayPos, attempts, funnyMessages, onInteract]
  );

  // Proximity detection for desktop mouse movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const btn = buttonRef.current;
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const btnCenterX = rect.left + rect.width / 2;
      const btnCenterY = rect.top + rect.height / 2;

      const dist = Math.hypot(e.clientX - btnCenterX, e.clientY - btnCenterY);

      if (dist < 110) {
        handleRunaway(e.clientX, e.clientY);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleRunaway]);

  const isAbsolute = position !== null;

  return (
    <div className="flex flex-col items-center justify-center">
      <motion.button
        ref={buttonRef}
        onPointerDown={(e) => {
          e.preventDefault();
          handleRunaway(e.clientX, e.clientY);
        }}
        onTouchStart={(e) => {
          e.preventDefault();
          const touch = e.touches[0];
          if (touch) {
            handleRunaway(touch.clientX, touch.clientY);
          }
        }}
        className="relative px-7 py-3.5 rounded-2xl font-bold text-gray-700 bg-white/95 backdrop-blur-md border border-rose-200/80 border-b-4 border-rose-300/80 shadow-lg hover:border-rose-300 cursor-pointer select-none touch-none overflow-hidden group active:border-b-0 active:translate-y-1 transition-all"
        style={
          isAbsolute
            ? { position: "fixed", top: 0, left: 0, zIndex: 50 }
            : {}
        }
        animate={
          isAbsolute
            ? { x: position.x, y: position.y }
            : {}
        }
        transition={{
          type: "spring",
          stiffness: Math.min(450, 250 + attempts * 30),
          damping: 22,
          mass: 0.8,
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.92 }}
      >
        <div className="absolute inset-0 rounded-2xl bg-rose-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <span className="relative z-10 flex items-center gap-1.5 text-base font-extrabold">
          {label}
        </span>
      </motion.button>

      <AnimatePresence mode="wait">
        {message && (
          <motion.p
            key={message}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-xs sm:text-sm text-rose-600 font-extrabold mt-3 text-center px-4"
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
