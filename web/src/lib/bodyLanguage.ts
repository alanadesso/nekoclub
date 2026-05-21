// Cat body-language mini-guide for the decoder tab. Meanings are ORIGINAL wording,
// paraphrased from general feline-behaviour knowledge.

export type Signal = { signal: string; meaning: string };

export type SignalGroup = { category: string; emoji: string; signals: Signal[] };

export const SIGNAL_GROUPS: SignalGroup[] = [
  {
    category: "Tail",
    emoji: "🐾",
    signals: [
      { signal: "Straight up, tip softly curled", meaning: "A happy, confident hello — your cat is pleased to see you." },
      { signal: "Puffed up like a bottle brush", meaning: "Startled or frightened; they're trying to look bigger. Give them space." },
      { signal: "Swishing or thumping hard", meaning: "Irritation building — a polite warning to back off." },
      { signal: "Wrapped around you or another cat", meaning: "Friendly affection, the feline version of a hug." },
      { signal: "Low or tucked under the body", meaning: "Nervous, submissive, or feeling unwell." },
    ],
  },
  {
    category: "Ears",
    emoji: "👂",
    signals: [
      { signal: "Forward and upright", meaning: "Curious, alert, and engaged with something interesting." },
      { signal: "Swivelling around", meaning: "Tracking sounds — they're gathering information." },
      { signal: "Flattened sideways ('airplane ears')", meaning: "Anxious or conflicted; the situation feels uncertain." },
      { signal: "Pinned flat back", meaning: "Frightened or angry — a clear sign to stop." },
    ],
  },
  {
    category: "Eyes",
    emoji: "👀",
    signals: [
      { signal: "Slow, languid blink", meaning: "A 'cat kiss' — pure trust and affection. Try blinking back." },
      { signal: "Wide pupils (dilated)", meaning: "Excited, playful, or scared — read it alongside the body." },
      { signal: "Narrow slit pupils", meaning: "Content and relaxed in bright calm, or focused and tense if hunting." },
      { signal: "Hard unblinking stare", meaning: "A challenge or a threat between cats — not a friendly look." },
    ],
  },
  {
    category: "Posture",
    emoji: "🧍",
    signals: [
      { signal: "Belly-up roll", meaning: "Deep trust — though it's not always an invitation to rub the tummy." },
      { signal: "Arched back, fur raised", meaning: "Defensive and frightened, puffing up to seem larger." },
      { signal: "Crouched, weight on paws", meaning: "Ready to pounce in play, or coiled and wary." },
      { signal: "Kneading with paws", meaning: "Comfort and contentment, a soothing kittenhood habit." },
      { signal: "Head-butting (bunting)", meaning: "Marking you as family and showing affection." },
    ],
  },
  {
    category: "Sounds",
    emoji: "🔊",
    signals: [
      { signal: "Purring", meaning: "Usually contentment, but sometimes self-soothing when stressed or hurt." },
      { signal: "Chirping or trilling", meaning: "A friendly greeting, often 'follow me' to food or a favourite spot." },
      { signal: "Chattering at a window", meaning: "Excited, frustrated hunting instinct aimed at unreachable prey." },
      { signal: "Hissing or growling", meaning: "Fear or anger — a firm 'leave me alone' warning." },
      { signal: "Insistent meowing", meaning: "A request aimed squarely at you: food, attention, or an open door." },
    ],
  },
];
