import { describe, expect, it } from "vitest";

import { renderQuizShareImage } from "./renderQuizShareImage";

describe("renderQuizShareImage()", () => {
  describe.each([
    ["short texts", "Quiz prezydencki 2025", "Sprawdź swoje poglądy."],
    ["long texts", "Bardzo długa nazwa ".repeat(8), "Długi opis. ".repeat(40)],
    ["characters its fonts do not have", "Quiz 🗳️ Київ", "Опис 中文."],
  ])("given a quiz with %s", (_, name, description) => {
    it("renders its image as a PNG under 1 MB", async () => {
      const png = await renderQuizShareImage({ name, description });

      expect(png[0]).toBe(0x89);
      expect(png.byteLength).toBeGreaterThan(1000);
      expect(png.byteLength).toBeLessThan(1_000_000);
    });
  });
});
