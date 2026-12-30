import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CreateResultOutcome, type Survey } from "@/types/survey";
import { sendHandIn } from "@/utils/survey/result/sendHandIn";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { handInProbe } from "./handInProbe";
import { isProbeHandedIn } from "./isProbeHandedIn";

vi.mock("@/utils/survey/result/sendHandIn");

const sendHandInMock = vi.mocked(sendHandIn);
const ADULT = {
  demographics: {
    age: "103",
    gender: "other",
    residenceAreaSize: "village",
    education: "higher",
  },
  areDemographicsGiven: true,
};

const startProbe = (answerIds: (string | undefined)[]) => {
  const probe: Survey = createProbeSurvey({ id: crypto.randomUUID() });
  const store = getSurveySessionStore(probe);

  store.setState(
    {
      ...createStartedSession(probe, 0),
      entries: answerIds.map((answerId, index) => ({
        questionId: probe.questions[index].id,
        answerId,
      })),
    },
    true,
  );

  return { probe, store };
};

describe("handInProbe()", () => {
  beforeEach(() => {
    sendHandInMock.mockResolvedValue(CreateResultOutcome.Stored);
  });

  afterEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
  });

  describe("given a survey whose end was reached", () => {
    it("sends them once, remembers the survey and deletes the answers", async () => {
      const { probe, store } = startProbe(["p1-a1", undefined, undefined]);

      await handInProbe(probe, ADULT);

      expect(sendHandInMock).toHaveBeenCalledTimes(1);
      expect(sendHandInMock.mock.calls[0][0]).toMatchObject({
        surveyId: probe.id,
        demographics: { age: 103 },
        answers: [{ questionId: "p1", answerId: "p1-a1" }],
      });
      expect(isProbeHandedIn(probe.id)).toBe(true);
      expect(store.getState().entries).toEqual([]);
    });

    it("deletes them and does not remember the survey when they were not stored", async () => {
      sendHandInMock.mockResolvedValue(CreateResultOutcome.Unreachable);

      const { probe, store } = startProbe(["p1-a1", undefined, undefined]);

      await handInProbe(probe, ADULT);

      expect(isProbeHandedIn(probe.id)).toBe(false);
      expect(store.getState().entries).toEqual([]);
    });
  });

  describe("given nothing worth sending", () => {
    it.each([
      ["every question skipped", [undefined, undefined, undefined]],
      ["the survey left in the middle", ["p1-a1", "p2-a1"]],
    ])("sends nothing with %s, and deletes it", async (_name, answerIds) => {
      const { probe, store } = startProbe(answerIds);

      await handInProbe(probe, ADULT);

      expect(sendHandInMock).not.toHaveBeenCalled();
      expect(isProbeHandedIn(probe.id)).toBe(false);
      expect(store.getState().entries).toEqual([]);
    });
  });
});
