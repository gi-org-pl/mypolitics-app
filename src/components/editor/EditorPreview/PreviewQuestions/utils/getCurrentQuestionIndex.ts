import type { SurveySession } from "@/types/survey";

// Which question of the quiz is on screen: the first one not done yet, while
// the session is in its questions. In any other phase - categories, a
// checkpoint card, the steps after the questions - no question is.
export const getCurrentQuestionIndex = ({
  phase,
  entries,
}: Pick<SurveySession, "phase" | "entries">): number | undefined =>
  phase === "questions" ? entries.length : undefined;
