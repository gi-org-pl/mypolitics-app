import type {
  LegacyPathRedirect,
  LegacyQuizRedirect,
  LegacyRedirect,
} from "../types/redirects";

import { EDU_GUIDE_PUBLISHED } from "./edu-guide";
import { PATHS } from "./paths";

// The redirect map of the legacy addresses (#292), one entry per address, to
// be turned into the host's permanent redirects when production moves to a
// host that can send them (#282). For now the legal documents (#302): the
// legacy terms page and the three PDF files, which are dropped. `/privacy`
// and `/gdpr` keep their addresses and need no entry.
export const LEGACY_REDIRECTS: LegacyRedirect[] = [
  { from: "/rules", to: PATHS.terms },
  { from: "/rules.pdf", to: PATHS.terms },
  { from: "/privacy.pdf", to: PATHS.privacy },
  { from: "/gdpr.pdf", to: PATHS.gdpr },
];

// The quizzes of the legacy app that are migrated, one entry each (#885):
// every address that names the quiz there - `/quizzes/<slug or id>`,
// `/surveys/<slug or id>` and anything after it - leads to the landing page
// of the quiz here. A quiz whose slug is the same in both apps needs no
// entry. A quiz that is not migrated has none and ends on the not-found
// page; its entry comes with its migration.
export const LEGACY_QUIZ_REDIRECTS: LegacyQuizRedirect[] = [
  {
    legacySlug: "wyborczy2023",
    legacyId: "64ff89410de1e01720325717",
    slug: "wyborczy-2023",
  },
  {
    legacySlug: "eurowyborczy2024",
    legacyId: "664b9e8421aaa90007ed7bdd",
    slug: "eurowyborczy-2024",
  },
  {
    legacySlug: "warszawski2024",
    legacyId: "6604a6317ccfd000081658cf",
    slug: "warszawski-radar-wyborczy",
  },
  {
    legacySlug: "1MRfrZ26Fl",
    legacyId: "604d27cc4e81ee00064fc505",
    slug: "test-polityczny-lat-90",
  },
  {
    legacySlug: "7-vTS639ty",
    legacyId: "604cdf356ab38a000755286e",
    slug: "600-pytan",
  },
  {
    legacySlug: "Ff_Cuw4vQH",
    legacyId: "606b01d09e9c38000617c2d2",
    slug: "preferencje-muzyczne",
  },
  {
    legacySlug: "yH_h8rnNix",
    legacyId: "606cc9a79e9c38000636dd8e",
    slug: "test-filozoficzny",
  },
  {
    legacySlug: "-TJxxhTS47",
    legacyId: "606d83eb9e9c380006447f27",
    slug: "kraje-starozytne",
  },
  {
    legacySlug: "aeCQPZ9b0h",
    legacyId: "6050b1e94cb55b0006bdebdf",
    slug: "2137values",
  },
  {
    legacySlug: "-MiJtqsNoK",
    legacyId: "60683ab99e9c380006f2db00",
    slug: "test-meskosci",
  },
  { legacyId: "604d5c724cb55b0006901e9b", slug: "polityka-usa-2022" },
  {
    legacySlug: "EYAL5MGNw8",
    legacyId: "604f4ee04cb55b0006aa9a8b",
    slug: "test-na-orientacje-seksualna",
  },
];

// The address that is no quiz of its own: `/surveys/mypolitics` and
// `/quizzes/mypolitics` lead to the quiz in the hero of the home page at that
// moment. Its target changes with the hero, so it is never one of the
// permanent redirects above: a host may only answer it with a temporary one.
export const HERO_ADDRESS = "mypolitics";

// The quiz that had this address before. An old link that names this very
// quiz, not the one in the hero, still leads to it (`getHeroAddressQuiz`).
export const HERO_ADDRESS_FORMER_QUIZ = "qt-2025";

// How long a visit to that address waits for the API to name the quiz in the
// hero, before it is led to the last one known.
export const HERO_ADDRESS_TIMEOUT_MS = 5000;

// The language prefixes the legacy app served its addresses under.
export const LEGACY_LANGUAGE_PREFIXES: readonly string[] = [
  "pl",
  "en",
  "fr",
  "pt",
  "ru",
  "sr",
];
// The addresses that were in Polish before every address became English.
// Shared links, search results and other sites still name them, so each
// leads to the English one with its query. A subpage of the editor
// landing pages that is not named keeps its rest.
const RENAMED_PATH_REDIRECTS: LegacyPathRedirect[] = [
  { pattern: /^\/tworz\/?$/i, to: PATHS.editorLanding, keepQuery: true },
  {
    pattern: /^\/tworz\/organizacje\/?$/i,
    to: PATHS.editorLandingOrganisations,
    keepQuery: true,
  },
  {
    pattern: /^\/tworz\/tworcy\/?$/i,
    to: PATHS.editorLandingCreators,
    keepQuery: true,
  },
  {
    pattern: /^\/tworz\/rady-mlodziezowe\/?$/i,
    to: PATHS.editorLandingYouthCouncils,
    keepQuery: true,
  },
  {
    pattern: /^\/tworz\/nauczyciele\/?$/i,
    to: PATHS.editorLandingTeachers,
    keepQuery: true,
  },
  {
    pattern: /^\/tworz\/(.+)$/i,
    to: `${PATHS.editorLanding}/$1`,
    keepQuery: true,
  },
  {
    pattern: /^\/edu\/poradnik\/?$/i,
    to: EDU_GUIDE_PUBLISHED ? PATHS.eduGuide : PATHS.edu,
    keepQuery: true,
  },
  {
    pattern: /^\/edu\/demokracja-mlodych-2027\/?$/i,
    to: PATHS.eduSurvey,
    keepQuery: true,
  },
];

// The legacy addresses that have a shape but no page of their own to lead to,
// one entry per group (#900), the first match wins. They come from the pages
// the legacy site was found at by search engines.
export const LEGACY_PATH_REDIRECTS: LegacyPathRedirect[] = [
  // The quiz of the community of the legacy app, by its random slug of ten
  // characters with a capital letter in it (a slug of this app has none). The
  // quiz is not here, so the catalogue is the nearest page.
  {
    pattern: /^\/quizzes\/(?=[^/]*[A-Z])[A-Za-z0-9_-]{10}\/?$/,
    to: PATHS.quizzes,
    appOnly: true,
  },
  // The page of the legacy app that created a quiz.
  { pattern: /^\/quizzes\/initialize(?:\/.*)?$/i, to: PATHS.editorLanding },
  // A result of the legacy app, read by a database id: it cannot be shown,
  // and its quiz is not known (the results by a UUID are in the API).
  {
    pattern: /^\/results\/[0-9a-f]{24}\/?$/i,
    to: PATHS.quizzes,
    appOnly: true,
  },
  // A questionnaire address that was never filled in (`/surveys/[id]`).
  { pattern: /^\/surveys\/\[[a-z]+\](?:\/.*)?$/i, to: PATHS.quizzes },
  // The pages of the account of the legacy app.
  { pattern: /^\/auth\/?$/i, to: PATHS.signIn() },
  { pattern: /^\/auth\/signup\/?$/i, to: PATHS.signUp() },
  { pattern: /^\/auth\/reset\/?$/i, to: PATHS.passwordReset },
  { pattern: /^\/user\/?$/i, to: PATHS.account },
  // The polls of the legacy app, now a site of their own.
  { pattern: /^\/analysis\/polls\/?$/i, to: PATHS.polls },
  // The sitemaps of the sections below, which the legacy robots.txt names.
  {
    pattern: /^\/(?:blitz|articles|talks)\/sitemap\.xml$/i,
    to: "/sitemap.xml",
  },
  // The news and the articles of the legacy app: the articles of the
  // foundation are the nearest.
  {
    pattern: /^\/(?:blitz|articles)(?:\/.*)?$/i,
    to: `${PATHS.generacjaInnowacja}/articles`,
    appOnly: true,
  },
  // The identity quiz, at its old English address.
  {
    pattern: /^\/quiz\/identity-quiz\/?$/i,
    to: PATHS.quiz(HERO_ADDRESS_FORMER_QUIZ),
  },
  // The talks of the legacy app: the films of the foundation.
  {
    pattern: /^\/talks(?:\/.*)?$/i,
    to: `${PATHS.generacjaInnowacja}/filmy`,
    appOnly: true,
  },
  ...RENAMED_PATH_REDIRECTS,
];
