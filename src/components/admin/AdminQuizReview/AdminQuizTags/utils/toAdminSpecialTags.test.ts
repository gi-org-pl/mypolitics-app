import { describe, expect, it } from "vitest";

import { QUIZ_FUNDING_TAG_OPTIONS } from "@/constants/quiz-funding-tags";
import {
  MAX_QUIZ_TAGS,
  QUIZ_SPECIAL_TAG_OPTIONS,
  QUIZ_SPECIAL_TAGS,
  QUIZ_TAG_OPTIONS,
} from "@/constants/quiz-tags";

import { toAdminSpecialTags } from "./toAdminSpecialTags";

describe("toAdminSpecialTags()", () => {
  describe("given a quiz with a special tag", () => {
    it("offers every special tag in its order, the quiz's own on", () => {
      const special = toAdminSpecialTags(["history", "hero"]);

      expect(special.map(({ value }) => value)).toEqual(
        QUIZ_SPECIAL_TAG_OPTIONS.map(({ value }) => value),
      );
      expect(special.find(({ value }) => value === "hero")).toEqual({
        value: "hero",
        ...QUIZ_SPECIAL_TAGS.hero,
        isOn: true,
        isDisabled: false,
      });
      expect(special.filter(({ isOn }) => isOn)).toHaveLength(1);
    });
  });

  describe("given the funding tags", () => {
    it("offers them alone, the quiz's own on", () => {
      expect(
        toAdminSpecialTags(
          ["listing", "funding-proo"],
          QUIZ_FUNDING_TAG_OPTIONS,
        ).map(({ value, isOn }) => [value, isOn]),
      ).toEqual([
        ["funding-fm", false],
        ["funding-proo", true],
      ]);
    });
  });

  describe("given as many tags as the API keeps", () => {
    it("lets the ones that are on be switched off, and no other on", () => {
      const tags = [
        "listing",
        ...QUIZ_TAG_OPTIONS.map(({ value }) => value),
        "a",
        "b",
        "c",
        "d",
      ].slice(0, MAX_QUIZ_TAGS);
      const special = toAdminSpecialTags(tags);

      expect(
        special.map(({ value, isOn, isDisabled }) => [value, isOn, isDisabled]),
      ).toEqual([
        ["featured", false, true],
        ["hero", false, true],
        ["listing", true, false],
        ["edu-programme", false, true],
        ["edu-partner", false, true],
        ["research-probe", false, true],
        ["no-research-probe", false, true],
      ]);
    });
  });
});
