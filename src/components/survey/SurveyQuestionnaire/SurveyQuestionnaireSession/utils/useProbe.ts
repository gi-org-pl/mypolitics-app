import { useEffect, useLayoutEffect, useMemo } from "react";

import { ProbeLookupStatus } from "@/types/research-probe";
import type { Survey, SurveyProbe, SurveySessionApi } from "@/types/survey";
import { openProbe } from "@/utils/survey/probe/openProbe";
import { removeStoredSession } from "@/utils/survey/session/removeStoredSession";
import { useSurveySession } from "@/utils/survey/session/useSurveySession";

import { useProbeHandIn } from "./useProbeHandIn";
import { useResearchProbe } from "./useResearchProbe";

// The survey of a study that goes with this quiz, once it is read, with a
// session of its own; nothing when there is none. The two sessions share
// nothing: that of the quiz only knows which survey was offered and whether it
// was taken.
//
// Whichever way the survey comes on screen - the offer was taken, the taker
// came back from the demographics, the page was reloaded - it has a question
// open before anything is painted. A survey the session names and that cannot
// be had any more is dropped with its answers, and the quiz goes on.
export const useProbe = (
  survey: Survey,
  { session, dropProbe }: SurveySessionApi,
): SurveyProbe | undefined => {
  const lookup = useResearchProbe(survey, session);
  const found =
    lookup.status === ProbeLookupStatus.Found ? lookup.survey : undefined;
  const { phase, probe: named } = session;
  const isGone =
    named !== undefined &&
    lookup.status !== ProbeLookupStatus.Pending &&
    named.surveyId !== found?.id;
  const probeSurvey = isGone ? undefined : found;
  // The hook needs a quiz: with no survey of a study it is this one, unused.
  const probeSession = useSurveySession(probeSurvey ?? survey);

  useLayoutEffect(() => {
    if (phase === "probe" && probeSurvey) {
      openProbe(probeSurvey);
    }
  }, [phase, probeSurvey]);

  useEffect(() => {
    if (!isGone || !named) return;

    removeStoredSession({ id: named.surveyId, projectId: named.projectId });
    dropProbe();
  }, [isGone, named, dropProbe]);

  useProbeHandIn(probeSurvey, session);

  return useMemo(
    () => probeSurvey && { survey: probeSurvey, session: probeSession },
    [probeSurvey, probeSession],
  );
};
