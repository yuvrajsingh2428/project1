"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { questions, finalQuestion } from "@/data/questions";
import QuestionCard from "./QuestionCard";
import FinalIntro from "./FinalIntro";
import Celebration from "./Celebration";
import { softSpring } from "@/lib/animations";

type Phase = "questions" | "finalIntro" | "finalQuestion" | "celebration";

interface QuestionEngineProps {
  onReplay: () => void;
}

export default function QuestionEngine({ onReplay }: QuestionEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("questions");

  const handleQuestionComplete = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // All questions done, transition to final
      setPhase("finalIntro");
    }
  }, [currentIndex]);

  const handleYes = useCallback(() => {
    // Any YES-specific analytics or tracking can go here
  }, []);

  return (
    <AnimatePresence mode="wait">
      {phase === "questions" && (
        <motion.div
          key={`q-${currentIndex}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={softSpring}
        >
          <QuestionCard
            question={questions[currentIndex]}
            questionNumber={currentIndex + 1}
            totalQuestions={questions.length}
            onYes={handleYes}
            onComplete={handleQuestionComplete}
          />
        </motion.div>
      )}

      {phase === "finalIntro" && (
        <FinalIntro
          key="final-intro"
          onComplete={() => setPhase("finalQuestion")}
        />
      )}

      {phase === "finalQuestion" && (
        <motion.div
          key="final-q"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={softSpring}
        >
          <QuestionCard
            question={finalQuestion}
            questionNumber={6}
            totalQuestions={6}
            onYes={handleYes}
            onComplete={() => setPhase("celebration")}
            isFinal
          />
        </motion.div>
      )}

      {phase === "celebration" && (
        <Celebration key="celebration" onReplay={onReplay} />
      )}
    </AnimatePresence>
  );
}
