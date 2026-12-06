import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { splitFeaturedQuiz } from "./splitFeaturedQuiz";

const FIRST = createCatalogueQuiz({ slug: "first" });
const FEATURED = createCatalogueQuiz({ slug: "mypolitics" });
const LAST = createCatalogueQuiz({ slug: "last" });

describe("splitFeaturedQuiz()", () => {
  describe("given a list with the featured quiz", () => {
    it("takes it out and keeps the others in order", () => {
      expect(splitFeaturedQuiz([FIRST, FEATURED, LAST], "mypolitics")).toEqual({
        featured: FEATURED,
        others: [FIRST, LAST],
      });
    });
  });

  describe("given a list without it", () => {
    it("has no featured quiz and keeps every quiz", () => {
      expect(splitFeaturedQuiz([FIRST, LAST], "mypolitics")).toEqual({
        featured: undefined,
        others: [FIRST, LAST],
      });
    });
  });
});
