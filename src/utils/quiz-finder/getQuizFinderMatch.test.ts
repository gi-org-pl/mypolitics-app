import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { getQuizFinderMatch } from "./getQuizFinderMatch";

describe("getQuizFinderMatch()", () => {
  describe("given a topic", () => {
    it("is met by a quiz with that tag only", () => {
      const quiz = createCatalogueQuiz({ tags: ["history", "politics"] });

      expect(getQuizFinderMatch(quiz, { kind: "tag", value: "history" })).toBe(
        1,
      );
      expect(
        getQuizFinderMatch(quiz, { kind: "tag", value: "entertainment" }),
      ).toBe(0);
    });
  });

  describe("given a kind of result", () => {
    it("is met by a quiz that gives it only", () => {
      const quiz = createCatalogueQuiz({ resultKinds: ["ideology", "party"] });

      expect(getQuizFinderMatch(quiz, { kind: "result", value: "party" })).toBe(
        1,
      );
      expect(
        getQuizFinderMatch(quiz, { kind: "result", value: "candidate" }),
      ).toBe(0);
    });
  });

  describe("given a length", () => {
    it.each([
      [8, "short", 1],
      [15, "short", 0.5],
      [48, "short", 0],
      [15, "medium", 1],
      [8, "long", 0],
      [24, "long", 1],
    ] as const)(
      "scores a quiz of %i min against %s as %d",
      (minutes, value, expected) => {
        expect(
          getQuizFinderMatch(createCatalogueQuiz({ minutes }), {
            kind: "length",
            value,
          }),
        ).toBe(expected);
      },
    );

    it("is not met by a quiz whose time is not known", () => {
      expect(
        getQuizFinderMatch(createCatalogueQuiz({ minutes: undefined }), {
          kind: "length",
          value: "short",
        }),
      ).toBe(0);
    });
  });
});
