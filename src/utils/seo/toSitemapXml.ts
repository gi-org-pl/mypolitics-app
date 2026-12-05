// Relative imports: React Router loads this file for its config, where the
// `@` alias is not resolved.
import { escapeXml } from "../text/escapeXml";

// A sitemap (https://www.sitemaps.org/protocol.html) of the given absolute
// addresses, in their order. No `lastmod`: it is given only where a real
// date of the page is known, and none is yet.
export const toSitemapXml = (urls: readonly string[]): string =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => `  <url>\n    <loc>${escapeXml(url)}</loc>\n  </url>`),
    "</urlset>",
    "",
  ].join("\n");
