// Site-wide SFX singleton — a plain module (no React context), with tiny
// subscribe/emit so chips can mirror the mute state. Synthesis patterns are
// lifted from PurrPlayer.tsx (sawtooth glide through a lowpass + gain envelope;
// purr = 40 Hz carrier with a 26 Hz LFO tremolo).
//
// Rules (non-negotiable):
// - Muted by default; persisted under localStorage "neko-sound" ("on"/"off").
// - The AudioContext is only created lazily AND only after a real user gesture
//   has been observed (pointerdown/keydown), so autoplay policies never bite.
// - play() is a silent no-op when muted or when Web Audio is unavailable.
//   Nothing in here ever throws.

export type SfxName =
  | "boop"
  | "mrrp"
  | "chirp"
  | "trill"
  | "pop"
  | "tada"
  | "purr-start"
  | "purr-stop";

let initialised = false;
let muted = true;
let gestureSeen = false;
let ctx: AudioContext | null = null;
let purr: { stop: () => void } | null = null;
const subs = new Set<(muted: boolean) => void>();

function init(): void {
  if (initialised || typeof window === "undefined") return;
  initialised = true;
  try {
    muted = localStorage.getItem("neko-sound") !== "on";
  } catch {
    muted = true;
  }
  const arm = () => {
    gestureSeen = true;
  };
  try {
    window.addEventListener("pointerdown", arm, { once: true, capture: true });
    window.addEventListener("keydown", arm, { once: true, capture: true });
  } catch {
    /* no-op */
  }
}

function getCtx(): AudioContext | null {
  if (typeof window === "undefined" || !gestureSeen) return null;
  try {
    if (!ctx) {
      const AC =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") void ctx.resume().catch(() => {});
    return ctx;
  } catch {
    return null;
  }
}

/** Sawtooth glide through a lowpass — the PurrPlayer "voice". */
function glide(
  c: AudioContext,
  from: number,
  to: number,
  mid: number | null,
  dur: number,
  peak = 0.18,
): void {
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
  g.gain.exponentialRampToValueAtTime(peak, t + 0.04);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f);
  f.connect(g);
  g.connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

/** Soft pure tone — for the cozy two-tone boop and the tada arpeggio. */
function tone(c: AudioContext, freq: number, at: number, dur: number, peak = 0.12): void {
  const t = c.currentTime + at;
  const o = c.createOscillator();
  o.type = "triangle";
  o.frequency.value = freq;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  g.connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

/** Filtered noise click — sticker "pop". */
function noisePop(c: AudioContext): void {
  const dur = 0.08;
  const frames = Math.max(1, Math.floor(c.sampleRate * dur));
  const buf = c.createBuffer(1, frames, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames);
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.value = 1400;
  f.Q.value = 1.2;
  const g = c.createGain();
  g.gain.value = 0.25;
  src.connect(f);
  f.connect(g);
  g.connect(c.destination);
  src.start();
}

function startPurr(c: AudioContext): void {
  if (purr) return;
  const carrier = c.createOscillator();
  carrier.type = "sawtooth";
  carrier.frequency.value = 40; // low rumble
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 220;
  const amp = c.createGain();
  amp.gain.value = 0.12;
  // tremolo: ~26 Hz amplitude modulation = the purr "motor"
  const lfo = c.createOscillator();
  lfo.frequency.value = 26;
  const lfoGain = c.createGain();
  lfoGain.gain.value = 0.1;
  lfo.connect(lfoGain);
  lfoGain.connect(amp.gain);
  carrier.connect(lp);
  lp.connect(amp);
  amp.connect(c.destination);
  carrier.start();
  lfo.start();
  purr = {
    stop: () => {
      try {
        carrier.stop();
        lfo.stop();
      } catch {
        /* already stopped */
      }
    },
  };
}

function stopPurr(): void {
  purr?.stop();
  purr = null;
}

function emit(): void {
  for (const cb of subs) cb(muted);
}

export const sfx = {
  play(name: SfxName): void {
    init();
    if (name === "purr-stop") {
      stopPurr(); // always honoured, even muted
      return;
    }
    if (muted) return;
    const c = getCtx();
    if (!c) return;
    try {
      switch (name) {
        case "boop": // soft 2-tone blip
          tone(c, 520, 0, 0.09);
          tone(c, 700, 0.07, 0.1);
          break;
        case "mrrp": // quick up-glide
          glide(c, 320, 760, null, 0.18, 0.14);
          break;
        case "chirp":
          glide(c, 1100, 1700, null, 0.13, 0.16);
          break;
        case "trill": // a few quick rising blips
          for (let i = 0; i < 4; i++) {
            const from = 900 + i * 60;
            setTimeout(() => {
              const cc = getCtx();
              if (cc && !muted) glide(cc, from, 1500, null, 0.1, 0.13);
            }, i * 90);
          }
          break;
        case "pop":
          noisePop(c);
          break;
        case "tada": // 3-note rising arpeggio
          tone(c, 523.25, 0, 0.16);
          tone(c, 659.25, 0.1, 0.16);
          tone(c, 783.99, 0.2, 0.28, 0.14);
          break;
        case "purr-start":
          startPurr(c);
          break;
      }
    } catch {
      /* never throw */
    }
  },

  isMuted(): boolean {
    init();
    return muted;
  },

  setMuted(m: boolean): void {
    init();
    muted = m;
    if (m) stopPurr();
    try {
      localStorage.setItem("neko-sound", m ? "off" : "on");
    } catch {
      /* private browsing */
    }
    emit();
  },

  toggle(): boolean {
    this.setMuted(!muted);
    return muted;
  },

  subscribe(cb: (muted: boolean) => void): () => void {
    init();
    subs.add(cb);
    return () => {
      subs.delete(cb);
    };
  },
};
