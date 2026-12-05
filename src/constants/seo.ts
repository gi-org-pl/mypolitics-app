// The constants of crawling also reach the config of React Router (the
// pages to prerender, the files written after the build), which does not
// resolve the `@` alias: they import by relative paths.
import { LEGAL_DOCUMENT_PATHS } from "./legal";

// The pages search engines may index, as addresses inside the site. The
// sitemap lists exactly these, and each of them is prerendered, so the list
// of the sitemap and the list of prerendered pages cannot drift apart.
export const INDEXABLE_PATHS: readonly string[] =
  Object.values(LEGAL_DOCUMENT_PATHS);

// The pages written out as HTML when the app is built: the indexable ones,
// and the pages that are not indexed but whose head still has to reach a
// crawler that runs no scripts.
export const PRERENDER_PATHS: readonly string[] = [...INDEXABLE_PATHS];

// The files written into the root of the built site after the build.
export const ROBOTS_FILE = "robots.txt";
export const SITEMAP_FILE = "sitemap.xml";

// The robots meta tag of a build kept out of search engines (the dev site).
export const NOINDEX_ROBOTS = "noindex, nofollow";
