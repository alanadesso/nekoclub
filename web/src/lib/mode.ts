// Site modes — Cat Mode & Sleepy Mode (token overrides in globals.css, keyed
// off html[data-mode]). They coexist with the .dark theme class. The no-flash
// inline script in layout.tsx applies the persisted mode pre-paint; this
// module is the runtime toggle + tiny subscribe/emit for UI chips.

export type NekoMode = "" | "cat" | "sleepy";

const subs = new Set<(m: NekoMode) => void>();

export function getMode(): NekoMode {
  if (typeof document === "undefined") return "";
  const m = document.documentElement.dataset.mode;
  return m === "cat" || m === "sleepy" ? m : "";
}

export function setMode(m: NekoMode): void {
  if (typeof document === "undefined") return;
  try {
    if (m) document.documentElement.dataset.mode = m;
    else delete document.documentElement.dataset.mode;
  } catch {
    /* no-op */
  }
  try {
    localStorage.setItem("neko-mode", m);
  } catch {
    /* private browsing */
  }
  for (const cb of subs) cb(m);
}

export function subscribeMode(cb: (m: NekoMode) => void): () => void {
  subs.add(cb);
  return () => {
    subs.delete(cb);
  };
}
