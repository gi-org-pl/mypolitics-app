import { describe, expect, it } from "vitest";

import { EDITOR_LANDING_QUIZZES } from "@/constants/editor-landing-quizzes";
import { CLEAR_LEAD } from "@/constants/editor-landing-quizzes.fixtures";
import { sortRankedEntries } from "@/utils/result-modules/orientations/sortRankedEntries";

import { getLandingQuizzes } from "./getLandingQuizzes";

describe("getLandingQuizzes()", () => {
  describe("given the example quizzes of the teachers' page", () => {
    const { quizzes, lead, examples } = getLandingQuizzes(
      EDITOR_LANDING_QUIZZES.teachers,
    );

    it("gives each one its draft with icons, its survey and its card, in order", () => {
      expect(quizzes.map(({ card }) => card.slug)).toEqual(
        EDITOR_LANDING_QUIZZES.teachers.map(({ slug }) => slug),
      );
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

  describe.each(Object.entries(EDITOR_LANDING_QUIZZES))(
    "given the quizzes of the %s' page",
    (_, quizzes) => {
      it("gives example results with another leader each, clearly ahead of the next one", () => {
        const { examples } = getLandingQuizzes(quizzes);

        for (const { leader, resolved } of examples) {
          const [first, second] = sortRankedEntries(
            resolved.modules.flatMap((module) =>
              module.type === "horizontal_bar" && "entries" in module
                ? module.entries
                : [],
            ),
          );

          expect(first.orientation?.id).toBe(leader?.id);
          expect(first.value).toBeGreaterThanOrEqual(
            (second.value ?? 0) + CLEAR_LEAD,
          );
        }
        expect(new Set(examples.map(({ leader }) => leader?.id)).size).toBe(
          examples.length,
        );
      });
    },
  );
});
