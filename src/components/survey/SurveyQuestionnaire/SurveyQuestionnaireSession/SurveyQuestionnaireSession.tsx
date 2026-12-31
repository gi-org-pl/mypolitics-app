import { use, useCallback } from "react";

import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import { forgetProbeAnswers } from "@/utils/survey/probe-hand-in/forgetProbeAnswers";
import { LocalSessionContext } from "@/utils/survey/session/localSessionContext";
import { useSurveySession } from "@/utils/survey/session/useSurveySession";
import { useSwipeRefusal } from "@/utils/survey/swipe/useSwipeRefusal";
import { SurveyQuestionnaireFrame } from "./SurveyQuestionnaireFrame/SurveyQuestionnaireFrame";
import { SurveyQuestionnaireProbeNote } from "./SurveyQuestionnaireProbeNote/SurveyQuestionnaireProbeNote";
import { CONTENT_CHANGE_MS } from "./SurveyQuestionnaireSession.constants";
import type { SurveyQuestionnaireSessionProps } from "./SurveyQuestionnaireSession.types";
import { SurveyQuestionnaireTransition } from "./SurveyQuestionnaireTransition/SurveyQuestionnaireTransition";
import { getPhaseContent } from "./utils/getPhaseContent";
import { getPhaseKey } from "./utils/getPhaseKey";
import { getProbeFrame } from "./utils/getProbeFrame";
import { getSurveyFrame } from "./utils/getSurveyFrame";
import { useContentChange } from "./utils/useContentChange";
import { useFinish } from "./utils/useFinish";
import { useFundingReport } from "./utils/useFundingReport";
import { useLeave } from "./utils/useLeave";
import { usePhaseFocus } from "./utils/usePhaseFocus";
import { useProbe } from "./utils/useProbe";
import { useProgressReport } from "./utils/useProgressReport";
import { useScreenLock } from "./utils/useScreenLock";
import { useUndrawnPhase } from "./utils/useUndrawnPhase";

// A quiz and its session: the frame of the phase the session is in, and the
// content registered for that phase. The screen decides nothing about the
// session - every event is an action of the session, called here or by the
// content.
//
// The content of a phase stays mounted for as long as the phase lasts, and
// sees to what changes inside it - the questions phase to the change from one
// question to the next. Whatever the content is, the height of its place
// moves to the new height when it changes, so the card around it never jumps:
// that holds for every phase registered now or later.
export const SurveyQuestionnaireSession = ({
  survey,
  onFinish,
  onStart,
  onProgress,
  onAbandon,
  onResultOpen,
  onFundingChange,
  onNewerVersionOpen,
}: SurveyQuestionnaireSessionProps) => {
  const session = useSurveySession(survey);
  const probe = useProbe(survey, session);
  const shownProbe = session.session.phase === "probe" ? probe : undefined;
  useFundingReport(
    session.session.phase === "probe-offer"
      ? undefined
      : (shownProbe?.survey ?? survey).tags,
    onFundingChange,
  );
  const { contentKey, direction } = useContentChange(
    session.session,
    shownProbe?.session.session,
  );
  const { isLocked, lock } = useScreenLock(contentKey);
  const { topRef, contentRef } = usePhaseFocus(contentKey);
  const finish = useFinish(session, onFinish);
  const leave = useLeave(session, onResultOpen);
  const Content = getPhaseContent(
    session.session.phase,
    use(LocalSessionContext) !== undefined,
  );

  const { back, reset, offerProbe, fillDemographics } = session;
  const probeSurvey = probe?.survey;

  const stepBack = () =>
    shownProbe && shownProbe.session.session.entries.length > 0
      ? shownProbe.session.back()
      : back();

  // A quiz started over offers the survey anew.
  const startOver = () => {
    if (probeSurvey) {
      forgetProbeAnswers(probeSurvey);
    }

    reset();
  };

  // What stands between the last question and the result, in its order: the
  // survey of a study, when there is one to offer, and the demographics, when
  // they are not remembered. Each step does nothing once the one before it has
  // taken the screen.
  const finishQuestions = useCallback(() => {
    if (probeSurvey) {
      offerProbe(probeSurvey);
    }

    fillDemographics();
  }, [offerProbe, probeSurvey, fillDemographics]);

  useProgressReport(survey, session.session, {
    onStart,
    onProgress,
    onAbandon,
  });
  useUndrawnPhase(session, Content !== undefined);
  useSwipeRefusal();

  return (
    <SurveyQuestionnaireFrame
      survey={survey}
      quizName={(shownProbe?.survey ?? survey).name ?? ""}
      frame={
        shownProbe
          ? getProbeFrame(shownProbe)
          : getSurveyFrame(survey, session.session)
      }
      isLocked={isLocked}
      topRef={topRef}
      onPrevious={stepBack}
      onReset={startOver}
    >
      <AnimatedHeight durationMs={CONTENT_CHANGE_MS}>
        <SurveyQuestionnaireTransition
          contentKey={getPhaseKey(session.session)}
          direction={direction}
          durationMs={CONTENT_CHANGE_MS}
          contentRef={contentRef}
        >
          {Content && (
            <Content
              survey={survey}
              session={session}
              lock={lock}
              onFinish={finish}
              onLeave={leave}
              onNewerVersionOpen={onNewerVersionOpen}
              probe={probe}
              onQuestionsDone={finishQuestions}
            />
          )}
        </SurveyQuestionnaireTransition>
      </AnimatedHeight>
      <SurveyQuestionnaireProbeNote session={session.session} />
    </SurveyQuestionnaireFrame>
  );
};
