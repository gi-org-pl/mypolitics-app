import { describe, expect, it } from "vitest";

import { EDITOR_LANDING_QUIZZES } from "@/constants/editor-landing-quizzes";

import { getLandingQuizzes } from "./getLandingQuizzes";

describe("getLandingQuizzes()", () => {
  describe("given the example quizzes of the teachers' page", () => {
    const { quizzes, lead, examples } = getLandingQuizzes(
      EDITOR_LANDING_QUIZZES.teachers,
    );

    it("gives each one its reply, its draft with icons, its survey and its card, in order", () => {
      expect(quizzes.map(({ card }) => card.slug)).toEqual(
        EDITOR_LANDING_QUIZZES.teachers.map(({ slug }) => slug),
      );
      expect(lead.reply.orientations[0].config).toHaveLength(1);
      expect(lead.draft.orientations[0].config.length).toBeGreaterThan(1);
      expect(lead.survey.orientations).toHaveLength(8);
    });

    it("leads with the first and computes its example results", () => {
      expect(lead).toBe(quizzes[0]);
      expect(examples.length).toBeGreaterThan(0);
      expect(examples[0].resolved.modules.length).toBeGreaterThan(0);
    });

    it("shares every axis of the examples between its two sides", () => {
      const scales = examples.flatMap(({ resolved }) =>
        resolved.modules.flatMap((module) =>
          module.type === "double_axis" ? [module.axisScale] : [],
        ),
      );

      expect(scales.length).toBeGreaterThan(0);
      expect(new Set(scales)).toEqual(new Set(["proportional"]));
    });
  });
});
