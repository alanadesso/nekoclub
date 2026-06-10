// Imperative bridge to the single shared <FxCanvas /> overlay mounted in
// layout.tsx. Plain module so anything (egg engine, boop buttons, sticker
// board) can fire particles without prop-drilling. Every call is a silent
// no-op until the canvas registers itself (and during SSR).

export type BurstKind = "hearts" | "paws" | "confetti" | "sparkle";

export type BurstOpts = {
  x: number;
  y: number;
  kind: BurstKind;
  count?: number;
};

export type FxImpl = {
  burst(opts: BurstOpts): void;
  flyby(): void;
  zoomies(): void;
};

let impl: FxImpl | null = null;

/** Called by FxCanvas on mount/unmount. */
export function registerFx(i: FxImpl | null): void {
  impl = i;
}

export const fx = {
  /** Particle burst at a viewport point (hearts/paws/confetti/sparkle). */
  burst(opts: BurstOpts): void {
    impl?.burst(opts);
  },
  /** Original-art cat + rainbow trail crossing the viewport once (~2.5s). */
  flyby(): void {
    impl?.flyby();
  },
  /** A handful of cat emoji dash across at staggered heights. */
  zoomies(): void {
    impl?.zoomies();
  },
};
