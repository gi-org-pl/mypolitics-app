import type { MessageDescriptor } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { QUIZ_TAG_OPTIONS } from "@/constants/quiz-tags";

import { toQuizTagChips } from "./toQuizTagChips";

const translate = (label: MessageDescriptor) => label.message ?? "";

describe("toQuizTagChips()", () => {
  describe("given the dictionary", () => {
    it("gives a chip per tag, in its order, by its id and name", () => {
      const chips = toQuizTagChips(translate);

      expect(chips.map(({ id }) => id)).toEqual(
        QUIZ_TAG_OPTIONS.map(({ value }) => value),
      );
      expect(chips[0]).toEqual({ id: "elections", label: "Wybory" });
    });
  });
});
