function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Minimal Markdown -> HTML for trusted, self-generated bodies: paragraphs,
 *  **bold**, and [text](url) links. Avoids pulling in a markdown library. */
export function renderMarkdownLite(md: string): string {
  return md
    .split(/\n{2,}/)
    .map((para) => {
      const html = escapeHtml(para.trim())
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(
          /\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g,
          '<a href="$2" target="_blank" rel="noopener noreferrer" class="underline">$1</a>',
        )
        .replace(/\n/g, "<br/>");
      return `<p>${html}</p>`;
    })
    .join("");
}
