import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { Survey, SurveySession } from "@/types/survey";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { renderPhaseContent } from "@/utils/vitest/survey/renderPhaseContent";

import { SurveyQuestionnaireProbe } from "./SurveyQuestionnaireProbe";

// The acknowledgement of an answer: it reports the press when it has played.
const ACKNOWLEDGEMENT_MS = 300;

const renderProbe = (probe?: Survey) => {
  // The stores live as long as the module does: a quiz of its own.
  const survey = createSurvey({ id: crypto.randomUUID() });
  const session: SurveySession = {
    ...createStartedSession(survey, 5),
    phase: "probe",
    probe: { surveyId: "probe", isAccepted: true },
  };

  return renderPhaseContent(SurveyQuestionnaireProbe, survey, session, probe);
};

const startProbe = (done: number) => {
  const probe = createProbeSurvey({ id: crypto.randomUUID() });
  const store = getSurveySessionStore(probe);

  store.setState(createStartedSession(probe, done), true);

  return { probe, getProbeSession: store.getState };
};

describe("<SurveyQuestionnaireProbe />", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    localStorage.clear();
  });

  describe("given the survey of a study", () => {
    it("asks its questions and records the answers in its own session", () => {
      const { probe, getProbeSession } = startProbe(0);
      const { getSession } = renderProbe(probe);

      expect(
        screen.getByText("Mam wpływ na to, co dzieje się w mojej okolicy."),
      ).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Tak" }));
      act(() => vi.advanceTimersByTime(ACKNOWLEDGEMENT_MS));

      expect(getProbeSession().entries).toEqual([
        { questionId: "p1", answerId: "p1-a1" },
      ]);
      expect(getSession().entries).toHaveLength(5);
      expect(getSession().phase).toBe("probe");
    });

    it("lets the quiz go on after the last question, skipped as well", () => {
      const { probe } = startProbe(2);
      const { getSession } = renderProbe(probe);

      fireEvent.click(screen.getByRole("button", { name: "Pomiń" }));

      expect(getSession().phase).toBe("demographics");
    });
  });

  describe("given a survey that is still being read", () => {
    it("shows the placeholder", () => {
      renderProbe();

      expect(screen.getByRole("status")).toHaveTextContent(
        "Wczytywanie badania",
      );
    });
  });
});
