"use client";

import { useMemo, useState } from "react";
import {
  NAMES,
  THEME_LABELS,
  type CatName,
  type NameGender,
  type NameTheme,
} from "@/lib/names";
import ShareButton from "@/components/ShareButton";

const COLOR_OPTIONS = [
  "any",
  "black",
  "orange",
  "white",
  "calico",
  "tabby",
  "gray",
  "siamese",
] as const;

type ColorFilter = (typeof COLOR_OPTIONS)[number];

function matches(
  name: CatName,
  gender: NameGender | "any",
  theme: NameTheme | "any",
  color: ColorFilter,
): boolean {
  if (gender !== "any" && name.gender !== "any" && name.gender !== gender) return false;
  if (theme !== "any" && !name.themes.includes(theme)) return false;
  if (color !== "any" && !(name.colors ?? []).includes(color)) return false;
  return true;
}

export default function NameGenerator() {
  const [gender, setGender] = useState<NameGender | "any">("any");
  const [theme, setTheme] = useState<NameTheme | "any">("any");
  const [color, setColor] = useState<ColorFilter>("any");
  const [query, setQuery] = useState("");
  const [spinnerName, setSpinnerName] = useState<CatName | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NAMES.filter((n) => matches(n, gender, theme, color)).filter(
      (n) => !q || n.name.toLowerCase().includes(q) || n.meaning.toLowerCase().includes(q),
    );
  }, [gender, theme, color, query]);

  const spin = () => {
    if (filtered.length === 0) {
      setSpinnerName(null);
      return;
    }
    const pick = filtered[Math.floor(Math.random() * filtered.length)];
    setSpinnerName(pick);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3 sm:grid-cols-4">
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value as NameGender | "any")}
          className="rounded-sm border-2 border-border bg-background px-3 py-2 text-sm focus:outline-none focus:border-primary"
        >
          <option value="any">Any gender</option>
          <option value="boy">Boy</option>
          <option value="girl">Girl</option>
        </select>
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value as NameTheme | "any")}
          className="rounded-sm border-2 border-border bg-background px-3 py-2 text-sm focus:outline-none focus:border-primary"
        >
          <option value="any">Any theme</option>
          {(Object.entries(THEME_LABELS) as [NameTheme, string][]).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
        <select
          value={color}
          onChange={(e) => setColor(e.target.value as ColorFilter)}
          className="rounded-sm border-2 border-border bg-background px-3 py-2 text-sm focus:outline-none focus:border-primary"
        >
          {COLOR_OPTIONS.map((c) => (
            <option key={c} value={c}>
              {c === "any" ? "Any colour" : c[0]!.toUpperCase() + c.slice(1)}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={spin}
          className="sticker-card rounded-md bg-primary text-white font-semibold px-4 py-2 text-sm"
        >
          🎲 Spin a name
        </button>
      </div>

      {spinnerName && (
        <div className="sticker-panel sticker-card rounded-md p-6 text-center" data-tone="magenta">
          <div className="font-mono text-xs uppercase tracking-[0.18em] opacity-80 font-semibold mb-1">
            Your cat&rsquo;s name might be
          </div>
          <div className="font-display text-5xl font-bold">{spinnerName.name}</div>
          <p className="text-sm opacity-90 mt-3">{spinnerName.meaning}</p>
          <div className="flex flex-wrap gap-1.5 justify-center mt-3">
            {spinnerName.themes.map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold rounded-sm px-2 py-0.5 bg-white/20 border border-white/40"
              >
                {THEME_LABELS[t]}
              </span>
            ))}
          </div>
          <div className="mt-4 flex justify-center">
            <ShareButton
              menu
              title="Cat Name Generator"
              text={`My cat's name might be ${spinnerName.name} 🐾 — spin yours!`}
              url="/names"
              label="share this name ↗"
            />
          </div>
        </div>
      )}

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter names or meanings…"
        className="rounded-sm border-2 border-border bg-background px-4 py-2.5 text-base focus:outline-none focus:border-primary"
      />

      <p className="text-sm text-foreground/65">
        Showing {filtered.length} name{filtered.length === 1 ? "" : "s"}.
      </p>

      <ul className="grid gap-2 sm:grid-cols-2">
        {filtered.slice(0, 80).map((n) => (
          <li
            key={n.name}
            className="sticker-card rounded-md bg-surface p-3 flex flex-col gap-1"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display font-semibold text-lg">{n.name}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/55">
                {n.gender !== "any" ? n.gender : ""}
              </span>
            </div>
            <p className="text-sm text-foreground/75">{n.meaning}</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {n.themes.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/60"
                >
                  #{t}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
      {filtered.length > 80 && (
        <p className="font-mono text-xs text-foreground/55 text-center">
          Showing the first 80 — narrow your filters for more.
        </p>
      )}
    </div>
  );
}
