import { afterEach, describe, expect, it, vi } from "vitest";

import { type ProbeLookup, ProbeLookupStatus } from "@/types/research-probe";
import type { Survey, SurveyPhase } from "@/types/survey";
import { getSurveyRecordKey } from "@/utils/survey/session/getSurveyRecordKey";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { useSurveySession } from "@/utils/survey/session/useSurveySession";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { useProbe } from "./useProbe";
import { useResearchProbe } from "./useResearchProbe";

vi.mock("./useResearchProbe");

const PENDING: ProbeLookup = { status: ProbeLookupStatus.Pending };
const MISSING: ProbeLookup = { status: ProbeLookupStatus.Missing };

const toFound = (survey: Survey): ProbeLookup => ({
  status: ProbeLookupStatus.Found,
  survey,
});

const renderProbe = (
  phase: SurveyPhase,
  toLookup: (probe: Survey) => ProbeLookup,
  isNamed = true,
) => {
  // The stores live as long as the module does: quizzes of their own.
  const survey = createSurvey({ id: crypto.randomUUID() });
  const probe = createProbeSurvey({ id: crypto.randomUUID() });
  const store = getSurveySessionStore(survey);
  const probeStore = getSurveySessionStore(probe);

  vi.mocked(useResearchProbe).mockReturnValue(toLookup(probe));
  probeStore.setState(createStartedSession(probe, 3), true);
  store.setState(
    {
      ...createStartedSession(survey, 5),
      phase,
      probe: isNamed ? { surveyId: probe.id, isAccepted: true } : undefined,
    },
    true,
  );

  return {
    ...renderHookWithI18n(() => useProbe(survey, useSurveySession(survey))),
    probe,
    getSession: store.getState,
    getProbeSession: probeStore.getState,
  };
};

describe("useProbe()", () => {
  afterEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
  });

  describe("given a survey that was found", () => {
    it("hands it over with a session of its own", () => {
      const { result, probe } = renderProbe("demographics", toFound);

      expect(result.current?.survey).toBe(probe);
      expect(result.current?.session.session.surveyId).toBe(probe.id);
    });

    it("opens a question of it as soon as it is on screen", () => {
      const { getProbeSession } = renderProbe("probe", toFound);

      expect(getProbeSession().phase).toBe("questions");
      expect(getProbeSession().entries).toHaveLength(2);
    });

    it("leaves its session alone while another phase is on screen", () => {
      const { getProbeSession } = renderProbe("demographics", toFound);

      expect(getProbeSession().entries).toHaveLength(3);
    });
  });

  describe("given a survey that is still looked for", () => {
    it("hands nothing over and drops nothing", () => {
      const { result, getSession } = renderProbe("probe", () => PENDING);

      expect(result.current).toBeUndefined();
      expect(getSession().phase).toBe("probe");
    });
  });

  describe("given a survey that cannot be had any more", () => {
    it.each([
      ["there is none", MISSING],
      ["another one has taken its place", toFound(createProbeSurvey())],
    ])(
      "goes on with the quiz and deletes the answers when %s",
      (_name, lookup) => {
        const { result, probe, getSession } = renderProbe(
          "probe",
          () => lookup,
        );

        expect(getSession().phase).toBe("demographics");
        expect(getSession().probe).toBeUndefined();
        expect(getSession().entries).toHaveLength(5);
        expect(localStorage.getItem(getSurveyRecordKey(probe))).toBeNull();
        expect(result.current?.survey.id).not.toBe(probe.id);
      },
    );
  });

  describe("given a quiz nothing was offered in", () => {
    it("hands nothing over and changes nothing when there is no survey", () => {
      const { result, getSession } = renderProbe(
        "demographics",
        () => MISSING,
        false,
      );

      expect(result.current).toBeUndefined();
      expect(getSession().phase).toBe("demographics");
    });
  });
});
