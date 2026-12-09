import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { toSettingsAxes } from "./toSettingsAxes";

describe("toSettingsAxes()", () => {
  describe("given a quiz with an axis", () => {
    it("offers its id, kind and name in the default language", () => {
      const draft = createTestDraft();

      expect(toSettingsAxes(draft)).toEqual([
        { id: draft.axes[0].id, kind: "regular", name: "Transport" },
      ]);
    });
  });

  describe("given an axis without a name", () => {
    it("offers an empty name", () => {
      const draft = createTestDraft();

      expect(
        toSettingsAxes({
          ...draft,
          axes: [{ ...draft.axes[0], copies: [] }],
        })[0].name,
      ).toBe("");
    });
  });

  describe("given a quiz without axes", () => {
    it("offers none", () => {
      expect(toSettingsAxes({ ...createTestDraft(), axes: [] })).toEqual([]);
    });
  });
});
