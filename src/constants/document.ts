// Relative imports: this file also reaches the config of React Router, which
// does not resolve the `@` alias. For the same reason it holds no Lingui
// macros: the texts of the head of each page are in `page-heads.ts`.
import { isNoIndexBuild } from "../utils/seo/isNoIndexBuild";
import { toOrigin } from "../utils/url/toOrigin";

// The name and the address of the app, for the head of the document. A link
// preview is fetched by a crawler that does not run the app's scripts, so
// what it reads is in the served HTML, and every address in the head is
// absolute: crawlers do not resolve relative ones.
export const SITE_NAME = "myPolitics";

// What a page tells the next one about where the person came from: the site,
// never the page, since the address of a result is a key to it.
export const REFERRER_POLICY = "strict-origin";

// The address of the site when the build names none: production.
export const DEFAULT_SITE_URL = "https://mypolitics.pl";

// The address of the site this build is for, without a trailing slash: a
// value of the build (VITE_SITE_URL), so that the dev site names its own
// addresses in canonical links, previews and the sitemap.
export const SITE_URL =
  toOrigin(import.meta.env.VITE_SITE_URL) ?? DEFAULT_SITE_URL;

// Whether this build is kept out of search engines: a value of the build
// (VITE_NOINDEX), on for the dev site and off for production. When on, every
// page asks not to be indexed, whatever the host does with headers.
export const SITE_NOINDEX = isNoIndexBuild(import.meta.env.VITE_NOINDEX);

// The longest description of a page, in characters: a search result shows no
// more of it.
export const PAGE_DESCRIPTION_MAX_LENGTH = 160;

// The language and region of the pages, for link previews. The app is in
// Polish only.
export const OG_LOCALE = "pl_PL";

// The primary logo on white with the clear space of the brand book, until the
// brand template for link previews replaces it.
export const SHARE_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  type: "image/png",
  width: 1200,
  height: 630,
} as const;
