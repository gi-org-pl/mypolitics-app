import type { SurveyQuestion } from "@/types/survey";

// The orientation the fewest answers of a quiz point at, the first of equal
// ones: the hardest one to get. Of the two ends of a quiz that checks
// knowledge it is the correct answers, one for each question.
export const getRarestOrientation = (
  orientationIds: readonly string[],
  questions: readonly SurveyQuestion[],
): string | undefined => {
  const answers = questions.flatMap(({ possibleAnswers }) => possibleAnswers);
  const countAnswers = (id: string) =>
    answers.filter((answer) => answer.orientationIds.includes(id)).length;

  return [...orientationIds].sort(
    (first, second) => countAnswers(first) - countAnswers(second),
  )[0];
};
