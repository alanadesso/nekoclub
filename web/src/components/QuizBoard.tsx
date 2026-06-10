"use client";

import { useEffect, useState } from "react";
import { ARCHETYPES, PERSONALITY, TRIVIA } from "@/lib/quiz";

type Mode = "trivia" | "personality";

// Fisher-Yates: a fresh random order each play, so the quiz isn't the same twice.
function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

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
      className="sticker-card rounded-md bg-primary text-white px-4 py-2 text-sm font-semibold"
    >
      {copied ? "Copied!" : "Share result"}
    </button>
  );
}

function Trivia() {
  // SSR renders the original order; shuffle after mount to avoid a hydration mismatch.
  const [questions, setQuestions] = useState<typeof TRIVIA>(TRIVIA);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  useEffect(() => setQuestions(shuffle(TRIVIA)), []);

  if (step >= questions.length) {
    const score = results.filter(Boolean).length;
    const grid = results.map((r) => (r ? "✅" : "❌")).join("");
    return (
      <div className="text-center flex flex-col items-center gap-3">
        <p className="font-display text-3xl font-bold">
          {score} / {questions.length} 🐱
        </p>
        <p className="font-mono text-foreground/70">{grid}</p>
        <div className="flex gap-2">
          <ShareButton text={`NekoClub Cat Quiz: ${score}/${questions.length}\n${grid}\nplay at /quiz`} />
          <button
            onClick={() => {
              setQuestions(shuffle(TRIVIA));
              setStep(0);
              setPicked(null);
              setResults([]);
            }}
            className="sticker-card rounded-md bg-surface px-4 py-2 text-sm font-semibold"
          >
            Play again
          </button>
        </div>
      </div>
    );
  }

  const q = questions[step];
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/55 mb-2">
        Question {step + 1} of {questions.length}
      </p>
      <h3 className="font-display font-semibold text-xl mb-4">{q.q}</h3>
      <div className="grid gap-2">
        {q.options.map((opt, i) => {
          const isAnswer = i === q.answer;
          const show = picked !== null;
          const cls = !show
            ? "border-border bg-surface hover:bg-primary/5"
            : isAnswer
              ? "border-success bg-success/15"
              : i === picked
                ? "border-danger bg-danger/10"
                : "border-border bg-surface opacity-60";
          return (
            <button
              key={i}
              disabled={show}
              onClick={() => {
                setPicked(i);
                setResults((r) => [...r, i === q.answer]);
              }}
              className={`text-left rounded-md border-2 px-4 py-2.5 transition ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-sm text-foreground/75">{q.fact}</p>
          <button
            onClick={() => {
              setStep((s) => s + 1);
              setPicked(null);
            }}
            className="sticker-card shrink-0 rounded-md bg-foreground text-background px-4 py-2 text-sm font-semibold"
          >
            {step + 1 === questions.length ? "See score" : "Next"}
          </button>
        </div>
      )}
    </div>
  );
}

function Personality() {
  // SSR renders the original order; shuffle after mount to avoid a hydration mismatch.
  const [questions, setQuestions] = useState<typeof PERSONALITY>(PERSONALITY);
  const [step, setStep] = useState(0);
  const [tally, setTally] = useState<Record<string, number>>({});
  useEffect(() => setQuestions(shuffle(PERSONALITY)), []);

  if (step >= questions.length) {
    const top = Object.entries(tally).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "loaf";
    const a = ARCHETYPES[top];
    return (
      <div className="text-center flex flex-col items-center gap-3">
        <div className="text-5xl" aria-hidden>
          {a.emoji}
        </div>
        <p className="font-display text-2xl font-bold">{a.name}</p>
        <p className="text-foreground/75 max-w-md">{a.blurb}</p>
        <div className="flex gap-2">
          <ShareButton text={`I'm ${a.name} ${a.emoji} — which cat are you? /quiz`} />
          <button
            onClick={() => {
              setQuestions(shuffle(PERSONALITY));
              setStep(0);
              setTally({});
            }}
            className="sticker-card rounded-md bg-surface px-4 py-2 text-sm font-semibold"
          >
            Retake
          </button>
        </div>
      </div>
    );
  }

  const q = questions[step];
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/55 mb-2">
        Question {step + 1} of {questions.length}
      </p>
      <h3 className="font-display font-semibold text-xl mb-4">{q.q}</h3>
      <div className="grid gap-2">
        {q.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => {
              setTally((t) => ({ ...t, [opt.type]: (t[opt.type] ?? 0) + 1 }));
              setStep((s) => s + 1);
            }}
            className="text-left rounded-md border-2 border-border bg-surface hover:bg-primary/5 px-4 py-2.5 transition"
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
            className={`sticker-card rounded-md px-4 py-1.5 text-sm font-semibold transition ${
              mode === m ? "bg-primary text-white" : "bg-surface text-foreground/75"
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
