"use client";

import { useEffect, useState } from "react";
import { Show, SignInButton, useUser } from "@clerk/nextjs";
import { authEnabled } from "@/lib/authConfig";

/**
 * Per-page comments — DORMANT until the owner enables Clerk + Upstash (see
 * lib/authConfig.ts and /api/comments). Mounted unconditionally by server
 * pages; renders null today, so the pages are identical to the pre-auth site.
 *
 * Fail-soft everywhere: a dead API, missing env, or fetch error simply hides
 * the section — it never breaks the page. Posting is optimistic: the comment
 * appears immediately; a failed POST is silently dropped on next load.
 *
 * Clerk v7 note: <SignedIn>/<SignedOut> became <Show when=…>.
 */

type Comment = { id: string; author: string; text: string; ts: number };

const MAX_TEXT = 500;

export default function Comments({ pageKey }: { pageKey: string }) {
  // The whole feature is auth-era — without Clerk it doesn't exist. Hooks live
  // in the inner component so this early return stays hook-rule clean.
  if (!authEnabled) return null;
  return <CommentsPanel pageKey={pageKey} />;
}

function CommentsPanel({ pageKey }: { pageKey: string }) {
  // null = loading or hidden (not_configured / error); [] = configured, empty.
  const [comments, setComments] = useState<Comment[] | null>(null);
  const [draft, setDraft] = useState("");
  const [posting, setPosting] = useState(false);
  const { user } = useUser();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/comments?key=${encodeURIComponent(pageKey)}`);
        if (!res.ok) return; // stay hidden
        const json = (await res.json()) as { kind: string; comments?: Comment[] };
        if (!cancelled && json.kind === "ok" && Array.isArray(json.comments)) {
          setComments(json.comments);
        }
        // not_configured / error → stay null → render nothing.
      } catch {
        // fetch failed — stay hidden.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [pageKey]);

  if (comments === null) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim().replace(/[<>]/g, "").slice(0, MAX_TEXT);
    if (!text || posting) return;

    // Optimistic append (newest first) — mirrors what the server stores.
    const optimistic: Comment = {
      id: `local-${Date.now()}`,
      author: user?.firstName?.trim() || user?.username?.trim() || "cat person",
      text,
      ts: Date.now(),
    };
    setComments((prev) => [optimistic, ...(prev ?? [])]);
    setDraft("");
    setPosting(true);
    try {
      await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: pageKey, text }),
      });
      // Fail-soft: any non-ok outcome keeps the optimistic entry for this
      // session; it simply won't be there on the next load.
    } catch {
      // Network error — same fail-soft behaviour.
    } finally {
      setPosting(false);
    }
  };

  return (
    <section data-testid="comments" className="mt-10" aria-label="Comments">
      <div className="sticker-panel px-5 py-4" data-tone="lime">
        <p className="font-mono text-xs uppercase tracking-[0.18em] mb-3 text-[#14215A]/70">
          Cat chat 💬
        </p>

        {comments.length === 0 ? (
          <p className="text-sm text-[#14215A]/75 mb-3">No comments yet — be the first meow.</p>
        ) : (
          <ul className="flex flex-col gap-2 mb-3">
            {comments.map((c) => (
              <li key={c.id} className="bg-surface border-2 border-border rounded-lg px-3 py-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/55">
                  {c.author}
                </p>
                <p className="text-sm text-foreground whitespace-pre-wrap break-words">{c.text}</p>
              </li>
            ))}
          </ul>
        )}

        <Show when="signed-in">
          <form onSubmit={submit} className="flex flex-col gap-2">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={MAX_TEXT}
              rows={2}
              placeholder="Say something nice about cats…"
              aria-label="Write a comment"
              className="w-full bg-surface border-2 border-border rounded-lg px-3 py-2 text-sm text-foreground resize-y"
            />
            <button
              type="submit"
              disabled={posting || draft.trim().length === 0}
              className="sticker-chip sticker-chip--int self-start text-foreground disabled:opacity-50"
            >
              Post comment
            </button>
          </form>
        </Show>
        <Show when="signed-out">
          <SignInButton mode="modal">
            <button type="button" className="sticker-chip sticker-chip--int text-foreground">
              <span aria-hidden>🐾</span> Sign in to comment
            </button>
          </SignInButton>
        </Show>
      </div>
    </section>
  );
}
