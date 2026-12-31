import { describe, expect, it } from "vitest";

import type { SurveyPhase, SurveySession } from "@/types/survey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { dropSessionProbe } from "./dropSessionProbe";

const survey = createSurvey();

const inPhase = (phase: SurveyPhase): SurveySession => ({
  ...createStartedSession(survey, 5),
  phase,
  probe: { surveyId: "probe", isAccepted: true },
});

describe("dropSessionProbe()", () => {
  describe("given the offer, the survey or the question after it on screen", () => {
    it.each([
      "probe-offer",
      "probe",
      "demographics-check",
    ] satisfies SurveyPhase[])(
      "goes on from %s to the demographics with nothing offered",
      (phase) => {
        const session = dropSessionProbe(survey, inPhase(phase));

        expect(session.phase).toBe("demographics");
        expect(session.probe).toBeUndefined();
        expect(session.entries).toHaveLength(5);
      },
    );
  });

  describe("given a later phase", () => {
    it("stays there with nothing offered", () => {
      const session = dropSessionProbe(survey, inPhase("email-capture"));

      expect(session.phase).toBe("email-capture");
      expect(session.probe).toBeUndefined();
    });
  });

  describe("given a session that is being handed in", () => {
    it.each(["results-calculation", "short-results"] satisfies SurveyPhase[])(
      "changes nothing in %s",
      (phase) => {
        const session = inPhase(phase);

        expect(dropSessionProbe(survey, session)).toBe(session);
      },
    );
  });

  describe("given nothing offered", () => {
    it("changes nothing", () => {
      const session = createStartedSession(survey, 5);

      expect(dropSessionProbe(survey, session)).toBe(session);
    });
  });
});
