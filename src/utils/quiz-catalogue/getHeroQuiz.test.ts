import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { getHeroQuiz } from "./getHeroQuiz";

const PLAIN = createCatalogueQuiz({ slug: "plain", specialTags: undefined });
const FEATURED = createCatalogueQuiz({
  slug: "featured",
  specialTags: ["featured"],
});
const HERO = createCatalogueQuiz({
  slug: "hero",
  specialTags: ["featured", "hero"],
});
const LATER = createCatalogueQuiz({ slug: "later", specialTags: ["hero"] });

describe("getHeroQuiz()", () => {
  describe("given a list with a quiz tagged for the hero", () => {
    it("returns it, the first one of several", () => {
      expect(getHeroQuiz([PLAIN, FEATURED, HERO, LATER])).toBe(HERO);
    });
  });

  describe("given a list without one", () => {
    it("returns nothing", () => {
      expect(getHeroQuiz([PLAIN, FEATURED])).toBeUndefined();
    });
  });
});
