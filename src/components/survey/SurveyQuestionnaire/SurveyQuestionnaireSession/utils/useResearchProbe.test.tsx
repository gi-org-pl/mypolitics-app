import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NO_RESEARCH_PROBE_TAG } from "@/constants/research-probe";
import { getResearchProbe } from "@/services/api/client/getResearchProbe";
import { ProbeLookupStatus } from "@/types/research-probe";
import type { Survey, SurveySession } from "@/types/survey";
import { rememberHandedInProbe } from "@/utils/survey/probe-hand-in/rememberHandedInProbe";
import { rememberDemographics } from "@/utils/survey/remembered-demographics/rememberDemographics";
import { createLocalSessionStore } from "@/utils/survey/session/createLocalSessionStore";
import { LocalSessionContext } from "@/utils/survey/session/localSessionContext";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";
import { createNineQuestionSurvey } from "@/utils/vitest/survey/createNineQuestionSurvey";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { useResearchProbe } from "./useResearchProbe";

vi.mock("@/services/api/client/getResearchProbe");

const getProbeMock = vi.mocked(getResearchProbe);
const PROBE = createProbeSurvey();
const QUIZ = createNineQuestionSurvey();

const renderLookup = (
  session: SurveySession,
  {
    survey = QUIZ,
    isLocal = false,
  }: { survey?: Survey; isLocal?: boolean } = {},
) => {
  const store = isLocal ? createLocalSessionStore(survey) : undefined;
  const wrapper = ({ children }: { children: ReactNode }) => (
    <LocalSessionContext value={store}>
      <I18nProvider i18n={i18n}>{children}</I18nProvider>
    </LocalSessionContext>
  );

  return renderHook((props) => useResearchProbe(survey, props.session), {
    initialProps: { session },
    wrapper,
  });
};

const finishRequest = () => act(async () => undefined);

describe("useResearchProbe()", () => {
  afterEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
  });

  describe("given a quiz near its end", () => {
    it("asks once, in the language of the page, and finds the survey", async () => {
      getProbeMock.mockResolvedValue(PROBE);

      const { result, rerender } = renderLookup(createStartedSession(QUIZ, 3));

      expect(getProbeMock).not.toHaveBeenCalled();
      expect(result.current.status).toBe(ProbeLookupStatus.Pending);

      rerender({ session: createStartedSession(QUIZ, 4) });
      await finishRequest();
      rerender({ session: createStartedSession(QUIZ, 5) });

      expect(getProbeMock).toHaveBeenCalledTimes(1);
      expect(getProbeMock.mock.calls[0][0]).toBe("pl");
      expect(result.current).toEqual({
        status: ProbeLookupStatus.Found,
        survey: PROBE,
      });
    });

    it("has none when no survey is tagged", async () => {
      getProbeMock.mockResolvedValue(undefined);

      const { result } = renderLookup(createStartedSession(QUIZ, 5));

      await finishRequest();

      expect(result.current.status).toBe(ProbeLookupStatus.Missing);
    });

    it("has none for a browser that has handed the survey in", async () => {
      getProbeMock.mockResolvedValue(PROBE);
      rememberHandedInProbe(PROBE.id);

      const { result } = renderLookup(createStartedSession(QUIZ, 5));

      await finishRequest();

      expect(result.current.status).toBe(ProbeLookupStatus.Missing);
    });

    it("asks for nothing for a person already known to be too young", () => {
      rememberDemographics({ ...COMPLETE_DEMOGRAPHICS, age: "101" });

      const { result } = renderLookup(createStartedSession(QUIZ, 5));

      expect(getProbeMock).not.toHaveBeenCalled();
      expect(result.current.status).toBe(ProbeLookupStatus.Missing);
    });

    it("gives the request up when the screen is left", async () => {
      getProbeMock.mockResolvedValue(PROBE);

      const { result, unmount } = renderLookup(createStartedSession(QUIZ, 5));

      unmount();
      await finishRequest();

      expect(getProbeMock.mock.calls[0][1]?.aborted).toBe(true);
      expect(result.current.status).toBe(ProbeLookupStatus.Pending);
    });
  });

  describe("given a run no survey belongs in", () => {
    it("asks for nothing in the survey of a study itself", () => {
      const { result } = renderLookup(createStartedSession(PROBE, 1), {
        survey: PROBE,
      });

      expect(getProbeMock).not.toHaveBeenCalled();
      expect(result.current.status).toBe(ProbeLookupStatus.Missing);
    });

    it("asks for nothing in a quiz tagged to go without one", () => {
      const survey = { ...QUIZ, tags: [NO_RESEARCH_PROBE_TAG] };
      const { result } = renderLookup(createStartedSession(survey, 5), {
        survey,
      });

      expect(getProbeMock).not.toHaveBeenCalled();
      expect(result.current.status).toBe(ProbeLookupStatus.Missing);
    });

    it("asks for nothing in a local run", () => {
      const { result } = renderLookup(createStartedSession(QUIZ, 5), {
        isLocal: true,
      });

      expect(getProbeMock).not.toHaveBeenCalled();
      expect(result.current.status).toBe(ProbeLookupStatus.Missing);
    });
  });
});
