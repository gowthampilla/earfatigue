"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";

const QUESTIONS = [
  {
    question: "How many hours per day do you use earphones/headphones?",
    options: ["1–2 hours", "3–5 hours", "6–8 hours", "8+ hours"],
  },
  {
    question: "How many meetings or calls do you attend daily?",
    options: ["0–1 meetings", "2–4 meetings", "5–7 meetings", "8+ meetings"],
  },
  {
    question: "How mentally exhausted do you feel after long calls?",
    options: ["Never", "Sometimes", "Often", "Always"],
  },
  {
    question: "Do you struggle focusing after continuous audio sessions?",
    options: ["Never", "Rarely", "Often", "Very Often"],
  },
  {
    question: "How loud is your usual listening volume?",
    options: ["Low", "Medium", "High", "Very High"],
  },
  {
    question: "How often do you wear earphones continuously for more than 2 hours?",
    options: ["Never", "Sometimes", "Daily", "Almost Always"],
  },
];

interface QuestionnaireProps {
  onComplete: (answers: number[]) => void;
  onBack: () => void;
}

export default function Questionnaire({ onComplete, onBack }: QuestionnaireProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const handleSelect = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = optionIndex;
    setAnswers(newAnswers);

    if (currentStep < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentStep((prev) => prev + 1), 300); // Slight delay for smooth UX
    } else {
      setTimeout(() => onComplete(newAnswers), 300);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    } else {
      onBack();
    }
  };

  const progress = ((currentStep + 1) / QUESTIONS.length) * 100;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-black px-4">
      {/* Top Navigation & Progress */}
      <div className="absolute top-0 left-0 w-full p-6 sm:p-12">
        <button
          onClick={handlePrevious}
          className="group flex items-center gap-2 text-sm font-light text-white/50 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back
        </button>
        
        <div className="mt-8 h-1 w-full max-w-md overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full bg-white"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
      </div>

      {/* Question Container */}
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="flex flex-col gap-8"
          >
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-5xl">
              {QUESTIONS[currentStep].question}
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {QUESTIONS[currentStep].options.map((option, idx) => {
                const isSelected = answers[currentStep] === idx;
                return (
                  <button
                    key={option}
                    onClick={() => handleSelect(idx)}
                    className={`group relative flex items-center justify-between rounded-2xl border p-6 text-left transition-all duration-300 ${
                      isSelected
                        ? "border-white bg-white/10 text-white"
                        : "border-white/10 bg-white/5 text-white/60 hover:border-white/30 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="text-lg font-light">{option}</span>
                    <div className={`h-4 w-4 rounded-full border transition-colors ${
                      isSelected ? "border-white bg-white" : "border-white/30 group-hover:border-white/60"
                    }`} />
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}