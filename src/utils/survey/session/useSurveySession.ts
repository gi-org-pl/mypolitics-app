import { use, useMemo } from "react";
import { useStore } from "zustand";

import { SURVEY_SESSION_CONFIG } from "@/constants/survey";
import type {
  Survey,
  SurveySessionActions,
  SurveySessionApi,
} from "@/types/survey";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { getQuizAddress } from "@/utils/quiz-slugs/getQuizAddress";
import { confirmSessionCategories } from "@/utils/survey/categories/confirmSessionCategories";
import { setSessionCategories } from "@/utils/survey/categories/setSessionCategories";
import { skipSessionCategories } from "@/utils/survey/categories/skipSessionCategories";
import { closeSessionCheckpoint } from "@/utils/survey/checkpoints/closeSessionCheckpoint";
import { setSessionCheckpointRecord } from "@/utils/survey/checkpoints/setSessionCheckpointRecord";
import { showSessionCheckpoint } from "@/utils/survey/checkpoints/showSessionCheckpoint";
import { turnSessionCheckpointsOff } from "@/utils/survey/checkpoints/turnSessionCheckpointsOff";
import { turnSessionCheckpointsOn } from "@/utils/survey/checkpoints/turnSessionCheckpointsOn";
import { leaveSessionDemographics } from "@/utils/survey/demographics/leaveSessionDemographics";
import { openSessionDemographics } from "@/utils/survey/demographics/openSessionDemographics";
import { setSessionDemographics } from "@/utils/survey/demographics/setSessionDemographics";
import { leaveSessionEmailCapture } from "@/utils/survey/email-capture/leaveSessionEmailCapture";
import { setSessionEmail } from "@/utils/survey/email-capture/setSessionEmail";
import { stepBack } from "@/utils/survey/phases/stepBack";
import { answerSessionProbeOffer } from "@/utils/survey/probe/answerSessionProbeOffer";
import { dropSessionProbe } from "@/utils/survey/probe/dropSessionProbe";
import { offerSessionProbe } from "@/utils/survey/probe/offerSessionProbe";
import { answerQuestion } from "@/utils/survey/questions/answerQuestion";
import { skipQuestion } from "@/utils/survey/questions/skipQuestion";
import { fillRememberedDemographics } from "@/utils/survey/remembered-demographics/fillRememberedDemographics";
import { forgetDemographics } from "@/utils/survey/remembered-demographics/forgetDemographics";
import { leaveProbeWithDemographics } from "@/utils/survey/remembered-demographics/leaveProbeWithDemographics";
import { rememberDemographics } from "@/utils/survey/remembered-demographics/rememberDemographics";
import { withRememberedDemographics } from "@/utils/survey/remembered-demographics/withRememberedDemographics";
import { setSessionResultState } from "@/utils/survey/result/setSessionResultState";
import { showSessionShortResults } from "@/utils/survey/result/showSessionShortResults";
import { bindSessionAction } from "./bindSessionAction";
import { createSession } from "./createSession";
import { fitSession } from "./fitSession";
import { getSurveySessionStore } from "./getSurveySessionStore";
import { LocalSessionContext } from "./localSessionContext";
import { removeStoredSession } from "./removeStoredSession";
import { resetSession } from "./resetSession";

// The React side of the session's Zustand store.
//
// The session of a quiz lives in a Zustand store - `getSurveySessionStore`:
// one vanilla store per quiz identifier, with the `persist` middleware writing
// every change to the storage of the tab. Nothing of the session is kept in
// React state or in a context. This hook subscribes a component to that store
// and hands out the session with its actions.
//
// The actions are not kept in the store. Each is a pure function
// `(survey, session, ...arguments) => session` in a file of its own, and
// `bindSessionAction` applies it to what the store holds at that moment and
// writes the result back. An action needs the quiz as it is read now, and the
// store outlives a reading: the same quiz read again in another language
// keeps its session. So the store holds, and stores, the session and nothing
// else, and the actions are bound here, to the quiz the hook was handed.
//
// The session handed out is the one of the store as it fits the quiz as read
// now: when a reading has other questions than the one before, the entries
// that no longer fit are left out, by the rules of a restore. The actions stay
// the same functions for as long as the quiz object does.
//
// The demographics given once are remembered in the browser, and a later quiz
// goes past them with the remembered values. The last question does not do it
// by itself: whoever shows the quiz decides what stands between the questions
// and the demographics, and calls `fillDemographics` when nothing does.
//
// The survey of a study is the exception: it does not go with demographics
// remembered from an earlier visit until the person has confirmed them. Those
// that are not confirmed are forgotten at once, so nothing the person does next
// can send them - a step back, a survey that is gone, another quiz.
//
// In a local run (`LocalSessionContext`) the session is the one of the store
// the run was given, which is never written to the storage of the tab. It
// neither uses the remembered demographics nor remembers any, and what is done
// in it is not told to analytics.
export const useSurveySession = (survey: Survey): SurveySessionApi => {
  // The Zustand store of this quiz, and a subscription to the whole session.
  const localStore = use(LocalSessionContext);
  const store = localStore ?? getSurveySessionStore(survey);
  const storedSession = useStore(store);
  const session = useMemo(
    () => fitSession(survey, storedSession, SURVEY_SESSION_CONFIG),
    [survey, storedSession],
  );
  const actions = useMemo<SurveySessionActions>(() => {
    const report = localStore ? () => {} : sendPosthogEvent;

    return {
      setCategories: bindSessionAction(store, survey, setSessionCategories),
      confirmCategories: bindSessionAction(
        store,
        survey,
        confirmSessionCategories,
      ),
      skipCategories: bindSessionAction(store, survey, skipSessionCategories),
      answer: bindSessionAction(store, survey, answerQuestion),
      skip: bindSessionAction(store, survey, skipQuestion),
      back: bindSessionAction(store, survey, stepBack),
      showCheckpoint: bindSessionAction(store, survey, showSessionCheckpoint),
      closeCheckpoint: bindSessionAction(store, survey, closeSessionCheckpoint),
      turnCheckpointsOff: () => {
        bindSessionAction(store, survey, turnSessionCheckpointsOff)();
        report("quiz_setting_changed", {
          setting: "checkpoints",
          value: "off",
        });
      },
      turnCheckpointsOn: () => {
        bindSessionAction(store, survey, turnSessionCheckpointsOn)();
        report("quiz_setting_changed", { setting: "checkpoints", value: "on" });
      },
      setCheckpointRecord: bindSessionAction(
        store,
        survey,
        setSessionCheckpointRecord,
      ),
      setDemographics: bindSessionAction(store, survey, setSessionDemographics),
      fillDemographics: () => {
        if (!localStore) {
          bindSessionAction(store, survey, fillRememberedDemographics)();
        }
      },
      leaveDemographics: (isGiven) => {
        bindSessionAction(store, survey, leaveSessionDemographics)(isGiven);

        const { areDemographicsGiven, demographics } = store.getState();

        if (!localStore && areDemographicsGiven) {
          rememberDemographics(demographics);
        }
      },
      answerDemographicsCheck: (isConfirmed) => {
        if (store.getState().phase !== "demographics-check") return;

        bindSessionAction(store, survey, openSessionDemographics)();

        if (!isConfirmed) {
          forgetDemographics();

          return;
        }

        bindSessionAction(store, survey, fillRememberedDemographics)();
        rememberDemographics(store.getState().demographics);
      },
      setEmail: bindSessionAction(store, survey, setSessionEmail),
      leaveEmailCapture: bindSessionAction(
        store,
        survey,
        leaveSessionEmailCapture,
      ),
      setResultState: bindSessionAction(store, survey, setSessionResultState),
      showShortResults: bindSessionAction(
        store,
        survey,
        showSessionShortResults,
      ),
      offerProbe: bindSessionAction(store, survey, offerSessionProbe),
      answerProbeOffer: (isAccepted) => {
        bindSessionAction(
          store,
          survey,
          withRememberedDemographics(answerSessionProbeOffer),
        )(isAccepted);
        report("study_answered", {
          choice: isAccepted ? "joined" : "declined",
        });
      },
      leaveProbe: bindSessionAction(store, survey, leaveProbeWithDemographics),
      dropProbe: bindSessionAction(
        store,
        survey,
        withRememberedDemographics(dropSessionProbe),
      ),
      reset: () => {
        bindSessionAction(store, survey, resetSession)();
        report("quiz_restarted", { quiz: getQuizAddress(survey) });
      },
      // Only the record goes. The session in memory stays, so the screen keeps
      // showing what it showed until the result takes its place.
      leave: () => {
        if (!localStore) {
          removeStoredSession(survey);
        }
      },
      // Nothing is carried over, the checkpoint opt-out included.
      startOver: () => store.setState(createSession(survey), true),
    };
  }, [store, localStore, survey]);

  return useMemo(() => ({ session, ...actions }), [session, actions]);
};
