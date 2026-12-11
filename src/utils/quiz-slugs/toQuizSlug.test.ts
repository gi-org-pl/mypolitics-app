import { describe, expect, it } from "vitest";

import { QUIZ_SLUG_MAX_LENGTH } from "@/constants/quiz-slugs";

import { toQuizSlug } from "./toQuizSlug";

describe("toQuizSlug()", () => {
  describe("given a Polish title", () => {
    it("writes it in ASCII with single hyphens", () => {
      expect(toQuizSlug("Jak oszczędzać wodę w mieście?")).toBe(
        "jak-oszczedzac-wode-w-miescie",
      );
      expect(toQuizSlug("Łódź -- miasto 2.0")).toBe("lodz-miasto-2-0");
    });
  });

  describe("given a title longer than the API takes", () => {
    it("ends at the last whole word that fits", () => {
      const title = Array.from({ length: 30 }, () => "słowo").join(" ");
      const slug = toQuizSlug(title);

      expect(slug.length).toBeLessThanOrEqual(QUIZ_SLUG_MAX_LENGTH);
      expect(slug).toMatch(/^slowo(?:-slowo)+$/);
      expect(slug).toHaveLength(95);
    });

    it("keeps a word that ends exactly at the limit", () => {
      const title = `${"a".repeat(QUIZ_SLUG_MAX_LENGTH - 2)} b c`;

      expect(toQuizSlug(title)).toBe(`${"a".repeat(98)}-b`);
    });

    it("cuts one word longer than the limit", () => {
      expect(toQuizSlug("x".repeat(150))).toBe("x".repeat(100));
    });
  });

  describe("given a title without letters or digits", () => {
    it("proposes nothing", () => {
      expect(toQuizSlug(" ?! ")).toBe("");
    });
  });
});
