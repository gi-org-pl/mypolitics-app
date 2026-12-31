import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  type Survey,
  SurveyResultState,
  type SurveySession,
} from "@/types/survey";
import { handInProbe } from "@/utils/survey/probe-hand-in/handInProbe";
import { getSurveyRecordKey } from "@/utils/survey/session/getSurveyRecordKey";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { useProbeHandIn } from "./useProbeHandIn";

vi.mock("@/utils/survey/probe-hand-in/handInProbe");

const ADULT = {
  demographics: { age: "103" },
  areDemographicsGiven: true,
};
const MINOR = {
  demographics: { age: "101" },
  areDemographicsGiven: true,
};

const createCase = (overrides: Partial<SurveySession> = {}) => {
  // The stores live as long as the module does: a survey of its own.
  const probe = createProbeSurvey({ id: crypto.randomUUID() });
  const store = getSurveySessionStore(probe);
  const session: SurveySession = {
    ...createStartedSession(createSurvey(), 5),
    phase: "results-calculation",
    resultState: SurveyResultState.Created,
    probe: { surveyId: probe.id, isAccepted: true },
    ...ADULT,
    ...overrides,
  };

  store.setState(createStartedSession(probe, 2), true);

  return { probe, session, getProbeEntries: () => store.getState().entries };
};

const renderHandIn = (session: SurveySession, probe?: Survey) =>
  renderHook((props) => useProbeHandIn(props.probe, props.session), {
    initialProps: { probe, session },
  });

describe("useProbeHandIn()", () => {
  beforeEach(() => {
    vi.mocked(handInProbe).mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
  });

  describe("given answers that may be sent", () => {
    it("waits for the result of the quiz to be stored, and sends them once", () => {
      const { probe, session } = createCase({
        resultState: SurveyResultState.Sending,
      });
      const { rerender } = renderHandIn(session, probe);

      expect(handInProbe).not.toHaveBeenCalled();

      rerender({
        probe,
        session: { ...session, resultState: SurveyResultState.Created },
      });
      rerender({
        probe,
        session: {
          ...session,
          resultState: SurveyResultState.Calculated,
          phase: "short-results",
        },
      });

      expect(handInProbe).toHaveBeenCalledTimes(1);
      expect(handInProbe).toHaveBeenCalledWith(probe, ADULT);
    });

    it("sends nothing when the result of the quiz was not stored", () => {
      const { probe, session } = createCase({
        resultState: SurveyResultState.Failed,
      });

      renderHandIn(session, probe);

      expect(handInProbe).not.toHaveBeenCalled();
    });

    it("sends nothing before the hand-in", () => {
      const { probe, session } = createCase({ phase: "email-capture" });

      renderHandIn(session, probe);

      expect(handInProbe).not.toHaveBeenCalled();
    });

    it("sends nothing for a survey that was not taken", () => {
      const { probe, session } = createCase();

      renderHandIn(
        { ...session, probe: { surveyId: probe.id, isAccepted: false } },
        probe,
      );
      renderHandIn({ ...session, probe: undefined }, probe);

      expect(handInProbe).not.toHaveBeenCalled();
    });
  });

  describe("given answers that may not be sent", () => {
    it.each([
      ["under 16", MINOR],
      ["with no age", { demographics: {}, areDemographicsGiven: false }],
    ])("deletes them %s, before the quiz is stored", (_name, answers) => {
      const { probe, session, getProbeEntries } = createCase({
        ...answers,
        resultState: SurveyResultState.Sending,
      });

      expect(localStorage.getItem(getSurveyRecordKey(probe))).not.toBeNull();

      renderHandIn(session, probe);

      expect(handInProbe).not.toHaveBeenCalled();
      expect(getProbeEntries()).toEqual([]);
      expect(localStorage.getItem(getSurveyRecordKey(probe))).toBeNull();
    });

    it("deletes the stored record even when the survey was not read again", () => {
      const { probe, session } = createCase(MINOR);

      renderHandIn(session);

      expect(localStorage.getItem(getSurveyRecordKey(probe))).toBeNull();
    });
  });
});
