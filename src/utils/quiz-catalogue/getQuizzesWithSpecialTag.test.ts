import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { getQuizzesWithSpecialTag } from "./getQuizzesWithSpecialTag";

const FIRST = createCatalogueQuiz({ slug: "first", specialTags: ["featured"] });
const PLAIN = createCatalogueQuiz({ slug: "plain" });
const LAST = createCatalogueQuiz({ slug: "last", specialTags: ["featured"] });

describe("getQuizzesWithSpecialTag()", () => {
  describe("given a list with tagged and untagged quizzes", () => {
    it("keeps the tagged ones in the order of the list", () => {
      expect(
        getQuizzesWithSpecialTag([LAST, PLAIN, FIRST], "featured"),
      ).toEqual([LAST, FIRST]);
    });
  });

  describe("given a list with no tagged quiz", () => {
    it("gives none", () => {
      expect(getQuizzesWithSpecialTag([PLAIN], "featured")).toEqual([]);
    });
  });
});
