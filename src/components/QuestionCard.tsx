"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Question } from "@/data/questions";
import { buttonTap, softSpring } from "@/lib/animations";
import RunawayButton from "./RunawayButton";
import FakeAnalysis from "./FakeAnalysis";
import { notifyAnswer } from "@/lib/notify";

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
    notifyAnswer(question.text, "YES ❤️", `Question ${questionNumber} of ${totalQuestions}`);
    setTimeout(() => {
      onYes();
      onComplete();
    }, 1200);
  }, [question, questionNumber, totalQuestions, onYes, onComplete]);

  const handleNo = useCallback(() => {
    if (!question) return;
    notifyAnswer(question.text, "NO attempted", `Attempt #${noAttempts + 1}`);

    switch (question.interaction) {
      case "runaway":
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
        break;
    }
  }, [question, noAttempts, handleYes]);

  // SUCCESS FLASH
  if (showSuccess) {
    return (
      <motion.div
        className="flex flex-col items-center justify-center min-h-dvh px-6 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={softSpring}
      >
        <motion.div
          className="text-6xl sm:text-7xl"
          animate={{
            scale: [1, 1.35, 1],
            rotate: [0, 12, -12, 0],
          }}
          transition={{ duration: 0.8 }}
        >
          💖
        </motion.div>
        <motion.p
          className="text-2xl sm:text-3xl text-rose-500 mt-4 font-serif-italic font-extrabold"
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
        className="flex flex-col items-center justify-center min-h-dvh px-4 sm:px-6 text-center relative z-10 py-10"
        key={`sure-${noAttempts}`}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={softSpring}
      >
        <motion.div className="w-full max-w-sm sm:max-w-md md:max-w-lg mx-auto rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border-2 border-white ring-1 ring-rose-200/60 pt-10 pb-9 px-6 sm:px-10 shadow-[0_25px_60px_-15px_rgba(231,111,113,0.25)] relative preserve-3d">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-32 h-8 bg-rose-200/90 border border-rose-300/60 rounded-md transform rotate-1 backdrop-blur-md shadow-md flex items-center justify-center z-20">
            <span className="text-[11px] uppercase font-extrabold text-rose-800 tracking-wider">
              👀 ARE YOU SURE?
            </span>
          </div>

          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl font-serif-italic font-extrabold text-gray-800 mt-2 mb-8 leading-normal break-words px-2 relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {currentMsg}
          </motion.h2>

          {!isLast && (
            <div className="flex gap-4 items-center justify-center relative z-10">
              <motion.button
                onClick={handleYes}
                className="px-8 py-3.5 rounded-2xl font-extrabold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 cursor-pointer shadow-lg shadow-rose-400/30 border-b-4 border-rose-600/40 active:border-b-0 active:translate-y-1 transition-all"
                {...buttonTap}
              >
                {question.yesLabel || "YES ❤️"}
              </motion.button>
              <motion.button
                onClick={handleNo}
                className="px-6 py-3.5 rounded-2xl font-semibold text-gray-700 bg-gray-100/90 border border-gray-200/80 border-b-4 border-gray-300/80 cursor-pointer active:border-b-0 active:translate-y-1 transition-all"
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
      className="flex flex-col items-center justify-center min-h-dvh px-4 sm:px-6 text-center relative z-10 py-10"
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.95 }}
      transition={softSpring}
      key={question.id}
    >
      {/* Progress pill */}
      {!isFinal && (
        <motion.div
          className="inline-flex items-center gap-1.5 px-4.5 py-1.5 rounded-full bg-rose-100/90 border border-rose-200/70 text-rose-700 text-xs sm:text-sm font-extrabold mb-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.1 }}
        >
          <span>Question {questionNumber} of {totalQuestions}</span>
        </motion.div>
      )}

      {/* 3D Elevated Card */}
      <motion.div
        className="w-full max-w-sm sm:max-w-md md:max-w-lg mx-auto rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border-2 border-white ring-1 ring-rose-200/60 pt-10 pb-9 px-6 sm:px-10 shadow-[0_25px_60px_-15px_rgba(231,111,113,0.25)] relative preserve-3d"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={{ scale: 1.015, rotateY: 1, rotateX: -1 }}
        transition={{ ...softSpring, delay: 0.15 }}
      >
        {/* Decorative Washi Tape Badge */}
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-32 h-8 bg-rose-200/90 border border-rose-300/60 rounded-md transform -rotate-1 backdrop-blur-md shadow-md flex items-center justify-center z-20">
          <span className="text-[11px] uppercase font-extrabold text-rose-800 tracking-wider">
            {isFinal ? "💖 FINAL QUESTION" : `💌 NOTE #${questionNumber}`}
          </span>
        </div>

        {/* Question Text */}
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-serif-italic font-extrabold text-gray-800 mt-2 mb-8 leading-normal break-words px-2 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.2 }}
        >
          {question.text}
        </motion.h2>

        {/* Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 items-center justify-center relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.25 }}
        >
          {/* YES 3D Button */}
          <motion.button
            onClick={handleYes}
            className="group relative px-9 py-4 rounded-2xl font-extrabold text-white cursor-pointer shadow-xl shadow-rose-400/35 border-b-4 border-rose-600/40 active:border-b-0 active:translate-y-1 transition-all w-full sm:w-auto overflow-hidden"
            animate={
              question.interaction === "shrinking" && noAttempts > 0
                ? { scale: 1 + noAttempts * 0.06 }
                : {}
            }
            {...buttonTap}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 rounded-2xl" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
            <span className="relative z-10 drop-shadow">
              {question.yesLabel || "YES ❤️"}
            </span>
          </motion.button>

          {/* NO Button */}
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
              className="px-7 py-3.5 rounded-2xl font-semibold text-gray-700 bg-gray-100/90 border border-gray-200/80 border-b-4 border-gray-300/80 cursor-pointer select-none active:border-b-0 active:translate-y-1 transition-all"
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
              className="text-xs sm:text-sm text-rose-600 font-extrabold mt-6 relative z-10"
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
