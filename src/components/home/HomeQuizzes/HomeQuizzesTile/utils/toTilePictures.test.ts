import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { toTilePictures } from "./toTilePictures";

describe("toTilePictures()", () => {
  describe("given fewer quizzes than pictures", () => {
    it("goes round them, each picture on another orientation", () => {
      const pictures = toTilePictures(
        [
          createCatalogueQuiz({ slug: "a" }),
          createCatalogueQuiz({ slug: "b" }),
        ],
        3,
      );

      expect(
        pictures.map(({ key, quiz, offset }) => [key, quiz.slug, offset]),
      ).toEqual([
        ["a-0", "a", 2],
        ["b-1", "b", 7],
        ["a-2", "a", 12],
      ]);
    });
  });

  describe("given no quiz", () => {
    it("gives no picture", () => {
      expect(toTilePictures([], 3)).toEqual([]);
    });
  });
});
