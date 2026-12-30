import type { QuizListEntry } from "@/types/quiz-catalogue";

// A quiz of a new list with the details it had in an earlier one: what only
// the quiz itself says, which does not change once it is published.
export const keepQuizDetails = (
  entry: QuizListEntry,
  {
    minutes,
    publishedAt,
    colors,
    resultKinds,
    orientations,
    logoUrl,
    hasDetails,
  }: QuizListEntry,
): QuizListEntry => ({
  ...entry,
  ...(minutes === undefined ? {} : { minutes }),
  ...(publishedAt === undefined ? {} : { publishedAt }),
  ...(logoUrl === undefined ? {} : { logoUrl }),
  colors,
  resultKinds,
  orientations,
  hasDetails,
});
