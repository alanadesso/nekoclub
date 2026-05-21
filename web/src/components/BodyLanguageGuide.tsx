"use client";

import { useState } from "react";
import Image from "next/image";
import { SIGNAL_GROUPS } from "@/lib/bodyLanguage";

export default function BodyLanguageGuide({ photos = [] }: { photos?: string[] }) {
  const [active, setActive] = useState<string>("All");
  const categories = ["All", ...SIGNAL_GROUPS.map((g) => g.category)];
  const groups = active === "All" ? SIGNAL_GROUPS : SIGNAL_GROUPS.filter((g) => g.category === active);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-3 py-1 text-sm transition ${
              active === c
                ? "border-accent bg-accent/10 text-accent font-semibold"
                : "border-border opacity-70 hover:opacity-100"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {groups.map((g) => {
          const idx = SIGNAL_GROUPS.indexOf(g);
          const photo = photos[idx];
          return (
            <section key={g.category} className="rounded-xl border border-border bg-surface overflow-hidden flex flex-col">
              {photo && (
                <div className="relative aspect-[3/2] w-full">
                  <Image src={photo} alt={`Cat showing ${g.category.toLowerCase()} signals`} fill className="object-cover" sizes="(max-width: 640px) 100vw, 400px" unoptimized />
                </div>
              )}
              <div className="p-4 flex flex-col gap-3">
                <h2 className="font-semibold">
                  <span aria-hidden className="mr-1.5">{g.emoji}</span>
                  {g.category}
                </h2>
                <ul className="flex flex-col gap-2.5">
                  {g.signals.map((s) => (
                    <li key={s.signal} className="text-sm">
                      <span className="font-medium">{s.signal}</span>
                      <span className="opacity-70"> — {s.meaning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
