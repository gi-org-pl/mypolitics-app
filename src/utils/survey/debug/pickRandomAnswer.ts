import type { SurveyQuestion } from "@/types/survey";

// Any possible answer of the question, each as likely as the others. The
// source of chance can be handed in, so that a test can fix it.
export const pickRandomAnswer = (
  question: Pick<SurveyQuestion, "possibleAnswers">,
  random: () => number = Math.random,
): string | undefined => {
  const { possibleAnswers } = question;
  const index = Math.min(
    Math.floor(random() * possibleAnswers.length),
    possibleAnswers.length - 1,
  );

  return possibleAnswers.at(index)?.id;
};
