import { SECONDS_PER_MINUTE } from "@/constants/checkpoint";
import type { QuizDraft } from "@/types/quiz-draft";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";

// The editor asks for no time; without one, a quiz is estimated at this pace.
const ESTIMATED_SECONDS_PER_QUESTION = 15;
const MIN_MINUTES = 1;

// The minutes a quiz takes, as the API holds them: a whole number, at least
// one - the quiz's own time when it has one, else an estimate from its
// questions.
export const toAverageFinishTime = (
  draft: Pick<QuizDraft, "config" | "questions">,
): number => {
  const set = readConfig("quiz", draft.config, "averageFinishTime");
  const minutes =
    typeof set === "number" && set > 0
      ? set
      : (draft.questions.length * ESTIMATED_SECONDS_PER_QUESTION) /
        SECONDS_PER_MINUTE;

  return Math.max(MIN_MINUTES, Math.round(minutes));
};
