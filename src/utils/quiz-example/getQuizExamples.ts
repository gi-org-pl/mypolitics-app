import {
  QUIZ_EXAMPLE_COUNT,
  QUIZ_EXAMPLE_MAX_TRIES,
} from "@/constants/quiz-example";
import type { QuizExample } from "@/types/quiz-example";
import type { Survey } from "@/types/survey";
import { resolveResult } from "@/utils/result-modules/resolveResult";
import { getMatchBand } from "@/utils/results/getMatchBand";

import { createExampleAnswers } from "./createExampleAnswers";
import { getExampleResult } from "./getExampleResult";
import { getLeadingEntry } from "./getLeadingEntry";

// The example results of a quiz: seeds are tried in order, and a seed is
// kept only when what leads its result is at least a partial match (the
// owner's decision of 2026-12-05) and differs from what leads the kept ones,
// until three are kept or fifty were tried. A quiz where no seed is kept
// shows the first seed's result, so it has at least one example. Only a kept
// seed is resolved into its modules.
export const getQuizExamples = (
  survey: Survey,
  slug: string,
  count = QUIZ_EXAMPLE_COUNT,
  maxTries = QUIZ_EXAMPLE_MAX_TRIES,
): QuizExample[] => {
  const examples: QuizExample[] = [];
  const leaders = new Set<string>();

  for (let seed = 0; seed < maxTries && examples.length < count; seed += 1) {
    const result = getExampleResult(
      survey,
      createExampleAnswers(survey, slug, seed),
    );
    const leader = getLeadingEntry(survey, result);

    if (
      leader !== undefined &&
      getMatchBand(leader.value) !== "none" &&
      !leaders.has(leader.orientation.id)
    ) {
      leaders.add(leader.orientation.id);
      examples.push({
        seed,
        leader: leader.orientation,
        result,
        resolved: resolveResult(survey, result),
      });
    }
  }

  if (examples.length > 0) return examples;

  const result = getExampleResult(
    survey,
    createExampleAnswers(survey, slug, 0),
  );

  return [
    {
      seed: 0,
      leader: getLeadingEntry(survey, result)?.orientation,
      result,
      resolved: resolveResult(survey, result),
    },
  ];
};
