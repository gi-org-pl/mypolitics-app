import type { Survey, SurveySession } from "@/types/survey";

// Whether the taker reached the end of the survey of a study - every question
// has an entry, answered or skipped - and answered at least one. A survey left
// in the middle is not sent in part.
export const isProbeWorthSending = (
  { questions }: Pick<Survey, "questions">,
  { entries }: Pick<SurveySession, "entries">,
): boolean =>
  entries.length === questions.length &&
  entries.some(({ answerId }) => answerId !== undefined);
