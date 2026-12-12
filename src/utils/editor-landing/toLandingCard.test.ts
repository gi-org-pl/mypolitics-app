import { describe, expect, it } from "vitest";

import { LALKA_QUIZ } from "@/constants/editor-landing-quizzes";
import { toAppSurvey } from "@/utils/quiz-draft/to-app/toAppSurvey";

import { toLandingCard } from "./toLandingCard";
import { toLandingDraft, withLandingIcons } from "./toLandingDraft";

const survey = toAppSurvey(
  withLandingIcons(toLandingDraft(LALKA_QUIZ), LALKA_QUIZ),
  "pl",
);

describe("toLandingCard()", () => {
  describe("given a whole example quiz", () => {
    const card = toLandingCard(LALKA_QUIZ, survey);

    it("is an example's card: its title, its use as the line, no takers", () => {
      expect(card).toMatchObject({
        slug: "kim-jestes-w-lalce",
        name: { message: "Kim jesteś w „Lalce”?" },
        description: LALKA_QUIZ.useCase,
        isExample: true,
        questionCount: 8,
        minutes: 4,
      });
      expect(card.takers).toBeUndefined();
    });

    it("draws the identities with their icons, and not the poles of the axes", () => {
      expect(card.orientations.map(({ name }) => name)).toEqual([
        "Stanisław Wokulski",
        "Ignacy Rzecki",
        "Izabela Łęcka",
        "Julian Ochocki",
      ]);
      expect(card.orientations[0]).toMatchObject({ color: "#B5523B" });
      expect(card.orientations[0].imageUrl).toMatch(/^data:image\/svg\+xml,/);
      expect(card.orientations[0]).not.toHaveProperty("avatar");
    });

    it("takes the colours of all its orientations for its picture", () => {
      expect(card.colors).toHaveLength(8);
    });
  });

  describe("given a quiz written without its questions", () => {
    it("counts the questions the card says it has, at least a minute", () => {
      const card = toLandingCard(
        { ...LALKA_QUIZ, questions: undefined, questionCount: 1 },
        survey,
      );

      expect(card.questionCount).toBe(1);
      expect(card.minutes).toBe(1);
    });

    it("counts none when it says nothing", () => {
      const card = toLandingCard(
        { ...LALKA_QUIZ, questions: undefined, questionCount: undefined },
        survey,
      );

      expect(card.questionCount).toBe(0);
    });
  });
});
