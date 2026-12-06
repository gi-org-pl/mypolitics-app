import { describe, expect, it } from "vitest";

import {
  AXIS_ID,
  CATEGORY_ID,
  createTestDraft,
  ORIENTATION_A,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { toAxisRowAxis } from "./toAxisRowAxis";

const ORIENTATIONS = new Map([
  [ORIENTATION_A, { id: ORIENTATION_A, name: "Miasto pieszych" }],
]);

describe("toAxisRowAxis()", () => {
  describe("given an axis of the draft", () => {
    it("shows its title, kind, category and the orientations at its ends", () => {
      expect(
        toAxisRowAxis(
          {
            ...createTestDraft().axes[0],
            config: [{ key: "groupLead", value: true }],
          },
          ORIENTATIONS,
          "pl",
        ),
      ).toEqual({
        id: AXIS_ID,
        name: "Transport",
        kind: "regular",
        category: { categoryId: CATEGORY_ID, groupLead: true },
        sides: {
          start: [{ id: ORIENTATION_A, name: "Miasto pieszych" }],
          end: [],
        },
      });
    });
  });

  describe("given an axis with no title and no setting", () => {
    it("has an empty title and leads no group", () => {
      const axis = toAxisRowAxis(
        { ...createTestDraft().axes[0], copies: [] },
        new Map(),
        "pl",
      );

      expect(axis.name).toBe("");
      expect(axis.category.groupLead).toBe(false);
      expect(axis.sides).toEqual({ start: [], end: [] });
    });
  });
});
