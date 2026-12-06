import { describe, expect, it } from "vitest";

import { QUIZ_BACKGROUND_STYLES } from "@/constants/quiz-background";

import { getQuizBackgroundStyle } from "./getQuizBackgroundStyle";

describe("getQuizBackgroundStyle()", () => {
  describe("given a slug", () => {
    it("returns the same style every time", () => {
      expect(getQuizBackgroundStyle("mypolitics")).toBe(
        getQuizBackgroundStyle("mypolitics"),
      );
    });

    it("returns one of the twenty styles", () => {
      expect(QUIZ_BACKGROUND_STYLES).toContain(
        getQuizBackgroundStyle("filozoficzny"),
      );
    });
  });

  describe("given many slugs", () => {
    it("reaches every one of the twenty styles", () => {
      const reached = new Set(
        Array.from({ length: 400 }, (_, index) =>
          getQuizBackgroundStyle(`quiz-${index}`),
        ),
      );

      expect(reached.size).toBe(QUIZ_BACKGROUND_STYLES.length);
    });
  });
});
