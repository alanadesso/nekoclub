// Shared OG-card layout for the file-convention opengraph-image.tsx routes.
// Rendered by satori (via next/og ImageResponse), so: flexbox only, explicit
// `display: flex` on every multi-child div, and HARDCODED brand tokens — the
// CSS variables from globals.css don't exist here. No remote fetches and no
// fs font loading: the build must never depend on the network (satori's
// bundled default font covers the latin text).

import type { ReactElement } from "react";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// Brand tokens (mirrors globals.css, hardcoded on purpose).
const MAGENTA = "#D1126B";
const LIME = "#C8FF2E";
const NAVY = "#14215A";
const CREAM = "#fbf7f0";

export function renderOgCard({
  kicker,
  title,
  sub,
  emoji,
}: {
  kicker: string;
  title: string;
  sub?: string;
  emoji?: string;
}): ReactElement {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: CREAM,
        padding: 36,
      }}
    >
      {/* Sticker-card frame: chunky navy border + hard offset shadow. */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          border: `8px solid ${NAVY}`,
          borderRadius: 28,
          boxShadow: `14px 16px 0 ${MAGENTA}`,
          padding: "52px 64px",
        }}
      >
        {/* Kicker chip */}
        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              backgroundColor: LIME,
              color: NAVY,
              border: `4px solid ${NAVY}`,
              borderRadius: 999,
              padding: "10px 28px",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            {kicker}
          </div>
        </div>

        {/* Emoji + title */}
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          {emoji && <div style={{ display: "flex", fontSize: 150 }}>{emoji}</div>}
          <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
            <div
              style={{
                display: "flex",
                color: NAVY,
                fontSize: title.length > 26 ? 64 : 84,
                fontWeight: 800,
                lineHeight: 1.05,
              }}
            >
              {title}
            </div>
            {sub && (
              <div
                style={{
                  display: "flex",
                  color: MAGENTA,
                  fontSize: 34,
                  fontWeight: 700,
                }}
              >
                {sub}
              </div>
            )}
          </div>
        </div>

        {/* Wordmark footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              color: MAGENTA,
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: 2,
            }}
          >
            NekoClub
          </div>
          <div
            style={{
              display: "flex",
              color: NAVY,
              fontSize: 26,
              fontWeight: 700,
              opacity: 0.75,
            }}
          >
            nekoclub.vercel.app
          </div>
        </div>
      </div>
    </div>
  );
}
