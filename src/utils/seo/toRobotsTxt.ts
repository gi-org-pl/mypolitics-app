// Relative import: React Router loads this file for its config, where the
// `@` alias is not resolved.
import { AI_CRAWLERS } from "../../constants/seo";

// The robots.txt of a build. A build kept out of search engines (the dev
// site) disallows everything and names no sitemap. Any other build allows
// everything and names its sitemap: pages that must not be indexed say so
// with their own `noindex`, which a crawler can only read on a page it is
// allowed to fetch, so nothing is disallowed there. The crawlers of language
// models get a group of their own with the same rule, so the policy for them
// is written down (#411).
export const toRobotsTxt = (noIndex: boolean, sitemapUrl: string): string =>
  noIndex
    ? "User-agent: *\nDisallow: /\n"
    : [
        "User-agent: *",
        "Allow: /",
        "",
        ...AI_CRAWLERS.map((crawler) => `User-agent: ${crawler}`),
        "Allow: /",
        "",
        `Sitemap: ${sitemapUrl}`,
        "",
      ].join("\n");
