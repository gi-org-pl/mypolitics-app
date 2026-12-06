import { LEGACY_APP_URL, LEGACY_QUIZ_SLUGS } from "@/constants/legacy-app";
import type { QuizStart } from "@/types/quiz-landing";

// The start of a quiz that is not migrated: its page in the legacy app, where
// it is taken; nothing for a quiz the legacy app does not list.
export const getLegacyStart = (slug: string): QuizStart | undefined => {
  const key = slug.toLowerCase();

  return Object.hasOwn(LEGACY_QUIZ_SLUGS, key)
    ? {
        type: "legacy",
        url: `${LEGACY_APP_URL}/quizzes/${encodeURIComponent(LEGACY_QUIZ_SLUGS[key])}`,
      }
    : undefined;
};
