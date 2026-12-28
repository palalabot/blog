const SITE = "https://www.getjoe.dev";

const escapeHtml = (text) =>
  text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

// Posts were written for getjoe.dev: /blog/x now lives here, other paths stay there.
const href = (url) => {
  if (url.startsWith("/blog/")) return url.slice("/blog".length);
  return url.startsWith("/") ? SITE + url : url;
};

/** Renders `code` spans and [text](url) links; everything else is escaped. */
export function inline(text) {
  return text
    .split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/)
    .map((part, i) => {
      if (i % 2 === 0) return escapeHtml(part);
      const link = part.match(/^\[(.+)\]\((.+)\)$/);
      return link
        ? `<a href="${escapeHtml(href(link[2]))}">${escapeHtml(link[1])}</a>`
        : `<code>${escapeHtml(part.slice(1, -1))}</code>`;
    })
    .join("");
}
