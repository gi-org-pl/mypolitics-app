import { describe, expect, it } from "vitest";

import {
  createTestDraft,
  ORIENTATION_A,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { addAxis } from "./addAxis";

const NEW_ID = "00000000-0000-4000-8000-0000000000f2";

describe("addAxis()", () => {
  describe("given a typed title", () => {
    it("adds a regular, uncategorised axis with it at the end", () => {
      const { axes } = addAxis(createTestDraft(), NEW_ID, {
        name: "Parkowanie",
      });

      expect(axes).toHaveLength(2);
      expect(axes[1]).toEqual({
        id: NEW_ID,
        kind: "regular",
        position: 1,
        categoryId: null,
        sides: { start: [], end: [] },
        config: [],
        copies: [{ key: "name", lang: "pl", value: "Parkowanie" }],
      });
    });
  });

  describe("given a picked type", () => {
    it("adds an axis of that type with no title", () => {
      const axis = addAxis(createTestDraft(), NEW_ID, { kind: "compass_y" })
        .axes[1];

      expect(axis.kind).toBe("compass_y");
      expect(axis.copies).toEqual([]);
    });
  });

  describe("given an orientation dropped at an end", () => {
    it("puts it there", () => {
      expect(
        addAxis(createTestDraft(), NEW_ID, {
          side: "end",
          orientationId: ORIENTATION_A,
        }).axes[1].sides,
      ).toEqual({ start: [], end: [ORIENTATION_A] });
    });
  });
});
