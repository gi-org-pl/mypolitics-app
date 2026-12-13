import { QUIZ_LENGTH_OPTIONS } from "@/constants/quiz-filters";
import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import type { QuizFinderCriterion } from "@/types/quiz-finder";
import { getQuizLength } from "@/utils/quiz-filters/getQuizLength";

const LENGTHS = QUIZ_LENGTH_OPTIONS.map(({ value }) => value);

// How well a quiz meets a criterion of the finder, from 0 to 1. A topic and a
// kind of result are there or not. A length is met in full by a quiz of that
// length and less the further its own length is from it, so a person with
// twenty minutes still gets a quiz of fifteen before one of an hour; a quiz
// whose time is not known meets no length.
export const getQuizFinderMatch = (
  quiz: QuizCatalogueEntry,
  criterion: QuizFinderCriterion,
): number => {
  switch (criterion.kind) {
    case "tag":
      return quiz.tags.includes(criterion.value) ? 1 : 0;
    case "result":
      return quiz.resultKinds.includes(criterion.value) ? 1 : 0;
    case "length": {
      const length = getQuizLength(quiz.minutes);

      if (length === undefined) return 0;

      const distance = Math.abs(
        LENGTHS.indexOf(length) - LENGTHS.indexOf(criterion.value),
      );

      return Math.max(0, 1 - distance / Math.max(1, LENGTHS.length - 1));
    }
  }
};
