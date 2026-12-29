import { useMemo, useState } from "react";

import type { Survey, SurveyQuestion, SurveySession } from "@/types/survey";
import { isKnowledgeQuiz } from "@/utils/survey/isKnowledgeQuiz";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

import { getContentKey } from "../../utils/getContentKey";
import type { HeldExplanation } from "../SurveyQuestionnaireQuestions.types";

interface GivenState {
  contentKey: string; // the question on screen the state belongs to
  answerId?: string; // absent: no answer is given yet
}

// The explanation of a quiz that checks knowledge names the right answer, so
// it is held back until the question is answered. The question then stays on
// screen with it, and the given answer waits here until the taker goes on: it
// is no part of the session yet, whose current question is never a done one.
// Another question, and the same one opened again, starts with nothing given.
export const useHeldExplanation = (
  survey: Survey,
  session: SurveySession,
  question?: SurveyQuestion,
): HeldExplanation => {
  const contentKey = getContentKey(session);
  const [given, setGiven] = useState<GivenState>({ contentKey });
  const isKnowledge = useMemo(() => isKnowledgeQuiz(survey), [survey]);

  if (given.contentKey !== contentKey) setGiven({ contentKey });

  return {
    isHeld: isKnowledge && Boolean(toTrimmedText(question?.explanation)),
    givenAnswerId: given.contentKey === contentKey ? given.answerId : undefined,
    give: (answerId) => setGiven({ contentKey, answerId }),
  };
};
