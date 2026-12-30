import { describe, expect, it } from "vitest";

import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { answerSessionProbeOffer } from "./answerSessionProbeOffer";
import { offerSessionProbe } from "./offerSessionProbe";

describe("answerSessionProbeOffer()", () => {
  const survey = createSurvey();
  const onDemographics = createStartedSession(survey, 5);
  const onOffer = offerSessionProbe(survey, onDemographics, { id: "probe" });

  describe("given an offer on screen", () => {
    it("goes to the survey of the study when it is taken", () => {
      const session = answerSessionProbeOffer(survey, onOffer, true);

      expect(session.phase).toBe("probe");
      expect(session.probe?.isAccepted).toBe(true);
    });

    it("goes to the demographics when it is declined", () => {
      const session = answerSessionProbeOffer(survey, onOffer, false);

      expect(session.phase).toBe("demographics");
      expect(session.probe?.isAccepted).toBe(false);
    });
  });

  describe("given no offer on screen", () => {
    it("changes nothing", () => {
      expect(answerSessionProbeOffer(survey, onDemographics, true)).toBe(
        onDemographics,
      );
    });
  });
});
