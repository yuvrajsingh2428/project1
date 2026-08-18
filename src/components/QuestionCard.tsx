"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Question } from "@/data/questions";
import { buttonTap, softSpring } from "@/lib/animations";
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

  // Safety guard against undefined question prop
  if (!question) return null;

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
    if (!question) return;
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
          className="text-xl sm:text-2xl text-rose-500 mt-4 font-serif-italic font-bold"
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
        <motion.div className="w-full max-w-md mx-auto rounded-3xl bg-white/90 backdrop-blur-xl border border-rose-100 p-8 sm:p-10 shadow-xl shadow-rose-900/5">
          <motion.p
            className="text-2xl sm:text-3xl font-serif-italic text-gray-800 font-bold mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {currentMsg}
          </motion.p>

          {!isLast && (
            <div className="flex gap-4 items-center justify-center">
              <motion.button
                onClick={handleYes}
                className="px-7 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-rose-400 via-pink-400 to-amber-400 cursor-pointer shadow-md shadow-rose-400/25"
                {...buttonTap}
              >
                {question.yesLabel || "YES ❤️"}
              </motion.button>
              <motion.button
                onClick={handleNo}
                className="px-6 py-3 rounded-2xl font-semibold text-gray-700 bg-gray-100 border border-gray-200 cursor-pointer"
                {...buttonTap}
              >
                {question.noLabel || "NO"}
              </motion.button>
            </div>
          )}
        </motion.div>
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

  const isRunaway =
    question.interaction === "runaway" ||
    question.interaction === "final" ||
    question.interaction === "analysis";

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-dvh px-6 text-center relative z-10"
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.95 }}
      transition={softSpring}
      key={question.id}
    >
      {/* Progress */}
      {!isFinal && (
        <motion.p
          className="text-xs sm:text-sm text-rose-500/80 mb-6 tracking-widest uppercase font-bold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.1 }}
        >
          Question {questionNumber} of {totalQuestions}
        </motion.p>
      )}

      {/* Question card */}
      <motion.div
        className="w-full max-w-md mx-auto rounded-3xl bg-white/90 backdrop-blur-xl border border-rose-100 p-8 sm:p-10 shadow-xl shadow-rose-900/5"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...softSpring, delay: 0.15 }}
      >
        <motion.h2
          className="text-2xl sm:text-3xl font-serif-italic font-bold text-gray-800 mb-8 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.2 }}
        >
          {question.text}
        </motion.h2>

        {/* Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.25 }}
        >
          {/* YES button */}
          <motion.button
            onClick={handleYes}
            className="px-8 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-rose-400 via-pink-400 to-amber-400 cursor-pointer shadow-lg shadow-rose-400/25 w-full sm:w-auto hover:brightness-105 transition-all"
            animate={
              question.interaction === "shrinking" && noAttempts > 0
                ? { scale: 1 + noAttempts * 0.06 }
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
              funnyMessages={
                question.interaction === "analysis"
                  ? ["System analyzing... 🔍", "Detecting nonsense! 🚨", "You can't say NO to this 😂"]
                  : question.funnyMessages || []
              }
              onInteract={
                question.interaction === "analysis" ? handleNo : undefined
              }
            />
          ) : (
            <motion.button
              onClick={handleNo}
              className="px-6 py-3.5 rounded-2xl font-semibold text-gray-700 bg-gray-100/90 border border-gray-200/80 cursor-pointer select-none hover:bg-gray-200/80 transition-all"
              {...buttonTap}
              animate={{ scale: noScale }}
              transition={softSpring}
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
              className="text-xs sm:text-sm text-rose-500 font-medium mt-5"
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
        backgroundColor: isSad ? "rgba(0,0,0,0.05)" : "transparent",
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
          className={`text-3xl sm:text-4xl font-serif-italic font-bold ${
            isJK
              ? "text-rose-500 font-extrabold"
              : "text-gray-400"
          }`}
        >
          {currentText}
        </motion.p>
      </AnimatePresence>
    </motion.div>
  );
}
