"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import LandingScreen from "@/components/LandingScreen";
import QuestionEngine from "@/components/QuestionEngine";
import FloatingHearts from "@/components/FloatingHearts";

type Screen = "landing" | "questions";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [key, setKey] = useState(0);

  const handleStart = useCallback(() => {
    setScreen("questions");
  }, []);

  const handleReplay = useCallback(() => {
    setKey((prev) => prev + 1);
    setScreen("landing");
  }, []);

  return (
    <main className="relative flex-1">
      <FloatingHearts intensity={screen === "landing" ? 1 : 0.5} />

      <AnimatePresence mode="wait">
        {screen === "landing" && (
          <LandingScreen key={`landing-${key}`} onStart={handleStart} />
        )}
        {screen === "questions" && (
          <QuestionEngine key={`questions-${key}`} onReplay={handleReplay} />
        )}
      </AnimatePresence>
    </main>
  );
}
