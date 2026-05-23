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
    <div className="relative w-16 h-16 rounded-sm border-2 border-border overflow-hidden shrink-0 bg-surface-2">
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
      <p className="dither-hatch rounded-sm border-2 border-warning bg-warning/10 px-4 py-2 text-sm">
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
        className="rounded-sm border-2 border-border bg-background px-4 py-2.5 text-base focus:outline-none focus:border-primary"
      />

      {showAiPrompt && (
        <div className="dither-frame rounded-md bg-primary/5 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">
            No match for &ldquo;<strong>{query}</strong>&rdquo; in our list. Ask the AI to check?
          </p>
          <button
            type="button"
            onClick={lookupViaAi}
            className="dither-frame rounded-md bg-primary text-white font-semibold px-4 py-2 text-sm shrink-0"
          >
            🤖 Ask the AI
          </button>
        </div>
      )}

      {aiLoading && (
        <div className="dither-frame rounded-md bg-surface p-4 text-sm text-foreground/70 animate-pulse">
          Asking the AI…
        </div>
      )}

      {aiResult && aiResult.kind === "ok" && (
        <div className="dither-frame rounded-md bg-primary/5 p-4 flex gap-4">
          {aiResult.image ? (
            <div className="relative w-24 h-24 rounded-sm border-2 border-border overflow-hidden shrink-0 bg-surface-2">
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
              <span className="font-display text-lg font-semibold capitalize">{aiResult.food}</span>
              <span
                className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] rounded-sm border border-border px-2 py-0.5 ${SAFETY_META[aiResult.safety].badge}`}
              >
                {SAFETY_META[aiResult.safety].label}
              </span>
            </div>
            <p className="text-sm text-foreground/85">{aiResult.note}</p>
            {aiResult.altNames.length > 0 && (
              <p className="font-mono text-xs text-foreground/60">
                Also known as: {aiResult.altNames.join(", ")}
              </p>
            )}
            <p className="font-mono text-[10px] text-foreground/55 mt-1">
              🤖 AI-generated via Adesso AI Hub{aiResult.cached ? " · cached" : ""}.
              {aiResult.image?.credit && ` Photo: ${aiResult.image.credit}.`}
            </p>
          </div>
        </div>
      )}

      {aiResult && (aiResult.kind === "not_configured" || aiResult.kind === "error") && (
        <div className="dither-hatch rounded-sm border-2 border-warning bg-warning/10 p-4 text-sm">
          {aiResult.message}
        </div>
      )}

      {results.length === 0 && !showAiPrompt && !aiLoading && !aiResult && (
        <p className="text-foreground/65 text-sm">
          No match for &ldquo;{query}&rdquo;. Try a simpler word, or ask your vet
          about anything not listed.
        </p>
      )}

      {results.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {results.map((f) => (
            <li
              key={f.slug}
              className="dither-frame rounded-md bg-surface p-4 flex gap-3"
            >
              <FoodImage food={f} />
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-semibold">{f.name}</span>
                  <span
                    className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] rounded-sm border border-border px-2 py-0.5 ${SAFETY_META[f.safety].badge}`}
                  >
                    {SAFETY_META[f.safety].label}
                  </span>
                </div>
                <p className="text-sm text-foreground/75">{f.note}</p>
                {f.imageCredit && (
                  <a
                    href={f.imageHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[10px] text-foreground/45 hover:underline w-fit"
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
