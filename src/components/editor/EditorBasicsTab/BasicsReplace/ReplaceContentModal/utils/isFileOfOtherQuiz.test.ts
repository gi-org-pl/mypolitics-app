import { describe, expect, it } from "vitest";

import { isFileOfOtherQuiz } from "./isFileOfOtherQuiz";

const importedAt = "2026-12-01T12:00:00.000Z";
const quiz = (ref: string) => ({
  source: { kind: "api" as const, ref, importedAt },
});
const FILE = {
  source: { kind: "file" as const, ref: "quiz.json", importedAt },
};

describe("isFileOfOtherQuiz()", () => {
  describe.each([
    ["no quiz, for a draft of one", quiz("a"), {}, false],
    ["another file", quiz("a"), FILE, false],
    ["the draft's own quiz", quiz("a"), quiz("a"), false],
    ["another quiz", quiz("a"), quiz("b"), true],
    ["a quiz, for a draft of none", {}, quiz("b"), true],
    ["a quiz, for a draft from a file", FILE, quiz("quiz.json"), true],
  ])("given a file of %s", (_name, draft, file, expected) => {
    it(`answers ${expected}`, () => {
      expect(isFileOfOtherQuiz(draft, file)).toBe(expected);
    });
  });
});
