import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import type { SurveySlugsFailure } from "@/types/admin";

import { toSlugsFailureMessage } from "./toSlugsFailureMessage";

const read = (failure: SurveySlugsFailure) =>
  i18n._(toSlugsFailureMessage(failure));

describe("toSlugsFailureMessage()", () => {
  describe("given a slug another quiz has", () => {
    it("names its address", () => {
      expect(read({ kind: "taken", slugs: ["woda"] })).toBe(
        "Inny quiz ma już ten adres: /quizzes/woda. Wybierz inny.",
      );
    });

    it("still says it when the API named none", () => {
      expect(read({ kind: "taken", slugs: [] })).toBe(
        "Inny quiz ma już ten adres. Wybierz inny.",
      );
    });
  });

  describe("given a reserved slug", () => {
    it("names its address", () => {
      expect(read({ kind: "reserved", slugs: ["all", "review-queue"] })).toBe(
        "Tego adresu nie można użyć: /quizzes/all, /quizzes/review-queue. Wybierz inny.",
      );
    });
  });

  describe("given a refusal of the format", () => {
    it("says what a slug may hold", () => {
      expect(read({ kind: "invalid", fields: ["slugs"] })).toBe(
        "Adres może mieć tylko małe litery bez polskich znaków, cyfry i pojedyncze myślniki.",
      );
    });
  });

  describe("given a quiz that is gone", () => {
    it("asks to refresh", () => {
      expect(read({ kind: "not-found" })).toBe(
        "Tego quizu już nie ma. Odśwież stronę.",
      );
    });
  });

  describe("given any other failure", () => {
    it("asks to try again", () => {
      expect(read({ kind: "failed" })).toBe(
        "Nie udało się zapisać adresów. Spróbuj ponownie.",
      );
    });
  });
});
