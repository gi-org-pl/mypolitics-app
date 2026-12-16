import { useState } from "react";

import type { SurveyAnswerEntry } from "@/types/survey";

// The answer given before to the question that is open, when the taker has
// stepped back to it: a step back takes the last done question off the
// entries, so the entry it took off is what the taker picked there. It is
// known from the moment of the step back until the entries change again, and
// only while the questions stay on screen; a question reopened any other way,
// or one that was skipped, has none.
export const useReopenedAnswerId = (
  entries: readonly SurveyAnswerEntry[],
  questionId: string | undefined,
): string | undefined => {
  const [tracked, setTracked] = useState<{
    entries: readonly SurveyAnswerEntry[];
    reopened?: SurveyAnswerEntry;
  }>({ entries });

  if (tracked.entries !== entries) {
    const isStepBack = tracked.entries.length === entries.length + 1;

    setTracked({
      entries,
      reopened: isStepBack ? tracked.entries.at(-1) : undefined,
    });
  }

  return tracked.reopened !== undefined &&
    tracked.reopened.questionId === questionId
    ? tracked.reopened.answerId
    : undefined;
};
