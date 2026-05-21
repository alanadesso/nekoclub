"use client";

import { useState } from "react";
import { ARCHETYPES, PERSONALITY, TRIVIA } from "@/lib/quiz";

type Mode = "trivia" | "personality";

function ShareButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard?.writeText(text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        });
      }}
      className="rounded-full bg-accent text-white px-4 py-2 text-sm font-semibold"
    >
      {copied ? "Copied!" : "Share result"}
    </button>
  );
}

function Trivia() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<boolean[]>([]);

  if (step >= TRIVIA.length) {
    const score = results.filter(Boolean).length;
    const grid = results.map((r) => (r ? "✅" : "❌")).join("");
    return (
      <div className="text-center flex flex-col items-center gap-3">
        <p className="text-2xl font-bold">
          {score} / {TRIVIA.length} 🐱
        </p>
        <p className="opacity-70">{grid}</p>
        <div className="flex gap-2">
          <ShareButton text={`NekoClub Cat Quiz: ${score}/${TRIVIA.length}\n${grid}\nplay at /quiz`} />
          <button
            onClick={() => {
              setStep(0);
              setPicked(null);
              setResults([]);
            }}
            className="rounded-full border border-border px-4 py-2 text-sm font-semibold"
          >
            Play again
          </button>
        </div>
      </div>
    );
  }

  const q = TRIVIA[step];
  return (
    <div>
      <p className="text-sm opacity-50 mb-1">
        Question {step + 1} of {TRIVIA.length}
      </p>
      <h3 className="font-semibold text-lg mb-4">{q.q}</h3>
      <div className="grid gap-2">
        {q.options.map((opt, i) => {
          const isAnswer = i === q.answer;
          const show = picked !== null;
          const cls = !show
            ? "border-border hover:border-accent"
            : isAnswer
              ? "border-green-500 bg-green-500/10"
              : i === picked
                ? "border-red-500 bg-red-500/10"
                : "border-border opacity-60";
          return (
            <button
              key={i}
              disabled={show}
              onClick={() => {
                setPicked(i);
                setResults((r) => [...r, i === q.answer]);
              }}
              className={`text-left rounded-lg border-2 px-4 py-2.5 transition ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-sm opacity-70">{q.fact}</p>
          <button
            onClick={() => {
              setStep((s) => s + 1);
              setPicked(null);
            }}
            className="shrink-0 rounded-full bg-foreground text-background px-4 py-2 text-sm font-semibold"
          >
            {step + 1 === TRIVIA.length ? "See score" : "Next"}
          </button>
        </div>
      )}
    </div>
  );
}

function Personality() {
  const [step, setStep] = useState(0);
  const [tally, setTally] = useState<Record<string, number>>({});

  if (step >= PERSONALITY.length) {
    const top = Object.entries(tally).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "loaf";
    const a = ARCHETYPES[top];
    return (
      <div className="text-center flex flex-col items-center gap-3">
        <div className="text-5xl" aria-hidden>
          {a.emoji}
        </div>
        <p className="text-2xl font-bold">{a.name}</p>
        <p className="opacity-70 max-w-md">{a.blurb}</p>
        <div className="flex gap-2">
          <ShareButton text={`I'm ${a.name} ${a.emoji} — which cat are you? /quiz`} />
          <button
            onClick={() => {
              setStep(0);
              setTally({});
            }}
            className="rounded-full border border-border px-4 py-2 text-sm font-semibold"
          >
            Retake
          </button>
        </div>
      </div>
    );
  }

  const q = PERSONALITY[step];
  return (
    <div>
      <p className="text-sm opacity-50 mb-1">
        Question {step + 1} of {PERSONALITY.length}
      </p>
      <h3 className="font-semibold text-lg mb-4">{q.q}</h3>
      <div className="grid gap-2">
        {q.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => {
              setTally((t) => ({ ...t, [opt.type]: (t[opt.type] ?? 0) + 1 }));
              setStep((s) => s + 1);
            }}
            className="text-left rounded-lg border-2 border-border hover:border-accent px-4 py-2.5 transition"
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function QuizBoard() {
  const [mode, setMode] = useState<Mode>("trivia");
  return (
    <div className="max-w-xl mx-auto">
      <div className="flex justify-center gap-2 mb-6">
        {(["trivia", "personality"] as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              mode === m ? "bg-accent text-white" : "border border-border opacity-70"
            }`}
          >
            {m === "trivia" ? "Trivia" : "Which cat are you?"}
          </button>
        ))}
      </div>
      {mode === "trivia" ? <Trivia /> : <Personality />}
    </div>
  );
}
