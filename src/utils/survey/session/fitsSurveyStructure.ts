import type { Survey } from "@/types/survey";
import type { StoredRecord } from "./storedRecordSchema";

// Whether a stored session names only what the quiz has now: every question
// of its entries is a question of the quiz, every answer is one of that very
// question, and every prioritized category is a category of the quiz. A record
// that carries no fingerprint of the quiz it was made for is checked this way
// before it is continued from.
export const fitsSurveyStructure = (
  survey: Survey,
  { entries, prioritizedCategoryIds }: StoredRecord["state"],
): boolean => {
  const categoryIds = new Set(survey.categories.map(({ id }) => id));

  return (
    entries.every((entry) => {
      if (entry === undefined) return false;

      const question = survey.questions.find(
        ({ id }) => id === entry.questionId,
      );

      return (
        question !== undefined &&
        (entry.answerId === undefined ||
          question.possibleAnswers.some(({ id }) => id === entry.answerId))
      );
    }) &&
    prioritizedCategoryIds.every(
      (id) => typeof id === "string" && categoryIds.has(id),
    )
  );
};
