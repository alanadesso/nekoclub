"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { FOODS, SAFETY_META, type Food, type Safety } from "@/lib/foods";

function sortFoods(a: Food, b: Food): number {
  const r = SAFETY_META[a.safety].rank - SAFETY_META[b.safety].rank;
  return r !== 0 ? r : a.name.localeCompare(b.name);
}

type AiOk = {
  kind: "ok";
  food: string;
  safety: Safety;
  note: string;
  altNames: string[];
  image: { url: string; credit: string; href: string; alt: string } | null;
  cached: boolean;
};
type AiNotConfigured = { kind: "not_configured"; message: string };
type AiError = { kind: "error"; message: string };
type AiResult = AiOk | AiNotConfigured | AiError;

function FoodImage({ food }: { food: Food }) {
  if (!food.image) {
    return (
      <div className="text-3xl shrink-0" aria-hidden>
        {food.emoji}
      </div>
    );
  }
  return (
    <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-black/5 dark:bg-white/5">
      <Image
        src={food.image}
        alt={food.name}
        fill
        sizes="64px"
        className="object-cover"
      />
    </div>
  );
}

export default function FoodChecker() {
  const [query, setQuery] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AiResult | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = q ? FOODS.filter((f) => f.name.toLowerCase().includes(q)) : FOODS;
    return [...matched].sort(sortFoods);
  }, [query]);

  const lookupViaAi = async () => {
    const food = query.trim();
    if (!food) return;
    setAiLoading(true);
    setAiResult(null);
    try {
      const res = await fetch("/api/food-check", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ food }),
      });
      const json = (await res.json()) as AiResult;
      setAiResult(json);
    } catch {
      setAiResult({ kind: "error", message: "The AI lookup couldn't reach the server." });
    } finally {
      setAiLoading(false);
    }
  };

  const showAiPrompt = query.trim().length >= 2 && results.length === 0 && !aiLoading && !aiResult;

  return (
    <div className="flex flex-col gap-5">
      <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm">
        ⚠️ General information, not veterinary advice — when in doubt, call your vet.
      </p>

      <input
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setAiResult(null);
        }}
        placeholder="Search a food (e.g. chocolate, tuna, lychee, edamame)…"
        className="rounded-lg border border-border bg-background px-4 py-2.5 text-base"
      />

      {showAiPrompt && (
        <div className="rounded-xl border border-accent/40 bg-accent/5 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">
            No match for &ldquo;<strong>{query}</strong>&rdquo; in our list. Ask the AI to check?
          </p>
          <button
            type="button"
            onClick={lookupViaAi}
            className="rounded-lg bg-accent text-white font-semibold px-4 py-2 text-sm hover:opacity-90 active:opacity-80 transition shrink-0"
          >
            🤖 Ask the AI
          </button>
        </div>
      )}

      {aiLoading && (
        <div className="rounded-xl border border-border bg-surface p-4 text-sm opacity-70 animate-pulse">
          Asking the AI…
        </div>
      )}

      {aiResult && aiResult.kind === "ok" && (
        <div className="rounded-xl border-2 border-accent bg-accent/5 p-4 flex gap-4">
          {aiResult.image ? (
            <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-black/5 dark:bg-white/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={aiResult.image.url}
                alt={aiResult.image.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="text-4xl shrink-0">🤔</div>
          )}
          <div className="flex flex-col gap-1.5 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold capitalize">{aiResult.food}</span>
              <span
                className={`text-[11px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5 ${SAFETY_META[aiResult.safety].badge}`}
              >
                {SAFETY_META[aiResult.safety].label}
              </span>
            </div>
            <p className="text-sm opacity-85">{aiResult.note}</p>
            {aiResult.altNames.length > 0 && (
              <p className="text-xs opacity-60">
                Also known as: {aiResult.altNames.join(", ")}
              </p>
            )}
            <p className="text-[10px] opacity-50 mt-1">
              🤖 AI-generated via Adesso AI Hub{aiResult.cached ? " · cached" : ""}.
              {aiResult.image?.credit && ` Photo: ${aiResult.image.credit}.`}
            </p>
          </div>
        </div>
      )}

      {aiResult && (aiResult.kind === "not_configured" || aiResult.kind === "error") && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
          {aiResult.message}
        </div>
      )}

      {results.length === 0 && !showAiPrompt && !aiLoading && !aiResult && (
        <p className="opacity-60 text-sm">
          No match for &ldquo;{query}&rdquo;. Try a simpler word, or ask your vet
          about anything not listed.
        </p>
      )}

      {results.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {results.map((f) => (
            <li
              key={f.slug}
              className="rounded-xl border border-border bg-surface p-4 flex gap-3"
            >
              <FoodImage food={f} />
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{f.name}</span>
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5 ${SAFETY_META[f.safety].badge}`}
                  >
                    {SAFETY_META[f.safety].label}
                  </span>
                </div>
                <p className="text-sm opacity-75">{f.note}</p>
                {f.imageCredit && (
                  <a
                    href={f.imageHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] opacity-40 hover:underline w-fit"
                  >
                    Photo: {f.imageCredit} · Wikimedia Commons
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
