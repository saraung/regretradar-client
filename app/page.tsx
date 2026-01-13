"use client";

import { useState } from "react";
import { QUESTIONS } from "@/lib/constants";
import { calculateRegret, getNarration } from "@/lib/api";
import { RegretInput, RegretResult } from "@/lib/types";
import QuestionCard from "./components/QuestionCard";
import Button from "./components/Button";
import ResultCard from "./components/ResultCard";
import NarrationBox from "./components/NarrationBox";


export default function Page() {
  const [answers, setAnswers] = useState<Partial<RegretInput>>({});
  const [result, setResult] = useState<RegretResult | null>(null);
  const [narration, setNarration] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleChange(key: string, value: string) {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit() {
    setLoading(true);
    try {
      const res = await calculateRegret(answers as RegretInput);
      setResult(res);

      const narr = await getNarration(res);
      setNarration(narr.narration);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        RegretRadar 🚨
      </h1>

      {!result && (
        <div className="max-w-xl mx-auto space-y-5">
          {QUESTIONS.map((q) => (
            <QuestionCard
              key={q.key}
              question={q.question}
              options={q.options}
              onChange={(val) => handleChange(q.key, val)}
            />
          ))}
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Analyzing..." : "Analyze My Regret"}
          </Button>
        </div>
      )}

      {result && (
        <div className="max-w-xl mx-auto space-y-5">
          <ResultCard result={result} />
          {narration && <NarrationBox narration={narration} />}
          <Button onClick={() => location.reload()}>
            Try Another Project
          </Button>
        </div>
      )}
    </main>
  );
}
