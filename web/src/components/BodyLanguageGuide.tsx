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
            className={`sticker-card rounded-md px-3 py-1 text-sm transition ${
              active === c
                ? "bg-primary text-white font-semibold"
                : "bg-surface text-foreground/75 hover:text-foreground"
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
            <section key={g.category} className="sticker-card rounded-md bg-surface overflow-hidden flex flex-col">
              {photo && (
                <div className="relative aspect-[3/2] w-full border-b-2 border-border">
                  <Image src={photo} alt={`Cat showing ${g.category.toLowerCase()} signals`} fill className="object-cover" sizes="(max-width: 640px) 100vw, 400px" unoptimized />
                </div>
              )}
              <div className="p-4 flex flex-col gap-3">
                <h2 className="font-display text-xl font-semibold">
                  <span aria-hidden className="mr-1.5">{g.emoji}</span>
                  {g.category}
                </h2>
                <ul className="flex flex-col gap-2.5">
                  {g.signals.map((s) => (
                    <li key={s.signal} className="text-sm">
                      <span className="font-semibold">{s.signal}</span>
                      <span className="text-foreground/70"> — {s.meaning}</span>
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
