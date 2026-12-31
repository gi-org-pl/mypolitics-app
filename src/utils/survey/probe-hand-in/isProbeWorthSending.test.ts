import { describe, expect, it } from "vitest";

import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";

import { isProbeWorthSending } from "./isProbeWorthSending";

describe("isProbeWorthSending()", () => {
  const probe = createProbeSurvey();
  const answered = { questionId: "p1", answerId: "p1-a1" };
  const skipped = probe.questions.map(({ id }) => ({ questionId: id }));

  describe("given a survey whose end was reached", () => {
    it("is, with one question answered and the rest skipped", () => {
      expect(
        isProbeWorthSending(probe, {
          entries: [answered, ...skipped.slice(1)],
        }),
      ).toBe(true);
    });

    it("is not with every question skipped", () => {
      expect(isProbeWorthSending(probe, { entries: skipped })).toBe(false);
    });
  });

  describe("given a survey left in the middle", () => {
    it("is not, whatever was answered", () => {
      expect(
        isProbeWorthSending(probe, {
          entries: [answered, ...skipped.slice(2)],
        }),
      ).toBe(false);
    });
  });
});
