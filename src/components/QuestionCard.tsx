"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Question } from "@/data/questions";
import { cardVariants, fadeSlideUp, buttonTap, softSpring } from "@/lib/animations";
import RunawayButton from "./RunawayButton";
import FakeAnalysis from "./FakeAnalysis";

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onYes: () => void;
  onComplete: () => void;
  isFinal?: boolean;
}

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onYes,
  onComplete,
  isFinal = false,
}: QuestionCardProps) {
  const [noAttempts, setNoAttempts] = useState(0);
  const [interactionState, setInteractionState] = useState<
    "question" | "confirming" | "analysis" | "betrayal" | "betrayalReturn" | "success"
  >("question");
  const [showSuccess, setShowSuccess] = useState(false);

  // Shrinking NO scale values
  const shrinkScales = [1, 0.7, 0.45, 0.25, 0.1];

  const handleYes = useCallback(() => {
    setShowSuccess(true);
    setTimeout(() => {
      onYes();
      onComplete();
    }, 1200);
  }, [onYes, onComplete]);

  const handleNo = useCallback(() => {
    switch (question.interaction) {
      case "runaway":
        // Handled by RunawayButton component
        break;

      case "sure": {
        const newAttempts = noAttempts + 1;
        setNoAttempts(newAttempts);
        const msgs = question.funnyMessages || [];
        if (newAttempts >= msgs.length) {
          setTimeout(() => {
            handleYes();
          }, 1500);
        }
        break;
      }

      case "shrinking": {
        setNoAttempts((prev) => prev + 1);
        break;
      }

      case "analysis":
        setInteractionState("analysis");
        break;

      case "betrayal":
        setInteractionState("betrayal");
        break;

      case "final":
        // Handled by RunawayButton
        break;
    }
  }, [question, noAttempts, handleYes]);

  // SUCCESS FLASH
  if (showSuccess) {
    return (
      <motion.div
        className="flex flex-col items-center justify-center min-h-dvh px-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={softSpring}
      >
        <motion.div
          className="text-6xl"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{ duration: 0.8 }}
        >
          💖
        </motion.div>
        <motion.p
          className="text-xl text-pink-400 mt-4 font-semibold"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Yayyy! ❤️
        </motion.p>
      </motion.div>
    );
  }

  // FAKE ANALYSIS
  if (interactionState === "analysis") {
    return (
      <FakeAnalysis
        onComplete={() => {
          setInteractionState("question");
          handleYes();
        }}
      />
    );
  }

  // DRAMATIC BETRAYAL
  if (interactionState === "betrayal") {
    return <BetrayalSequence onReturn={() => setInteractionState("question")} />;
  }

  // SURE CONFIRMATION (question 2)
  if (question.interaction === "sure" && noAttempts > 0) {
    const msgs = question.funnyMessages || [];
    const msgIndex = Math.min(noAttempts - 1, msgs.length - 1);
    const currentMsg = msgs[msgIndex];
    const isLast = noAttempts >= msgs.length;

    return (
      <motion.div
        className="flex flex-col items-center justify-center min-h-dvh px-6 text-center relative z-10"
        key={`sure-${noAttempts}`}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={softSpring}
      >
        <motion.p
          className="text-2xl sm:text-3xl text-white/80 font-semibold mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {currentMsg}
        </motion.p>

        {!isLast && (
          <div className="flex gap-4">
            <motion.button
              onClick={handleYes}
              className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-pink-500 to-rose-500 cursor-pointer"
              {...buttonTap}
            >
              {question.yesLabel || "YES ❤️"}
            </motion.button>
            <motion.button
              onClick={handleNo}
              className="px-6 py-3 rounded-xl font-semibold text-white/80 bg-white/10 backdrop-blur-sm border border-white/10 cursor-pointer"
              {...buttonTap}
            >
              {question.noLabel || "NO"}
            </motion.button>
          </div>
        )}
      </motion.div>
    );
  }

  // MAIN QUESTION VIEW
  const noScale =
    question.interaction === "shrinking"
      ? shrinkScales[Math.min(noAttempts, shrinkScales.length - 1)]
      : 1;

  const shrinkMsg =
    question.interaction === "shrinking" && noAttempts > 0
      ? (question.funnyMessages || [])[
          Math.min(noAttempts - 1, (question.funnyMessages || []).length - 1)
        ]
      : null;

  const isRunaway = question.interaction === "runaway" || question.interaction === "final";

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-dvh px-6 text-center relative z-10"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      key={question.id}
    >
      {/* Progress */}
      {!isFinal && (
        <motion.p
          className="text-xs text-white/30 mb-8 tracking-widest uppercase"
          variants={fadeSlideUp}
        >
          Question {questionNumber} of {totalQuestions}
        </motion.p>
      )}

      {/* Question card */}
      <motion.div
        className="w-full max-w-md mx-auto rounded-3xl bg-white/[0.05] backdrop-blur-xl border border-white/10 p-8 sm:p-10 shadow-2xl"
        variants={fadeSlideUp}
      >
        <motion.h2
          className="text-2xl sm:text-3xl font-bold text-white/90 mb-8 leading-relaxed"
          variants={fadeSlideUp}
        >
          {question.text}
        </motion.h2>

        {/* Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
          variants={fadeSlideUp}
        >
          {/* YES button */}
          <motion.button
            onClick={handleYes}
            className="px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-pink-500 to-rose-500 cursor-pointer shadow-lg shadow-pink-500/20 w-full sm:w-auto"
            animate={
              question.interaction === "shrinking" && noAttempts > 0
                ? { scale: 1 + noAttempts * 0.05 }
                : {}
            }
            {...buttonTap}
          >
            {question.yesLabel || "YES ❤️"}
          </motion.button>

          {/* NO button */}
          {isRunaway ? (
            <RunawayButton
              label={question.noLabel || "NO"}
              funnyMessages={question.funnyMessages || []}
            />
          ) : (
            <motion.button
              onClick={handleNo}
              className="px-6 py-3 rounded-xl font-semibold text-white/80 bg-white/10 backdrop-blur-sm border border-white/10 cursor-pointer select-none"
              animate={{ scale: noScale }}
              transition={softSpring}
              {...buttonTap}
            >
              {question.noLabel || "NO"}
            </motion.button>
          )}
        </motion.div>

        {/* Shrinking message */}
        <AnimatePresence mode="wait">
          {shrinkMsg && (
            <motion.p
              key={shrinkMsg}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-sm text-white/40 mt-4"
            >
              {shrinkMsg}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

// ─── Betrayal Sequence ──────────────────────────────────────────────────────────

function BetrayalSequence({ onReturn }: { onReturn: () => void }) {
  const [step, setStep] = useState(0);

  const betrayalSteps = [
    { text: "Oh.", delay: 1000 },
    { text: "Okay.", delay: 1000 },
    { text: "I understand.", delay: 1200 },
    { text: "JUST KIDDING 😂", delay: 2000 },
  ];

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const advance = (idx: number) => {
      if (idx >= betrayalSteps.length) {
        timeoutId = setTimeout(onReturn, 1000);
        return;
      }
      timeoutId = setTimeout(() => {
        setStep(idx + 1);
        advance(idx + 1);
      }, betrayalSteps[idx].delay);
    };

    advance(0);

    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onReturn]);

  const currentText = betrayalSteps[Math.min(step, betrayalSteps.length - 1)]?.text;
  const isSad = step < 3;
  const isJK = step >= 3;

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-dvh px-6 text-center"
      animate={{
        backgroundColor: isSad ? "rgba(0,0,0,0.3)" : "transparent",
      }}
      transition={{ duration: 0.5 }}
    >
      <AnimatePresence mode="wait">
        <motion.p
          key={step}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: isJK ? 1.1 : 1,
          }}
          exit={{ opacity: 0, y: -20 }}
          transition={softSpring}
          className={`text-3xl sm:text-4xl font-bold ${
            isJK
              ? "bg-gradient-to-r from-pink-400 to-orange-300 bg-clip-text text-transparent"
              : "text-white/50"
          }`}
        >
          {currentText}
        </motion.p>
      </AnimatePresence>
    </motion.div>
  );
}
