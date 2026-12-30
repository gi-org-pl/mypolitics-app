import { describe, expect, it } from "vitest";

import { EDITOR_LANDING_QUIZZES } from "@/constants/editor-landing-quizzes";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";

import { toBuildDraft } from "./toBuildDraft";

const { draft } = getLandingQuizzes(EDITOR_LANDING_QUIZZES.teachers).lead;

describe("toBuildDraft()", () => {
  describe("given the lead example of a page", () => {
    const built = toBuildDraft(draft);

    it("keeps the identities alone and no axes", () => {
      expect(built.orientations.length).toBeGreaterThan(1);
      expect(built.orientations.every(({ kind }) => kind === "identity")).toBe(
        true,
      );
      expect(built.axes).toEqual([]);
    });

    it("keeps every question with two answers that support the kept results only", () => {
      const ids = built.orientations.map(({ id }) => id);

      expect(built.questions).toHaveLength(draft.questions.length);
      for (const { answers } of built.questions) {
        expect(answers).toHaveLength(2);
        for (const { orientationId } of answers.flatMap(
          ({ effects }) => effects,
        )) {
          expect(ids).toContain(orientationId);
        }
      }
    });

    it("keeps the header and the ranking of the result page", () => {
      expect(built.resultModules.map(({ type }) => type)).toEqual([
        "header",
        "horizontal_bar",
      ]);
    });
  });
});
