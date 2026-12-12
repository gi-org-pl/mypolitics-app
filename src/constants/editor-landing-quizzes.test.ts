import { describe, expect, it } from "vitest";
import {
  EDITOR_LANDING_QUIZZES,
  GENERAL_LANDING_QUIZZES,
} from "./editor-landing-quizzes";
import { ORIENTATION_ICONS } from "./orientation-icon/orientationIcons";

const ALL = [
  ...Object.values(EDITOR_LANDING_QUIZZES).flat(),
  ...GENERAL_LANDING_QUIZZES,
];

describe("the example quizzes of the editor's landing pages", () => {
  describe.each(Object.entries(EDITOR_LANDING_QUIZZES))(
    "given the quizzes of the %s' page",
    (_, quizzes) => {
      it("has four, each with a slug of its own", () => {
        expect(quizzes).toHaveLength(4);
        expect(new Set(quizzes.map(({ slug }) => slug)).size).toBe(4);
      });

      it("writes the first one whole: questions, two axes and identities", () => {
        const [lead] = quizzes;

        expect(lead.questions?.length).toBeGreaterThanOrEqual(8);
        expect(lead.axes).toHaveLength(2);
        expect(lead.orientations.some(({ kind }) => kind === "identity")).toBe(
          true,
        );
      });

      it("gives every other one the count its card shows", () => {
        for (const quiz of quizzes.slice(1)) {
          expect(quiz.questionCount).toBeGreaterThan(0);
        }
      });
    },
  );

  describe.each(ALL.map((quiz) => [quiz.slug, quiz] as const))(
    "given %s",
    (_, quiz) => {
      const ids = new Set(quiz.orientations.map(({ id }) => id));

      it("draws every orientation with an icon of the app's set", () => {
        for (const { icon } of quiz.orientations) {
          expect(Object.hasOwn(ORIENTATION_ICONS, icon)).toBe(true);
        }
      });

      it("names only its own orientations in its answers and axes", () => {
        for (const { agree, disagree } of quiz.questions ?? []) {
          for (const id of [...agree, ...disagree]) expect(ids).toContain(id);
        }
        for (const { start, end } of quiz.axes ?? []) {
          expect(ids).toContain(start);
          expect(ids).toContain(end);
        }
      });
    },
  );

  describe("given the quizzes of the general page", () => {
    it("is the first quiz of each kind of author, with a line of its own", () => {
      expect(GENERAL_LANDING_QUIZZES.map(({ slug }) => slug)).toEqual([
        EDITOR_LANDING_QUIZZES.teachers[0].slug,
        EDITOR_LANDING_QUIZZES.youthCouncils[0].slug,
        EDITOR_LANDING_QUIZZES.organisations[0].slug,
        EDITOR_LANDING_QUIZZES.creators[0].slug,
      ]);
      expect(GENERAL_LANDING_QUIZZES[0].useCase).not.toBe(
        EDITOR_LANDING_QUIZZES.teachers[0].useCase,
      );
    });
  });
});
