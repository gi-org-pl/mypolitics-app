import { describe, expect, it } from "vitest";

import { CONSENT_OPTIONAL_CATEGORIES } from "@/constants/consent";

import { consentChoiceSchema } from "./consentChoiceSchema";
import { toAllCategories } from "./toAllCategories";

const CHOICE = {
  version: "1.0",
  decidedAt: "2026-12-05T10:00:00.000Z",
  categories: { ...toAllCategories(false), ga4: true },
};

describe("consentChoiceSchema", () => {
  describe("given a stored choice", () => {
    it("reads it", () => {
      expect(consentChoiceSchema.parse(CHOICE)).toEqual(CHOICE);
    });

    it("names exactly the scripts of the app", () => {
      expect(Object.keys(consentChoiceSchema.shape.categories.shape)).toEqual([
        ...CONSENT_OPTIONAL_CATEGORIES,
      ]);
    });
  });

  describe("given something that is not a choice", () => {
    it.each([
      ["nothing", null],
      ["a text", "yes"],
      ["no date", { ...CHOICE, decidedAt: "wczoraj" }],
      ["no version", { ...CHOICE, version: undefined }],
      [
        "the categories of an older app",
        { ...CHOICE, categories: { analytics: true } },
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
      expect(consentChoiceSchema.safeParse(value).success).toBe(false);
    });
  });
});
