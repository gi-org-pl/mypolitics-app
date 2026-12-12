import { PATHS } from "@/constants/paths";
import {
  LEGACY_LANGUAGE_PREFIXES,
  LEGACY_QUIZ_REDIRECTS,
} from "@/constants/redirects";
import { isAppQuizSlug } from "@/utils/quiz-slugs/isAppQuizSlug";

const TARGETS = new Map(
  LEGACY_QUIZ_REDIRECTS.flatMap(({ legacySlug, legacyId, slug }) =>
    [legacySlug, legacyId].flatMap((key) =>
      key === undefined ? [] : [[key.toLowerCase(), slug] as const],
    ),
  ),
);

const LEGACY_QUIZ_ADDRESS = new RegExp(
  `^(?:/(?:${LEGACY_LANGUAGE_PREFIXES.join("|")}))?/(quizzes|surveys)/([^/]+)(?:/.*)?$`,
  "i",
);

// The shape of a database id of the legacy app (24 hexadecimal characters),
// which is what its session addresses carry. The slugs of this app are words
// joined by hyphens and its identifiers are UUIDs, so neither has this shape.
const LEGACY_DATABASE_ID = /^[0-9a-f]{24}$/i;

// Where a legacy address leads, or nothing for an address that is not one.
// The address is `/quizzes/<x>` or `/surveys/<x>` with anything after it (a
// questionnaire session, `/gql`), under an optional language prefix.
// - `<x>` is the legacy slug or id of a migrated quiz, in any letter case, as
//   the router matches: the landing page of that quiz. The query and the rest
//   of the address are dropped; the target is the page, never a
//   questionnaire.
// - `/surveys/<x>` with a database id that names no migrated quiz is a
//   session of the legacy app, which cannot be resumed: the catalogue of
//   quizzes. A slug of this app never gets here, so its own questionnaire
//   addresses stay as they are.
export const getLegacyQuizRedirect = (pathname: string) => {
  const match = LEGACY_QUIZ_ADDRESS.exec(pathname);

  if (match === null) return undefined;

  try {
    const key = decodeURIComponent(match[2]).toLowerCase();
    const slug = TARGETS.get(key);

    if (slug !== undefined) return PATHS.quiz(slug);

    return match[1].toLowerCase() === "surveys" &&
      LEGACY_DATABASE_ID.test(key) &&
      !isAppQuizSlug(key)
      ? PATHS.quizzes
      : undefined;
  } catch {
    return undefined;
  }
};
