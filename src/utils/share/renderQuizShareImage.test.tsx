import { describe, expect, it } from "vitest";

import { renderQuizShareImage } from "./renderQuizShareImage";

const QUIZ = { name: "Quiz prezydencki 2025", description: "Krótki opis." };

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

  describe("given a quiz that a programme paid for", () => {
    it.each(["funding-fm", "funding-proo"])(
      "draws the signs of the programme of %s",
      async (tag) => {
        const plain = await renderQuizShareImage(QUIZ);
        const marked = await renderQuizShareImage({
          ...QUIZ,
          fundingTags: [tag],
        });

        expect(marked).not.toEqual(plain);
        expect(marked.byteLength).toBeLessThan(1_000_000);
      },
    );
  });

  describe("given a tag of no programme the app knows", () => {
    it("draws the image of a quiz without a tag, to the byte", async () => {
      expect(
        await renderQuizShareImage({ ...QUIZ, fundingTags: ["funding-other"] }),
      ).toEqual(await renderQuizShareImage(QUIZ));
    });
  });
});
