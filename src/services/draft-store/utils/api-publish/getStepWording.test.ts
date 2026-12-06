import { describe, expect, it } from "vitest";

import { getAnswerKind } from "@/utils/survey/questions/getAnswerKind";

import { getStepWording } from "./getStepWording";

describe("getStepWording()", () => {
  describe("given a step and a language with a table of wordings", () => {
    it.each([
      ["agree_strongly", "pl", "Zdecydowanie za"],
      ["agree", "pl", "Częściowo za"],
      ["disagree", "en", "Disagree"],
      ["disagree_strongly", "en", "Strongly disagree"],
    ])("gives the wording of %s in %s", (step, lang, wording) => {
      expect(getStepWording(step, lang)).toBe(wording);
    });

    it("gives a wording the app reads back as the same step", () => {
      const text = getStepWording("agree_strongly", "pl") ?? "";

      expect(
        getAnswerKind(
          {
            id: "q",
            text: "Q",
            answerType: "agree-or-disagree",
            possibleAnswers: [],
          },
          { id: "a", text, weight: 1, orientationIds: [] },
        ),
      ).toBe("strongly-agree");
    });
  });

  describe("given a language without a table", () => {
    it("gives nothing", () => {
      expect(getStepWording("agree", "uk")).toBeUndefined();
    });
  });

  describe("given a step the scale does not have", () => {
    it.each(["neutral", "constructor"])("gives nothing for %s", (step) => {
      expect(getStepWording(step, "pl")).toBeUndefined();
    });
  });

  describe("given a table that has no wording for the step", () => {
    it("gives nothing", () => {
      expect(
        getStepWording("agree", "pl", {
          pl: new Map([["zdecydowanie za", "strongly-agree"]]),
        }),
      ).toBeUndefined();
    });
  });
});
