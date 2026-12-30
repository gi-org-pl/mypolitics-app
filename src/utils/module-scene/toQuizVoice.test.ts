import { describe, expect, it } from "vitest";

import { toQuizVoice } from "./toQuizVoice";

const QUIZ = { logoUrl: "https://example.com/logo.svg" };
const ANNA = { id: "a", name: "Anna", imageUrl: "https://example.com/a.png" };

describe("toQuizVoice", () => {
  describe("given one author", () => {
    it("speaks as that author, without any picture", () => {
      expect(toQuizVoice({ ...QUIZ, authors: [ANNA] })).toEqual({
        name: "Anna",
      });
    });
  });

  describe("given several authors, or none", () => {
    it.each([
      ["several", [ANNA, { id: "b", name: "Jan" }]],
      ["none", undefined],
    ])("speaks for the quiz, without a name or its logo: %s", (_, authors) => {
      expect(toQuizVoice({ ...QUIZ, authors })).toEqual({});
    });
  });
});
