import { describe, expect, it } from "vitest";

import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { fitsSurveyStructure } from "./fitsSurveyStructure";

const survey = createSurvey();

const state = (overrides: Record<string, unknown> = {}) =>
  ({
    entries: [{ questionId: "q1", answerId: "q1-agree" }, { questionId: "q2" }],
    prioritizedCategoryIds: ["economy"],
    ...overrides,
  }) as never;

describe("fitsSurveyStructure()", () => {
  describe("given a session that names only what the quiz has", () => {
    it("fits", () => {
      expect(fitsSurveyStructure(survey, state())).toBe(true);
    });

    it("fits a session with nothing in it", () => {
      expect(
        fitsSurveyStructure(
          survey,
          state({ entries: [], prioritizedCategoryIds: [] }),
        ),
      ).toBe(true);
    });
  });

  describe("given a session that names something the quiz no longer has", () => {
    it("does not fit a removed question", () => {
      expect(
        fitsSurveyStructure(
          survey,
          state({ entries: [{ questionId: "gone", answerId: "q1-agree" }] }),
        ),
      ).toBe(false);
    });

    it("does not fit a removed answer", () => {
      expect(
        fitsSurveyStructure(
          survey,
          state({ entries: [{ questionId: "q1", answerId: "gone" }] }),
        ),
      ).toBe(false);
    });

    it("does not fit an answer of another question", () => {
      expect(
        fitsSurveyStructure(
          survey,
          state({ entries: [{ questionId: "q1", answerId: "q2-coal" }] }),
        ),
      ).toBe(false);
    });

    it("does not fit an entry that could not be read", () => {
      expect(fitsSurveyStructure(survey, state({ entries: [undefined] }))).toBe(
        false,
      );
    });

    it("does not fit a removed category", () => {
      expect(
        fitsSurveyStructure(
          survey,
          state({ prioritizedCategoryIds: ["gone"] }),
        ),
      ).toBe(false);
    });
  });
});
