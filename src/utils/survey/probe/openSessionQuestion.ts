import type { SurveySessionAction } from "@/types/survey";
import { skipSessionCategories } from "@/utils/survey/categories/skipSessionCategories";
import { turnSessionCheckpointsOff } from "@/utils/survey/checkpoints/turnSessionCheckpointsOff";
import { stepBack } from "@/utils/survey/phases/stepBack";
import { createSession } from "@/utils/survey/session/createSession";

// The session of a survey taken inside another quiz, as it is when the survey
// comes on screen: nothing but its questions, with one of them open. It asks
// for no categories and shows no cards. The first question without an entry is
// open, or the last one when they are all done and the taker came back. A
// session past its questions - the same survey was once taken by itself -
// gives way to a new one.
export const openSessionQuestion: SurveySessionAction = (survey, session) => {
  const bareSession = turnSessionCheckpointsOff(
    survey,
    skipSessionCategories(survey, session),
  );

  if (bareSession.phase === "questions") return bareSession;

  return bareSession.phase === "demographics"
    ? stepBack(survey, bareSession)
    : turnSessionCheckpointsOff(
        survey,
        skipSessionCategories(survey, createSession(survey)),
      );
};
