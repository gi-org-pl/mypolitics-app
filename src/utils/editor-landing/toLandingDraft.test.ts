import { describe, expect, it } from "vitest";

import { LALKA_QUIZ } from "@/constants/editor-landing-quizzes";
import type { LandingQuizSpec } from "@/types/editor-landing";

import { toLandingDraft, withLandingIcons } from "./toLandingDraft";

const readText = (copies: { key: string; value: string }[], key: string) =>
  copies.find((copy) => copy.key === key)?.value;

const CARD_ONLY: LandingQuizSpec = {
  slug: "budzet",
  title: "Na co wydać budżet?",
  useCase: { id: "use" },
  questionCount: 8,
  orientations: [
    {
      id: "park",
      kind: "idea",
      name: "Park",
      color: "#3E9B5B",
      icon: "fa-leaf",
    },
    {
      id: "kino",
      kind: "idea",
      name: "Kino",
      color: "#8E4FA8",
      icon: "fa-star",
    },
  ],
};

describe("toLandingDraft()", () => {
  describe("given a whole example quiz", () => {
    const draft = toLandingDraft(LALKA_QUIZ);

    it("is a draft with its title and its orientations in order", () => {
      expect(readText(draft.copies, "title")).toBe("Kim jesteś w „Lalce”?");
      expect(
        draft.orientations.map(({ copies }) => readText(copies, "name")),
      ).toEqual(LALKA_QUIZ.orientations.map(({ name }) => name));
    });

    it("gives every question the four scale answers, the agreeing ones feeding the orientations it names", () => {
      const [first] = draft.questions;
      const idOf = (name: string) =>
        draft.orientations.find(
          ({ copies }) => readText(copies, "name") === name,
        )?.id;

      expect(draft.questions).toHaveLength(8);
      expect(
        first.answers.map(({ copies }) => readText(copies, "text")),
      ).toEqual([
        "Zdecydowanie się zgadzam",
        "Zgadzam się",
        "Nie zgadzam się",
        "Zdecydowanie się nie zgadzam",
      ]);
      expect(
        first.answers[0].effects.map(({ orientationId }) => orientationId),
      ).toEqual([idOf("Stanisław Wokulski"), idOf("Serce")]);
      expect(
        first.answers[3].effects.map(({ orientationId }) => orientationId),
      ).toEqual([idOf("Julian Ochocki"), idOf("Rozum")]);
    });

    it("shows the identities in the header and the ranking, and every axis", () => {
      expect(draft.resultModules.map(({ type }) => type)).toEqual([
        "header",
        "horizontal_bar",
        "double_axis",
        "double_axis",
      ]);
      expect(draft.resultModules[0].orientationIds).toHaveLength(4);
      expect(draft.axes).toHaveLength(2);
    });

    it("sets no avatar, as an assistant's reply does not", () => {
      expect(
        draft.orientations.every(({ config }) =>
          config.every(({ key }) => !key.startsWith("avatar.")),
        ),
      ).toBe(true);
    });

    it("gives the same ids every time, so the server and the browser agree", () => {
      expect(toLandingDraft(LALKA_QUIZ).orientations[0].id).toBe(
        draft.orientations[0].id,
      );
    });
  });

  describe("given a quiz written only as far as its card needs", () => {
    it("ranks its ideas, as it has no identity and no question", () => {
      const draft = toLandingDraft(CARD_ONLY);

      expect(draft.questions).toEqual([]);
      expect(draft.resultModules.map(({ type }) => type)).toEqual([
        "horizontal_bar",
      ]);
    });
  });

  describe("given a quiz the editor's reader cannot read", () => {
    it("throws, naming the quiz", () => {
      expect(() =>
        toLandingDraft({
          ...CARD_ONLY,
          questions: [{ text: "Pytanie", agree: ["nie-ma"], disagree: [] }],
        }),
      ).toThrow(/budzet/);
    });
  });
});

describe("withLandingIcons()", () => {
  describe("given a draft read from an example quiz", () => {
    it("adds each orientation's icon and no avatar", () => {
      const draft = withLandingIcons(toLandingDraft(LALKA_QUIZ), LALKA_QUIZ);

      expect(draft.orientations[0].config).toEqual(
        expect.arrayContaining([{ key: "icon", value: "fa-coins" }]),
      );
      expect(
        draft.orientations.every(({ config }) =>
          config.every(({ key }) => !key.startsWith("avatar.")),
        ),
      ).toBe(true);
    });
  });
});
