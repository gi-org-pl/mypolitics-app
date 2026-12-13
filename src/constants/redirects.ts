import type { LegacyQuizRedirect, LegacyRedirect } from "@/types/redirects";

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
    slug: "polskie-lata-90",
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
    slug: "filozoficzny",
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
  { legacyId: "604d5c724cb55b0006901e9b", slug: "polityka-usa" },
  {
    legacySlug: "EYAL5MGNw8",
    legacyId: "604f4ee04cb55b0006aa9a8b",
    slug: "orientacja-seksualna",
  },
];

// The language prefixes the legacy app served its addresses under.
export const LEGACY_LANGUAGE_PREFIXES: readonly string[] = [
  "pl",
  "en",
  "fr",
  "pt",
  "ru",
  "sr",
];
