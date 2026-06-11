"use client";

import { useState } from "react";
import Image from "next/image";
import { humanAge, lifeStage, SENIOR_STAGES } from "@/lib/catAge";
import AffiliateCard from "@/components/AffiliateCard";
import ShareButton from "@/components/ShareButton";

export default function CatAgeCalculator({ photo }: { photo?: string }) {
  const [years, setYears] = useState(3);
  const human = humanAge(years);
  const stage = lifeStage(years);
  const showSenior = SENIOR_STAGES.includes(stage.stage);

  return (
    <div className="flex flex-col gap-6 max-w-xl">
      <div className="sticker-card rounded-md bg-surface p-5 flex flex-col gap-4">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Your cat&apos;s age (in years)
          <input
            type="number"
            min={0}
            max={30}
            step={0.5}
            value={years}
            onChange={(e) => setYears(Math.max(0, Math.min(30, Number(e.target.value) || 0)))}
            className="rounded-sm border-2 border-border bg-background px-3 py-2 font-mono text-base w-32 focus:outline-none focus:border-primary"
          />
        </label>
        <input
          type="range"
          min={0}
          max={25}
          step={0.5}
          value={Math.min(years, 25)}
          onChange={(e) => setYears(Number(e.target.value))}
          className="w-full accent-[var(--primary)]"
          aria-label="Cat age slider"
        />
        <div>
          <p className="font-display text-5xl font-bold text-primary leading-none">
            ≈ {human}{" "}
            <span className="text-xl font-semibold text-foreground/70">human years</span>
          </p>
          <p className="mt-3 text-sm">
            <span className="font-semibold">{stage.label}</span> — {stage.note}
          </p>
          <div className="mt-3">
            <ShareButton
              menu
              title="Cat Years Calculator"
              text={`My cat is ${human} in human years 🐾 (${stage.label})`}
              url="/cat-years"
              label="share my result ↗"
            />
          </div>
        </div>
      </div>

      {photo && (
        <div className="sticker-card relative aspect-[3/2] w-full overflow-hidden rounded-md">
          <Image src={photo} alt="A cat" fill className="object-cover" sizes="(max-width: 640px) 100vw, 600px" unoptimized />
        </div>
      )}

      {showSenior && (
        <AffiliateCard
          product={{
            title: "Senior Cat Wellness Bundle",
            blurb: "Joint support, softer kibble, and a cosy orthopaedic bed for older cats.",
            priceHint: "From $24",
          }}
        />
      )}
    </div>
  );
}
