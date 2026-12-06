import { describe, expect, it } from "vitest";

import { QUIZ_PROJECT_IDS } from "@/constants/quiz";

import { renderQuizShareImage } from "./renderQuizShareImage";

describe("renderQuizShareImage()", () => {
  describe.each(Object.keys(QUIZ_PROJECT_IDS))("given the quiz %s", (slug) => {
    it("renders its image as a PNG under 1 MB", async () => {
      const png = await renderQuizShareImage(slug);

      expect(png[0]).toBe(0x89);
      expect(png.byteLength).toBeGreaterThan(1000);
      expect(png.byteLength).toBeLessThan(1_000_000);
    });
  });
});
