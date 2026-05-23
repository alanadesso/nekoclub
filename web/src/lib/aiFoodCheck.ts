// Server-only helper for the "Ask the AI" food checker.
//
// Calls Adesso AI Hub via the OpenAI Node SDK (AI Hub is OpenAI-compatible per
// agents/newsroom/clients.py) with strict JSON-schema structured output, then
// looks up a matching image via images.ts (Wikimedia Commons + optional Pexels).
// Langfuse tracing is best-effort: if LANGFUSE_* env vars are missing, tracing
// is silently disabled.
//
// Fails soft everywhere — missing AIHUB keys surface as a typed `not_configured`
// reply rather than a 500. Educational info only, never veterinary advice.

import OpenAI from "openai";
import { Langfuse } from "langfuse";
import { findAnyImage, type FoundImage } from "@/lib/images";

export type AiSafety = "safe" | "caution" | "toxic";

export type AiFoodResult =
  | {
      kind: "ok";
      food: string;
      safety: AiSafety;
      note: string;
      altNames: string[];
      image: FoundImage | null;
      cached: boolean;
    }
  | { kind: "not_configured"; message: string }
  | { kind: "error"; message: string };

const VET_DISCLAIMER =
  "General educational info, not veterinary advice — when in doubt, call your vet.";

const SYSTEM_PROMPT = `You are a feline-nutrition fact-checker. Given a single food, snack or pantry item, judge whether it is SAFE, CAUTION, or TOXIC for an adult domestic cat to eat in small amounts.

Rules:
- Output strict JSON matching the schema. No prose.
- "safety": "safe" only if commonly fed as a treat with no widely-known risk; "caution" if it's non-toxic but problematic (lactose, fat, sugar, choking, mercury, raw, allergens, salt); "toxic" if it's known to cause poisoning or organ damage even in small amounts (chocolate, onion family, grapes/raisins, xylitol, alcohol, caffeine, macadamia, raw dough, lilies' bulbs near food).
- "note": one or two ORIGINAL sentences in plain English. Never copy reference text. Mention WHY when relevant. Add "ask your vet" wording when caution/toxic.
- "alt_names": 0-4 common alternative spellings or related foods (singular noun forms).
- "image_search_query": short, image-friendly phrase to look up a representative photo on Wikimedia Commons (e.g. "lychee fruit", "edamame pods", "cooked shrimp"). Keep it to 1-3 words.
- If the input is not a food (e.g. an object, a pet name, an insult), set safety="caution" with a note saying so.`;

const JSON_SCHEMA = {
  name: "food_check",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      safety: { type: "string", enum: ["safe", "caution", "toxic"] },
      note: { type: "string", minLength: 10, maxLength: 320 },
      alt_names: { type: "array", items: { type: "string" }, maxItems: 4 },
      image_search_query: { type: "string", minLength: 2, maxLength: 60 },
    },
    required: ["safety", "note", "alt_names", "image_search_query"],
  },
} as const;

type RawReply = {
  safety: AiSafety;
  note: string;
  alt_names: string[];
  image_search_query: string;
};

// Tiny LRU cache: avoids re-spending tokens when a user retypes the same word.
const CACHE_MAX = 128;
const cache = new Map<string, AiFoodResult>();
function cacheGet(key: string): AiFoodResult | undefined {
  const v = cache.get(key);
  if (v === undefined) return undefined;
  cache.delete(key);
  cache.set(key, v);
  return { ...v, kind: "ok" in v ? v.kind : v.kind, ...(v.kind === "ok" ? { cached: true } : {}) } as AiFoodResult;
}
function cacheSet(key: string, value: AiFoodResult): void {
  cache.set(key, value);
  if (cache.size > CACHE_MAX) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) cache.delete(oldest);
  }
}

let langfuseClient: Langfuse | null | undefined;
function getLangfuse(): Langfuse | null {
  if (langfuseClient !== undefined) return langfuseClient;
  const { LANGFUSE_PUBLIC_KEY, LANGFUSE_SECRET_KEY, LANGFUSE_HOST } = process.env;
  if (!LANGFUSE_PUBLIC_KEY || !LANGFUSE_SECRET_KEY) {
    langfuseClient = null;
    return null;
  }
  try {
    langfuseClient = new Langfuse({
      publicKey: LANGFUSE_PUBLIC_KEY,
      secretKey: LANGFUSE_SECRET_KEY,
      baseUrl: LANGFUSE_HOST ?? "https://cloud.langfuse.com",
    });
    return langfuseClient;
  } catch {
    langfuseClient = null;
    return null;
  }
}

export async function aiFoodCheck(rawFood: string): Promise<AiFoodResult> {
  const food = rawFood.trim().toLowerCase();
  if (!food || food.length > 60) {
    return { kind: "error", message: "Please type a food between 1 and 60 characters." };
  }

  const cached = cacheGet(food);
  if (cached) return cached;

  const baseURL = process.env.AIHUB_BASE_URL;
  const apiKey = process.env.AIHUB_API_KEY;
  const model = process.env.AIHUB_MODEL_SCORING || process.env.AIHUB_MODEL;
  if (!baseURL || !apiKey || !model) {
    return {
      kind: "not_configured",
      message:
        "AI lookup isn't configured here. Set AIHUB_BASE_URL, AIHUB_API_KEY and AIHUB_MODEL — meanwhile, ask your vet.",
    };
  }

  const client = new OpenAI({ baseURL, apiKey, timeout: 25_000 });
  const langfuse = getLangfuse();
  const trace = langfuse?.trace({ name: "food-check", input: { food } });

  let raw: RawReply;
  try {
    const response = await client.chat.completions.create({
      model,
      temperature: 0,
      max_tokens: 320,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Food: ${food}` },
      ],
      response_format: { type: "json_schema", json_schema: JSON_SCHEMA },
    });
    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error("empty LLM response");
    raw = JSON.parse(content) as RawReply;
    trace?.generation({
      name: "aihub-food-check",
      model,
      input: food,
      output: raw,
      usage: response.usage
        ? {
            input: response.usage.prompt_tokens,
            output: response.usage.completion_tokens,
            total: response.usage.total_tokens,
          }
        : undefined,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    trace?.update({ output: { error: message } });
    await langfuse?.flushAsync().catch(() => undefined);
    return {
      kind: "error",
      message: "The AI lookup failed — try again, or ask your vet for now.",
    };
  }

  const image = await findAnyImage(raw.image_search_query);
  const note = raw.note.includes("vet") ? raw.note : `${raw.note} ${VET_DISCLAIMER}`;

  const result: AiFoodResult = {
    kind: "ok",
    food,
    safety: raw.safety,
    note,
    altNames: raw.alt_names ?? [],
    image,
    cached: false,
  };
  cacheSet(food, result);
  trace?.update({ output: result });
  await langfuse?.flushAsync().catch(() => undefined);
  return result;
}
