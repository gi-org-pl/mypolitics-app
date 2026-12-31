import { describe, expect, it } from "vitest";

import { isConsentChoice } from "./isConsentChoice";
import { toAllCategories } from "./toAllCategories";

const CHOICE = {
  version: "1.0",
  decidedAt: "2026-12-05T10:00:00.000Z",
  categories: { ...toAllCategories(false), ga4: true },
};

describe("isConsentChoice()", () => {
  describe("given a stored choice", () => {
    it("accepts it", () => {
      expect(isConsentChoice(CHOICE)).toBe(true);
    });

    it("accepts a date without the fraction of a second", () => {
      expect(
        isConsentChoice({ ...CHOICE, decidedAt: "2026-12-05T10:00:00Z" }),
      ).toBe(true);
    });
  });

  describe("given something that is not a choice", () => {
    it.each([
      ["nothing", null],
      ["a text", "yes"],
      ["a list", []],
      ["no date", { ...CHOICE, decidedAt: "wczoraj" }],
      [
        "a date with an offset",
        { ...CHOICE, decidedAt: "2026-12-05T10:00:00+01:00" },
      ],
      [
        "a date that does not exist",
        { ...CHOICE, decidedAt: "2026-13-45T10:00:00Z" },
      ],
      ["no version", { ...CHOICE, version: undefined }],
      ["no categories", { ...CHOICE, categories: undefined }],
      [
        "the categories of an older app",
        { ...CHOICE, categories: { analytics: true } },
      ],
      [
        "the six scripts of the first list",
        {
          ...CHOICE,
          categories: {
            adsbygoogle: true,
            abgoogle: true,
            ga4: true,
            metapixel: true,
            hotjar: true,
            amplitude: true,
          },
        },
      ],
      [
        "PostHog in a build without it",
        { ...CHOICE, categories: { ...CHOICE.categories, posthog: true } },
      ],
      [
        "a script more",
        { ...CHOICE, categories: { ...CHOICE.categories, tiktok: true } },
      ],
      [
        "a script not decided",
        { ...CHOICE, categories: { ...CHOICE.categories, ga4: 1 } },
      ],
    ])("rejects %s", (_, value) => {
      expect(isConsentChoice(value)).toBe(false);
    });
  });
});
