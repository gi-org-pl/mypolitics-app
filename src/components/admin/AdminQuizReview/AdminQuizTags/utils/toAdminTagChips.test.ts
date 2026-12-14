import { describe, expect, it } from "vitest";

import {
  QUIZ_SPECIAL_TAG_OPTIONS,
  QUIZ_SPECIAL_TAGS,
  QUIZ_TAG_OPTIONS,
  QUIZ_TAGS,
} from "@/constants/quiz-tags";

import { toAdminTagChips } from "./toAdminTagChips";

describe("toAdminTagChips()", () => {
  describe("given a quiz with tags of the dictionary", () => {
    it("offers every tag in its order, the quiz's own pressed", () => {
      const chips = toAdminTagChips(["history", "elections"]);

      expect(chips.map(({ value }) => value)).toEqual(
        [...QUIZ_TAG_OPTIONS, ...QUIZ_SPECIAL_TAG_OPTIONS].map(
          ({ value }) => value,
        ),
      );
      expect(chips[0]).toEqual({
        value: "elections",
        label: QUIZ_TAGS.elections.label,
        isChosen: true,
        isDisabled: false,
      });
      expect(chips.filter(({ isChosen }) => isChosen)).toHaveLength(2);
    });
  });

  describe("given a quiz with a special tag", () => {
    it("offers the special tags after the topics and presses the quiz's own", () => {
      const chips = toAdminTagChips(["featured"]);

      expect(chips.slice(QUIZ_TAG_OPTIONS.length)[0]).toEqual({
        value: "featured",
        label: QUIZ_SPECIAL_TAGS.featured.label,
        isChosen: true,
        isDisabled: false,
      });
      expect(chips).toHaveLength(
        QUIZ_TAG_OPTIONS.length + QUIZ_SPECIAL_TAG_OPTIONS.length,
      );
    });
  });

  describe("given a tag the dictionary does not know", () => {
    it("adds it at the end, pressed and without a name", () => {
      expect(toAdminTagChips(["history", "podatki"]).at(-1)).toEqual({
        value: "podatki",
        isChosen: true,
        isDisabled: false,
      });
    });
  });

  describe("given as many tags as the API keeps", () => {
    it("disables the tags that are not chosen", () => {
      const ten = QUIZ_TAG_OPTIONS.slice(0, 10).map(({ value }) => value);
      const chips = toAdminTagChips(ten);

      expect(
        chips.filter(({ isDisabled }) => isDisabled).map(({ value }) => value),
      ).toEqual(QUIZ_TAG_OPTIONS.slice(10).map(({ value }) => value));
    });
  });
});
