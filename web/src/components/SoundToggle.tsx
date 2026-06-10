"use client";

import { useEffect, useState } from "react";
import { sfx } from "@/lib/sfx";

/**
 * Header chip toggling the site-wide SFX singleton. SSR renders the muted
 * state (the default); the effect syncs to the persisted preference after
 * mount — no hydration mismatch. Unmuting plays a confirmation chirp (we're
 * inside a user gesture, so the AudioContext may be created).
 */
export default function SoundToggle() {
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    setMuted(sfx.isMuted());
    return sfx.subscribe(setMuted);
  }, []);

  const toggle = () => {
    const nowMuted = sfx.toggle();
    if (!nowMuted) sfx.play("chirp");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      data-magnetic
      aria-label={muted ? "Turn sound on" : "Turn sound off"}
      title={muted ? "Sound on" : "Sound off"}
      className="sticker-chip sticker-chip--int shrink-0 w-9 h-9 justify-center p-0 text-foreground"
    >
      <span aria-hidden>{muted ? "🔇" : "🔊"}</span>
    </button>
  );
}
