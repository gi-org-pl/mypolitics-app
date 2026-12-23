import { describe, expect, it } from "vitest";

import { QUIZ_TITLE_MAX_LENGTH } from "@/constants/quiz-draft";

import { toFittingCopyTitle } from "./toFittingCopyTitle";

const toCopyTitle = (title: string) => `${title} (kopia)`;

describe("toFittingCopyTitle()", () => {
  describe("given a title that fits with the mark", () => {
    it("only marks it", () => {
      const title = "a".repeat(QUIZ_TITLE_MAX_LENGTH - " (kopia)".length);

      expect(toFittingCopyTitle(title, toCopyTitle)).toBe(`${title} (kopia)`);
    });
  });

  describe("given a longer title", () => {
    it("cuts its end and keeps the mark", () => {
      const title = "a".repeat(QUIZ_TITLE_MAX_LENGTH);

      expect(toFittingCopyTitle(title, toCopyTitle)).toBe(
        `${"a".repeat(QUIZ_TITLE_MAX_LENGTH - " (kopia)".length)} (kopia)`,
      );
    });

    it("leaves no space or half of a character at the cut", () => {
      const kept = "a".repeat(100);

      expect(
        toFittingCopyTitle(`${kept}    ${"😀".repeat(8)}`, toCopyTitle),
      ).toBe(`${kept} (kopia)`);
    });
  });
});
