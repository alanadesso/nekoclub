"use client";

import { useRef, useState } from "react";

// Two sources: real CC/CC0 cat recordings from Wikimedia Commons (played via <audio>),
// and approximations synthesised live with the Web Audio API (no files, nothing to license).
const REAL: { label: string; emoji: string; url: string; credit: string; href: string }[] = [
  {
    label: "Real meow",
    emoji: "🐱",
    url: "https://upload.wikimedia.org/wikipedia/commons/8/81/Meow_of_a_Siamese_cat_-_freemaster2.wav",
    credit: "CC0",
    href: "https://commons.wikimedia.org/wiki/File:Meow_of_a_Siamese_cat_-_freemaster2.wav",
  },
  {
    label: "Real purr",
    emoji: "😻",
    url: "https://upload.wikimedia.org/wikipedia/commons/e/ed/Jupey_purring.wav",
    credit: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Jupey_purring.wav",
  },
];

function playClip(url: string) {
  // Fail-soft: a blocked/failed play (autoplay policy, dead URL) just does nothing.
  new Audio(url).play().catch(() => {});
}

export default function PurrPlayer() {
  const ctxRef = useRef<AudioContext | null>(null);
  const purrRef = useRef<{ stop: () => void } | null>(null);
  const [purring, setPurring] = useState(false);

  function ctx(): AudioContext {
    if (!ctxRef.current) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctxRef.current = new AC();
    }
    return ctxRef.current;
  }

  function glide(from: number, to: number, mid: number | null, dur: number, peak = 0.25) {
    const c = ctx();
    const t = c.currentTime;
    const o = c.createOscillator();
    o.type = "sawtooth";
    const f = c.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 2200;
    const g = c.createGain();
    o.frequency.setValueAtTime(from, t);
    if (mid) o.frequency.linearRampToValueAtTime(mid, t + dur * 0.35);
    o.frequency.linearRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f);
    f.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  const meow = () => glide(650, 700, 1150, 0.6);
  const chirp = () => glide(1100, 1700, null, 0.13, 0.2);
  const trill = () => {
    // a few quick rising blips
    for (let i = 0; i < 4; i++) setTimeout(() => glide(900 + i * 60, 1500, null, 0.1, 0.16), i * 90);
  };

  function togglePurr() {
    if (purring) {
      purrRef.current?.stop();
      purrRef.current = null;
      setPurring(false);
      return;
    }
    const c = ctx();
    const carrier = c.createOscillator();
    carrier.type = "sawtooth";
    carrier.frequency.value = 40; // low rumble
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 220;
    const amp = c.createGain();
    amp.gain.value = 0.18;
    // tremolo: ~26 Hz amplitude modulation gives the purr "motor" pulse
    const lfo = c.createOscillator();
    lfo.frequency.value = 26;
    const lfoGain = c.createGain();
    lfoGain.gain.value = 0.16;
    lfo.connect(lfoGain);
    lfoGain.connect(amp.gain);
    carrier.connect(lp);
    lp.connect(amp);
    amp.connect(c.destination);
    carrier.start();
    lfo.start();
    purrRef.current = {
      stop: () => {
        carrier.stop();
        lfo.stop();
      },
    };
    setPurring(true);
  }

  const Btn = ({ onClick, children, on }: { onClick: () => void; children: React.ReactNode; on?: boolean }) => (
    <button
      onClick={onClick}
      className={`sticker-card font-display rounded-md px-6 py-5 text-lg font-semibold transition ${
        on ? "bg-primary text-white" : "bg-surface text-foreground"
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="flex flex-col gap-8 max-w-xl">
      <section>
        <h2 className="font-display text-xl font-semibold mb-1">Real recordings 🎙️</h2>
        <p className="font-mono text-xs text-foreground/65 uppercase tracking-[0.14em] mb-3">Actual cat recordings, freely licensed from Wikimedia Commons.</p>
        <div className="grid grid-cols-2 gap-3">
          {REAL.map((r) => (
            <div key={r.label} className="flex flex-col gap-1">
              <Btn onClick={() => playClip(r.url)}>
                {r.emoji} {r.label}
              </Btn>
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] text-foreground/45 hover:underline w-fit"
              >
                {r.credit} · Wikimedia Commons
              </a>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold mb-1">Synthesised ✨</h2>
        <p className="font-mono text-xs text-foreground/65 uppercase tracking-[0.14em] mb-3">Generated live in your browser with the Web Audio API — no files.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Btn onClick={togglePurr} on={purring}>
            {purring ? "⏹ Purring…" : "😻 Purr"}
          </Btn>
          <Btn onClick={meow}>🐱 Meow</Btn>
          <Btn onClick={chirp}>🐦 Chirp</Btn>
          <Btn onClick={trill}>✨ Trill</Btn>
        </div>
      </section>
    </div>
  );
}
