import type { DraftReviewProblem } from "@/types/draft-store";
import type {
  QuizDraftIssue,
  QuizDraftIssueCode,
  QuizDraftTab,
} from "@/types/quiz-draft";
import { uniqueBy } from "@/utils/array/uniqueBy";

// The API's codes (`SurveyReviewProblemCode`) as items of the to-do list; a
// code the editor does not know yet is "review.other".
const CODES: Readonly<Record<string, QuizDraftIssueCode>> = {
  missing_translation: "review.translation",
  default_language_not_supported: "review.language",
  one_category: "review.categories",
  category_outside_survey: "review.reference",
  orientation_outside_survey: "review.reference",
};

// The tab where each entity is edited.
const TABS: Readonly<Record<DraftReviewProblem["entity"], QuizDraftTab>> = {
  quiz: "basics",
  orientation: "basics",
  category: "questions",
  question: "questions",
  module: "results",
};

// The place a problem of the quiz's own field is marked with, where it has
// one: the title in the header.
const QUIZ_PLACES: Readonly<Record<string, string>> = { title: "quiz.title" };

// What the API found missing or wrong at the last send, as items of the
// to-do list, each once: on the tab of its entity, at the entity - or at the
// quiz's title - so a click goes there. They do not block the next send:
// only the API can tell whether they are fixed.
export const toReviewIssues = (
  problems: readonly DraftReviewProblem[],
): QuizDraftIssue[] =>
  uniqueBy(
    problems.map(({ code, entity, entityId, field }): QuizDraftIssue => {
      const place =
        entity === "quiz" && Object.hasOwn(QUIZ_PLACES, field)
          ? QUIZ_PLACES[field]
          : entityId;

      return {
        code: Object.hasOwn(CODES, code) ? CODES[code] : "review.other",
        tab: TABS[entity],
        ...(place === undefined ? {} : { entityId: place }),
        blocking: false,
      };
    }),
    ({ code, tab, entityId }) => `${code}/${tab}/${entityId ?? ""}`,
  );
