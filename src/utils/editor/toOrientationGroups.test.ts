import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import {
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { toOrientationGroups } from "./toOrientationGroups";

describe("toOrientationGroups()", () => {
  describe("given orientations of one kind", () => {
    it("makes one group named by the kind, with its icon and pills", () => {
      const [group, ...rest] = toOrientationGroups(createTestDraft(), i18n);

      expect(rest).toEqual([]);
      expect(group).toMatchObject({ id: "idea", label: "Idee" });
      expect(group.iconUrl).toBeTruthy();
      expect(group.orientations.map(({ id }) => id)).toEqual([
        ORIENTATION_A,
        ORIENTATION_B,
      ]);
    });
  });

  describe("given no orientation", () => {
    it("makes no group", () => {
      expect(
        toOrientationGroups({ ...createTestDraft(), orientations: [] }, i18n),
      ).toEqual([]);
    });
  });
});
