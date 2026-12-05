import {
  QUIZ_EXAMPLE_COUNT,
  QUIZ_EXAMPLE_MAX_TRIES,
} from "@/constants/quiz-example";
import type { QuizExample } from "@/types/quiz-example";
import type { Survey } from "@/types/survey";
import { resolveResult } from "@/utils/result-modules/resolveResult";
import { createExampleAnswers } from "./createExampleAnswers";
import { getExampleResult } from "./getExampleResult";
import { getLeadingOrientation } from "./getLeadingOrientation";

// The example results of a quiz: seeds are tried in order and a seed is kept
// only when what leads its result differs from what leads the kept ones,
// until three are kept or fifty were tried. The first seed is always kept,
// so a quiz has at least one example. Only a kept seed is resolved into its
// modules.
export const getQuizExamples = (
  survey: Survey,
  slug: string,
  count = QUIZ_EXAMPLE_COUNT,
  maxTries = QUIZ_EXAMPLE_MAX_TRIES,
): QuizExample[] => {
  const examples: QuizExample[] = [];
  const leaders = new Set<string | undefined>();

  for (let seed = 0; seed < maxTries && examples.length < count; seed += 1) {
    const result = getExampleResult(
      survey,
      createExampleAnswers(survey, slug, seed),
    );
    const leader = getLeadingOrientation(survey, result);

    if (examples.length === 0 || !leaders.has(leader?.id)) {
      leaders.add(leader?.id);
      examples.push({
        seed,
        leader,
        result,
        resolved: resolveResult(survey, result),
      });
    }
  }

  return examples;
};
