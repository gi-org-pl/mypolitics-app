import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import type { QuizSlugProblem } from "@/types/quiz-slugs";

import { toSlugProblemMessage } from "./toSlugProblemMessage";

const read = (problem: QuizSlugProblem) => {
  const message = toSlugProblemMessage(problem);

  return message && i18n._(message);
};

describe("toSlugProblemMessage()", () => {
  describe("given an empty field", () => {
    it("says nothing", () => {
      expect(toSlugProblemMessage("empty")).toBeUndefined();
    });
  });

  describe("given a slug the API would refuse", () => {
    it("says what to change", () => {
      expect(read("too-long")).toBe("Adres może mieć najwyżej 100 znaków.");
      expect(read("format")).toBe(
        "Użyj małych liter bez polskich znaków, cyfr i pojedynczych myślników między słowami.",
      );
      expect(read("reserved")).toBe("Tego adresu nie można użyć.");
      expect(read("limit")).toBe("Quiz może mieć najwyżej 10 adresów.");
    });
  });

  describe("given a slug that is used already", () => {
    it("says where", () => {
      expect(read("app")).toBe("Pod tym adresem jest już quiz myPolitics.");
      expect(read("duplicate")).toBe("Quiz ma już ten adres.");
    });
  });
});
