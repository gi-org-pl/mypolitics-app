import { describe, expect, it } from "vitest";

import { OWNED_QUIZ } from "./myQuizzes.fixtures";
import { toMyQuizFromOwned } from "./toMyQuizFromOwned";

describe("toMyQuizFromOwned()", () => {
  describe("given a quiz of the account", () => {
    it("is on the account and changed when it was created", () => {
      expect(toMyQuizFromOwned(OWNED_QUIZ)).toEqual({
        id: "a1",
        source: "account",
        title: "Klimat i Ty",
        status: "in-review",
        reviewNote: undefined,
        changedAt: "2026-12-03T09:00:00.000Z",
      });
    });
  });

  describe("given its status in the API", () => {
    it.each([
      ["DRAFT", false, null, "draft"],
      ["DRAFT", false, "Pytanie 4 podpowiada odpowiedź.", "draft"],
      ["BACK_FOR_FIXES", false, "Pytanie 4 podpowiada odpowiedź.", "returned"],
      ["READY_FOR_REVIEW", false, null, "in-review"],
      ["PUBLISHED", true, null, "published"],
      ["PUBLISHED", false, null, "unlisted"],
      ["REJECTED", false, "Pytania obrażają.", "rejected"],
      ["REMOVED", true, "Narusza zasady.", "removed"],
    ] as const)(
      "%s, public %s, note %j is %s",
      (status, isPublic, reviewNote, expected) => {
        expect(
          toMyQuizFromOwned({ ...OWNED_QUIZ, status, isPublic, reviewNote })
            .status,
        ).toBe(expected);
      },
    );
  });

  describe("given a returned quiz", () => {
    it("carries the reviewer's note", () => {
      expect(
        toMyQuizFromOwned({
          ...OWNED_QUIZ,
          status: "BACK_FOR_FIXES",
          reviewNote: " Pytanie 4 podpowiada odpowiedź. ",
        }).reviewNote,
      ).toBe("Pytanie 4 podpowiada odpowiedź.");
    });
  });

  describe("given an empty title", () => {
    it("has no title", () => {
      expect(toMyQuizFromOwned({ ...OWNED_QUIZ, title: " " }).title).toBe(
        undefined,
      );
    });
  });
});
