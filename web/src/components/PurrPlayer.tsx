"use client";

import { useRef, useState } from "react";

// Cat sounds synthesised in-browser with the Web Audio API — nothing is recorded
// or downloaded, so there's nothing to license. Approximations, not field recordings.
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
      className={`rounded-2xl border-2 px-6 py-5 text-lg font-semibold transition hover:shadow-md ${
        on ? "border-accent bg-accent/10" : "border-border bg-surface hover:border-accent"
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl">
      <Btn onClick={togglePurr} on={purring}>
        {purring ? "⏹ Purring…" : "😻 Purr"}
      </Btn>
      <Btn onClick={meow}>🐱 Meow</Btn>
      <Btn onClick={chirp}>🐦 Chirp</Btn>
      <Btn onClick={trill}>✨ Trill</Btn>
    </div>
  );
}
