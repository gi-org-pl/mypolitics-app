import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionDeleteDescription } from "./QuestionDeleteDescription";

const describeDeletion = (text: string, answerCount: number) => {
  const { container } = renderWithI18n(
    <QuestionDeleteDescription text={text} answerCount={answerCount} />,
  );

  return container.textContent;
};

describe("<QuestionDeleteDescription />", () => {
  describe("given a question with text", () => {
    it("quotes the trimmed text first", () => {
      expect(describeDeletion("  Czy podatki spadną?  ", 2)).toBe(
        "„Czy podatki spadną?” Zniknie razem z 2 odpowiedziami i ich dopasowaniem.",
      );
    });
  });

  describe("given a question with blank text", () => {
    it("leaves the quote out", () => {
      expect(describeDeletion("   ", 2)).toBe(
        "Zniknie razem z 2 odpowiedziami i ich dopasowaniem.",
      );
    });
  });

  describe("given no answers", () => {
    it("says there are none yet", () => {
      expect(describeDeletion("", 0)).toBe("Nie ma jeszcze odpowiedzi.");
    });
  });

  describe("given one answer", () => {
    it("uses the singular form", () => {
      expect(describeDeletion("", 1)).toBe(
        "Zniknie razem z 1 odpowiedzią i jej dopasowaniem.",
      );
    });
  });

  describe("given four answers", () => {
    it("uses the few form", () => {
      expect(describeDeletion("", 4)).toBe(
        "Zniknie razem z 4 odpowiedziami i ich dopasowaniem.",
      );
    });
  });

  describe("given five answers", () => {
    it("uses the many form", () => {
      expect(describeDeletion("", 5)).toBe(
        "Zniknie razem z 5 odpowiedziami i ich dopasowaniem.",
      );
    });
  });
});
