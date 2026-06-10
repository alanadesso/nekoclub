"use client";

import { useCallback, useEffect, useState } from "react";

type Mark = "correct" | "present" | "absent";
const MAX_GUESSES = 6;
const WORD_LEN = 5;

function scoreGuess(guess: string, solution: string): Mark[] {
  const marks: Mark[] = Array(WORD_LEN).fill("absent");
  const counts: Record<string, number> = {};
  for (const c of solution) counts[c] = (counts[c] ?? 0) + 1;
  for (let i = 0; i < WORD_LEN; i++) {
    if (guess[i] === solution[i]) {
      marks[i] = "correct";
      counts[guess[i]]--;
    }
  }
  for (let i = 0; i < WORD_LEN; i++) {
    if (marks[i] !== "correct" && counts[guess[i]] > 0) {
      marks[i] = "present";
      counts[guess[i]]--;
    }
  }
  return marks;
}

// Wordle-standard tile palette (green/yellow/grey) is genre convention.
// Pair with thicker print-style borders so it sits within the sticker design system.
const MARK_BG: Record<Mark, string> = {
  correct: "bg-success text-white border-border",
  present: "bg-warning text-white border-border",
  absent: "bg-foreground/55 text-white border-border",
};
const MARK_EMOJI: Record<Mark, string> = { correct: "🟩", present: "🟨", absent: "⬜" };

const KEY_ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

export default function CatdleBoard({
  solution,
  dayNumber,
}: {
  solution: string;
  dayNumber: number;
}) {
  const [guesses, setGuesses] = useState<string[]>([]);
  const [current, setCurrent] = useState("");
  const [copied, setCopied] = useState(false);

  const won = guesses[guesses.length - 1] === solution;
  const done = won || guesses.length >= MAX_GUESSES;

  const onKey = useCallback(
    (raw: string) => {
      if (done) return;
      const key = raw.toUpperCase();
      if (key === "ENTER") {
        if (current.length === WORD_LEN) {
          setGuesses((g) => [...g, current]);
          setCurrent("");
        }
      } else if (key === "BACKSPACE") {
        setCurrent((c) => c.slice(0, -1));
      } else if (/^[A-Z]$/.test(key) && current.length < WORD_LEN) {
        setCurrent((c) => c + key);
      }
    },
    [current, done],
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "Backspace" || /^[a-zA-Z]$/.test(e.key)) {
        onKey(e.key);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onKey]);

  // Per-letter best result, for colouring the on-screen keyboard.
  const keyState: Record<string, Mark> = {};
  for (const g of guesses) {
    scoreGuess(g, solution).forEach((m, i) => {
      const c = g[i];
      const rank = { absent: 0, present: 1, correct: 2 };
      if (!(c in keyState) || rank[m] > rank[keyState[c]]) keyState[c] = m;
    });
  }

  const share = () => {
    const grid = guesses
      .map((g) => scoreGuess(g, solution).map((m) => MARK_EMOJI[m]).join(""))
      .join("\n");
    const text = `Catdle #${dayNumber} ${won ? guesses.length : "X"}/${MAX_GUESSES}\n${grid}`;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const rows = Array.from({ length: MAX_GUESSES }, (_, r) => {
    if (r < guesses.length) return { letters: guesses[r], marks: scoreGuess(guesses[r], solution) };
    if (r === guesses.length) return { letters: current.padEnd(WORD_LEN), marks: null };
    return { letters: " ".repeat(WORD_LEN), marks: null };
  });

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="grid grid-rows-6 gap-1.5">
        {rows.map((row, r) => (
          <div key={r} className="grid grid-cols-5 gap-1.5">
            {Array.from({ length: WORD_LEN }, (_, c) => {
              const ch = row.letters[c]?.trim() ?? "";
              const mark = row.marks?.[c];
              return (
                <div
                  key={c}
                  className={`font-display w-12 h-12 sm:w-14 sm:h-14 grid place-items-center text-xl font-bold rounded-sm border-2 ${
                    mark
                      ? MARK_BG[mark]
                      : ch
                        ? "border-border bg-surface"
                        : "border-border-soft bg-surface"
                  }`}
                >
                  {ch}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {done && (
        <div className="flex flex-col items-center gap-2">
          <p className="font-display text-xl font-semibold">
            {won ? "🎉 Nailed it!" : `😿 The word was ${solution}`}
          </p>
          <button
            onClick={share}
            className="sticker-card rounded-md bg-foreground text-background px-4 py-2 text-sm font-semibold"
          >
            {copied ? "Copied!" : "Share result"}
          </button>
        </div>
      )}

      <div className="flex flex-col gap-1.5 w-full max-w-md">
        {KEY_ROWS.map((rowKeys, i) => (
          <div key={i} className="flex justify-center gap-1">
            {i === 2 && (
              <button
                onClick={() => onKey("ENTER")}
                className="px-2 h-11 rounded-sm border border-border bg-surface-2 text-xs font-semibold"
              >
                ENTER
              </button>
            )}
            {rowKeys.split("").map((k) => (
              <button
                key={k}
                onClick={() => onKey(k)}
                className={`flex-1 h-11 rounded-sm border border-border text-sm font-semibold ${
                  keyState[k] ? MARK_BG[keyState[k]] : "bg-surface-2"
                }`}
              >
                {k}
              </button>
            ))}
            {i === 2 && (
              <button
                onClick={() => onKey("BACKSPACE")}
                className="px-2 h-11 rounded-sm border border-border bg-surface-2 text-xs font-semibold"
              >
                ⌫
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
