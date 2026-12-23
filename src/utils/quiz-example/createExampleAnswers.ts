import { QUIZ_EXAMPLE_LEAN } from "@/constants/quiz-example";
import type { ResultAnswer } from "@/types/results";
import type { Survey } from "@/types/survey";
import { createMulberry32 } from "@/utils/number/createMulberry32";
import { getQuizSeed } from "@/utils/quiz-background/getQuizSeed";
import { getFnv1aHash } from "@/utils/text/getFnv1aHash";

import { getExampleTargets } from "./getExampleTargets";

// A random answer set of a quiz, drawn from a generator seeded with the hash
// of the quiz's own seed (`getQuizSeed`) and this one, so the same quiz and
// seed always give the same set, on the server and in the browser. The set leans towards one orientation that can
// lead a result, drawn first: each question is answered, with the lean's
// chance, with its strongest answer for that orientation, and otherwise -
// or when it has none - with one of its answers at random. Answers drawn
// with no lean at all mostly give results without a clear leader. A
// question without answers is skipped.
export const createExampleAnswers = (
  survey: Pick<Survey, "axes" | "questions" | "resultModules">,
  slug: string,
  seed: number,
): ResultAnswer[] => {
  const random = createMulberry32(getFnv1aHash(`${getQuizSeed(slug)}:${seed}`));
  const targets = getExampleTargets(survey);
  const target =
    targets.length > 0
      ? targets[Math.floor(random() * targets.length)]
      : undefined;

  return survey.questions.flatMap(({ id, possibleAnswers }) => {
    if (possibleAnswers.length === 0) return [];

    const isLeaning = random() < QUIZ_EXAMPLE_LEAN;
    const pick = Math.floor(random() * possibleAnswers.length);
    const [strongest] = possibleAnswers
      .filter(({ orientationIds }) =>
        target === undefined ? false : orientationIds.includes(target),
      )
      .sort((first, second) => second.weight - first.weight);
    const answer =
      isLeaning && strongest !== undefined ? strongest : possibleAnswers[pick];

    return [{ questionId: id, answerId: answer.id }];
  });
};
