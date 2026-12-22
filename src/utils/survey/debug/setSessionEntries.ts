import {
  type SurveyAnswerEntry,
  SurveyResultState,
  type SurveySessionAction,
} from "@/types/survey";
import { getFittingEntries } from "@/utils/survey/questions/getFittingEntries";

// The done questions of a session are replaced by the entries given, fitted
// to the quiz as a restored session's are: they stop at the first one that is
// not the next question of the quiz or names an answer it does not have. With
// every question done the session moves on to demographics, so the normal
// end of the quiz follows; otherwise the first question without an entry is
// open. Category select is left as it is only while no entry is given; once
// it is left, what was picked counts.
//
// Once the hand-in has started nothing changes: a second hand-in under the
// same session identifier would be answered "already exists", and the result
// would keep the first answers while the panel showed the new ones.
export const setSessionEntries: SurveySessionAction<
  [entries: readonly SurveyAnswerEntry[]]
> = (survey, session, givenEntries) => {
  if (
    session.phase === "results-calculation" ||
    session.phase === "short-results" ||
    session.resultState !== SurveyResultState.NotSent
  ) {
    return session;
  }

  const entries = getFittingEntries(survey, givenEntries);
  const isDone = entries.length >= survey.questions.length;
  const isStillSelecting =
    entries.length === 0 && session.phase === "category-select";
  const phase = isDone
    ? "demographics"
    : isStillSelecting
      ? "category-select"
      : "questions";

  return {
    ...session,
    entries,
    phase,
    areCategoriesConfirmed:
      session.areCategoriesConfirmed || phase !== "category-select",
  };
};
