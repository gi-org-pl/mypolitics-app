import { useMemo, useState } from "react";

import type { Survey } from "@/types/survey";
import { createExampleAnswers } from "@/utils/quiz-example/createExampleAnswers";
import { getExampleResult } from "@/utils/quiz-example/getExampleResult";
import { resolveResult } from "@/utils/result-modules/resolveResult";

// The result of random answers to a quiz, scored in the browser as a run of
// it would be, and a way to draw another one. Nothing is sent or stored. The
// answers count as the reader's own, so the modules say what a taker reads
// and show which answers gave the points.
export const useRandomResult = (survey: Survey) => {
  const [seed, setSeed] = useState(0);

  const drawn = useMemo(() => {
    const answers = createExampleAnswers(survey, survey.id, seed);
    const result = getExampleResult(survey, answers);

    return {
      source: { survey, result, isOwn: true },
      resolved: resolveResult(survey, result),
    };
  }, [survey, seed]);

  return { ...drawn, drawAnother: () => setSeed((current) => current + 1) };
};
