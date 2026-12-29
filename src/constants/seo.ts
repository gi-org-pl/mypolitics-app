// The constants of crawling also reach the config of React Router (the
// pages to prerender, the files written after the build), which does not
// resolve the `@` alias: they import by relative paths.
import { LEGAL_DOCUMENT_PATHS } from "./legal";
import { PATHS } from "./paths";
import { QUIZ_PROJECT_IDS } from "./quiz";

// The pages search engines may index, as addresses inside the site: home,
// the list of all quizzes, the educational section, the landing pages of the
// editor, the page of every quiz the app knows and the legal documents. The sitemap
// lists these, and each of them is prerendered, so the list of the sitemap
// and the list of prerendered pages cannot drift apart. The config of React
// Router adds the quizzes of the API's list to both
// (`loadListedQuizSlugs`). A quiz added
// to `QUIZ_PROJECT_IDS` is added here without a change of this file; it also
// needs its title and description in `QUIZ_HEADS` (`page-heads.ts`), which
// its head, its share image and llms.txt read - a unit test of
// `page-heads.ts` fails until both maps name the same quizzes.
export const INDEXABLE_PATHS: readonly string[] = [
  PATHS.home,
  PATHS.quizzes,
  PATHS.edu,
  PATHS.eduGuide,
  PATHS.eduSurvey,
  PATHS.editorLanding,
  PATHS.editorLandingOrganisations,
  PATHS.editorLandingCreators,
  PATHS.editorLandingYouthCouncils,
  PATHS.editorLandingTeachers,
  ...Object.keys(QUIZ_PROJECT_IDS).map((slug) => PATHS.quiz(slug)),
  ...Object.values(LEGAL_DOCUMENT_PATHS),
];

// The files for language models (#411): the summary of the site at
// `/llms.txt` and the legal documents as Markdown at `<page>.md`. They are
// not pages: they are neither indexed nor in the sitemap, and a build kept
// out of search engines does not publish them (`writeCrawlerFiles`).
export const LLMS_FILE = "llms.txt";
export const LLMS_PATHS: readonly string[] = [
  `/${LLMS_FILE}`,
  ...Object.values(LEGAL_DOCUMENT_PATHS).map((path) => `${path}.md`),
];

// The crawlers of language models and AI search (#411). robots.txt names
// them in a group of their own: they may read the public pages, but not the
// addresses in `AI_CRAWLER_DISALLOWED_PATHS`.
export const AI_CRAWLERS: readonly string[] = [
  "GPTBot",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "CCBot",
  "Applebot-Extended",
];

// What the crawlers of language models may not fetch: sign-in and the
// accounts it leads to, which are never indexed and which these crawlers do
// not reliably keep out of what they collect when only a `noindex` says so.
// Results are open to them like to search engines (owner, 2026-12-05:
// "indeksować też wyniki, nie zawierają danych osobowych").
export const AI_CRAWLER_DISALLOWED_PATHS: readonly string[] = [
  PATHS.signIn(),
  PATHS.legacySignIn,
  PATHS.signUp(),
  PATHS.passwordReset,
  PATHS.verifyEmail,
];

// The link preview image of every quiz the app has a page for by itself,
// drawn when the app is built.
export const SHARE_IMAGE_PATHS: readonly string[] = Object.keys(
  QUIZ_PROJECT_IDS,
).map((slug) => PATHS.quizShareImage(slug));

// What is written out when the app is built: the indexable pages as HTML,
// the account pages, which are not indexed but whose head - its title and its
// `noindex` - still has to reach a crawler that runs no scripts, the share
// images, the files for language models and the list of quizzes the pages
// open with. A result cannot be prerendered: it is created after the build.
export const PRERENDER_PATHS: readonly string[] = [
  ...INDEXABLE_PATHS,
  PATHS.signIn(),
  PATHS.signUp(),
  PATHS.passwordReset,
  PATHS.verifyEmail,
  ...SHARE_IMAGE_PATHS,
  ...LLMS_PATHS,
  PATHS.quizCatalogueSnapshot,
];

// The page the host answers every address without a file of its own with:
// the empty shell of the app, which React Router writes next to the
// prerendered pages once home is one of them.
export const SPA_FALLBACK_FILE = "__spa-fallback.html";

// The files written into the root of the built site after the build.
export const ROBOTS_FILE = "robots.txt";
export const SITEMAP_FILE = "sitemap.xml";

// The robots meta tag of a build kept out of search engines (the dev site).
export const NOINDEX_ROBOTS = "noindex, nofollow";

// The robots meta tag of a page that is never indexed (sign-in, not found)
// in a build that may be indexed. Its links may still be
// followed. In a build kept out of search engines such a page carries
// `NOINDEX_ROBOTS`, like every other page there.
export const PAGE_NOINDEX_ROBOTS = "noindex";

// The robots meta tag of a page that may be indexed. It is the default of
// search engines; every page states its tag, so that one that may not be
// indexed is always explicit about it.
export const INDEX_ROBOTS = "index, follow";
