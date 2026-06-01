"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import Questionnaire from "@/components/Questionnaire";
import Results from "@/components/Results";

export default function Home() {
  const [appState, setAppState] = useState<"hero" | "questionnaire" | "results">("hero");
  const [finalScore, setFinalScore] = useState<number>(0);
  const [finalAnswers, setFinalAnswers] = useState<number[]>([]);

  const handleComplete = (answers: number[]) => {
    const totalRawScore = answers.reduce((sum, val) => sum + val, 0);
    const calculatedScore = Math.round((totalRawScore / 18) * 100);
    
    setFinalAnswers(answers);
    setFinalScore(calculatedScore);
    setAppState("results");
  };

  const handleRestart = () => {
    setFinalScore(0);
    setFinalAnswers([]);
    setAppState("hero");
  };

  return (
    <main className="min-h-screen bg-black text-white selection:bg-white/20 selection:text-white">
      {appState === "hero" && (
        <Hero onStart={() => setAppState("questionnaire")} />
      )}

      {appState === "questionnaire" && (
        <Questionnaire 
          onComplete={handleComplete} 
          onBack={() => setAppState("hero")} 
        />
      )}

      {appState === "results" && (
        <Results score={finalScore} answers={finalAnswers} onRestart={handleRestart} />
      )}
    </main>
  );
}