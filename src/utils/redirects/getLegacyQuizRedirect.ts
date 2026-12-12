import { PATHS } from "@/constants/paths";
import {
  LEGACY_LANGUAGE_PREFIXES,
  LEGACY_QUIZ_REDIRECTS,
} from "@/constants/redirects";

const TARGETS = new Map(
  LEGACY_QUIZ_REDIRECTS.flatMap(({ legacySlug, legacyId, slug }) =>
    [legacySlug, legacyId].flatMap((key) =>
      key === undefined ? [] : [[key.toLowerCase(), slug] as const],
    ),
  ),
);

const LEGACY_QUIZ_ADDRESS = new RegExp(
  `^(?:/(?:${LEGACY_LANGUAGE_PREFIXES.join("|")}))?/(?:quizzes|surveys)/([^/]+)(?:/.*)?$`,
  "i",
);

// The landing page of the quiz a legacy address names, or nothing for an
// address that names no migrated quiz. The address is `/quizzes/<x>` or
// `/surveys/<x>` with anything after it (a questionnaire session, `/gql`),
// under an optional language prefix; `<x>` is the legacy slug or id of the
// quiz, in any letter case, as the router matches. The query and the rest of
// the address are dropped: the target is the page, never a questionnaire.
export const getLegacyQuizRedirect = (pathname: string) => {
  const key = LEGACY_QUIZ_ADDRESS.exec(pathname)?.[1];

  if (key === undefined) return undefined;

  try {
    const slug = TARGETS.get(decodeURIComponent(key).toLowerCase());

    return slug === undefined ? undefined : PATHS.quiz(slug);
  } catch {
    return undefined;
  }
};
