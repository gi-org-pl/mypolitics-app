import { PATHS } from "@/constants/paths";
import {
  HERO_ADDRESS,
  HERO_ADDRESS_FORMER_QUIZ,
  LEGACY_LANGUAGE_PREFIXES,
  LEGACY_PATH_REDIRECTS,
  LEGACY_QUIZ_REDIRECTS,
  LEGACY_REDIRECTS,
} from "@/constants/redirects";
import type { HostRedirect } from "@/types/redirects";

const LANGUAGES = LEGACY_LANGUAGE_PREFIXES.join("|");
const START = `^(?:/(?:${LANGUAGES}))?`;

// A session of the legacy app: a database id or a UUID. Nothing else under a
// questionnaire is a legacy address, so the files of the build are left alone.
const SESSION_ID =
  "(?:[0-9a-f]{24}|[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})";

const toRow = (rest: string, to: string, keepQuery = false): HostRedirect => ({
  pattern: `${START}${rest}`,
  to,
  keepQuery,
});

// The permanent redirects of the legacy addresses as a plain list (#292), for
// the host of the site to answer with a 301 in one hop. The first match wins.
// An address with a language prefix is matched with it. Left out are the
// groups that are not settled (`appOnly`) and the standing address of the
// quiz in the hero, whose target changes; the app leads on from both itself.
export const getHostRedirects = (): HostRedirect[] => [
  ...LEGACY_QUIZ_REDIRECTS.map(({ legacySlug, legacyId, slug }) => {
    const keys = legacySlug ? `${legacySlug}|${legacyId}` : legacyId;

    return toRow(`/(?:quizzes|surveys)/(?:${keys})(?:/.*)?$`, PATHS.quiz(slug));
  }),
  ...LEGACY_REDIRECTS.map(({ from, to, keepQuery }) =>
    toRow(`${from.replaceAll(".", "\\.")}/*$`, to, keepQuery),
  ),
  ...LEGACY_PATH_REDIRECTS.filter(({ appOnly }) => !appOnly).map(
    ({ pattern, to, keepQuery }) =>
      toRow(pattern.source.slice(1).replaceAll("\\/", "/"), to, keepQuery),
  ),
  toRow(
    `/surveys/${HERO_ADDRESS}/${SESSION_ID}/?$`,
    PATHS.survey(HERO_ADDRESS_FORMER_QUIZ),
  ),
  toRow(`/surveys/([a-z0-9_-]+)/${SESSION_ID}/?$`, "/surveys/$1"),
  // Any other address with a language prefix, never one that leads off the
  // site through a doubled slash.
  {
    pattern: `^/(?:${LANGUAGES})(?:/+([^/\\\\].*)?)?$`,
    to: "/$1",
    keepQuery: false,
  },
];
