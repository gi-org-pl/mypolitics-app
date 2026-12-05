// Relative import: React Router loads this file for its config, where the
// `@` alias is not resolved.
import { AI_CRAWLER_DISALLOWED_PATHS, AI_CRAWLERS } from "../../constants/seo";

// The robots.txt of a build. A build kept out of search engines (the dev
// site) disallows everything and names no sitemap. Any other build allows
// everything to every crawler and names its sitemap: pages that must not be
// indexed say so with their own `noindex`, which a search engine can only
// read on a page it is allowed to fetch, so results are not disallowed for
// it. The crawlers of language models get a group of their own (#411): they
// may read the public pages, but not the results and sign-in, because they do
// not reliably honour a `noindex`.
export const toRobotsTxt = (noIndex: boolean, sitemapUrl: string): string =>
  noIndex
    ? "User-agent: *\nDisallow: /\n"
    : [
        "User-agent: *",
        "Allow: /",
        "",
        ...AI_CRAWLERS.map((crawler) => `User-agent: ${crawler}`),
        ...AI_CRAWLER_DISALLOWED_PATHS.map((path) => `Disallow: ${path}`),
        "Allow: /",
        "",
        `Sitemap: ${sitemapUrl}`,
        "",
      ].join("\n");
