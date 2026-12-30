import { describe, expect, it } from "vitest";

import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useAnswerCount } from "./useAnswerCount";

const count = (answers: (string | undefined)[]) =>
  renderHookWithI18n(() =>
    useAnswerCount(
      answers.map((answer, index) => ({ id: `${index}`, thesis: "", answer })),
    ),
  ).result.current;

describe("useAnswerCount()", () => {
  describe("given answers", () => {
    it.each([
      [1, "1 odpowiedź"],
      [2, "2 odpowiedzi"],
      [5, "5 odpowiedzi"],
    ])("counts them in words: %i", (length, words) => {
      expect(count(Array.from({ length }, () => "Za"))).toBe(words);
    });
  });

  describe("given a skipped question among them", () => {
    it.each([
      [0, "1 pytanie"],
      [1, "2 pytania"],
      [4, "5 pytań"],
    ])(
      "counts questions, as a skip has no answer: %i more",
      (length, words) => {
        expect(count([undefined, ...Array.from({ length }, () => "Za")])).toBe(
          words,
        );
      },
    );
  });
});
