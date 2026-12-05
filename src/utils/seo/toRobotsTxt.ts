// The robots.txt of a build. A build kept out of search engines (the dev
// site) disallows everything and names no sitemap. Any other build allows
// everything and names its sitemap: pages that must not be indexed say so
// with their own `noindex`, which a crawler can only read on a page it is
// allowed to fetch, so nothing is disallowed there.
export const toRobotsTxt = (noIndex: boolean, sitemapUrl: string): string =>
  noIndex
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
