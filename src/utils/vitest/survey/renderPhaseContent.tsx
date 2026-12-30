import type { ComponentType } from "react";
import { vi } from "vitest";

import type {
  Survey,
  SurveyPhaseContentProps,
  SurveySession,
} from "@/types/survey";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { useSurveySession } from "@/utils/survey/session/useSurveySession";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

// Renders the content of a phase the way the screen does: with the session of
// the quiz, read through the hook. The session is put in the store first; the
// store lives as long as the module, so a test takes a quiz of its own. What
// the session became is read with `getSession`. The survey of a study that goes
// with the quiz is handed over with a session of its own, if there is one.
export const renderPhaseContent = (
  Content: ComponentType<SurveyPhaseContentProps>,
  survey: Survey,
  session: SurveySession,
  probe?: Survey,
) => {
  const store = getSurveySessionStore(survey);
  const lock = vi.fn();
  const onFinish = vi.fn();
  const onLeave = vi.fn();
  const onQuestionsDone = vi.fn();
  const Screen = () => {
    const probeSession = useSurveySession(probe ?? survey);

    return (
      <Content
        survey={survey}
        session={useSurveySession(survey)}
        lock={lock}
        onFinish={onFinish}
        onLeave={onLeave}
        probe={probe && { survey: probe, session: probeSession }}
        onQuestionsDone={onQuestionsDone}
      />
    );
  };

  store.setState(session, true);

  return {
    ...renderWithI18n(<Screen />),
    lock,
    onFinish,
    onLeave,
    onQuestionsDone,
    getSession: store.getState,
  };
};
