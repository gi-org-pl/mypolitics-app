import { describe, expect, it } from "vitest";

import type { AiReplyProblem } from "@/types/ai-authoring";

import { createTestIds, testId } from "./aiReply.fixtures";
import { collectAiIds } from "./collectAiIds";

describe("collectAiIds()", () => {
  describe("given items with unique ids", () => {
    it("gives each a new id, in order", () => {
      const problems: AiReplyProblem[] = [];
      const ids = collectAiIds(
        [{ id: "piesi" }, { id: 3 }],
        "orientations",
        createTestIds(),
        problems,
      );

      expect([...ids]).toEqual([
        ["piesi", testId(1)],
        ["3", testId(2)],
      ]);
      expect(problems).toEqual([]);
    });
  });

  describe("given items without an id, or not objects", () => {
    it("leaves them out without a problem", () => {
      const problems: AiReplyProblem[] = [];
      const ids = collectAiIds(
        [{ name: "a" }, "b", null],
        "axes",
        createTestIds(),
        problems,
      );

      expect(ids.size).toBe(0);
      expect(problems).toEqual([]);
    });
  });

  describe("given an id used twice", () => {
    it("reports the second item, by its place", () => {
      const problems: AiReplyProblem[] = [];
      const ids = collectAiIds(
        [{ id: "a" }, { id: "b" }, { id: "a" }],
        "categories",
        createTestIds(),
        problems,
      );

      expect(ids.size).toBe(2);
      expect(problems).toEqual([
        {
          code: "duplicate-id",
          place: { list: "categories", index: 2 },
          field: "id",
          value: "a",
        },
      ]);
    });
  });

  describe("given an id that is not a text or a whole number", () => {
    it("reports the field", () => {
      const problems: AiReplyProblem[] = [];

      collectAiIds(
        [{ id: { x: 1 } }],
        "orientations",
        createTestIds(),
        problems,
      );

      expect(problems).toEqual([
        {
          code: "invalid-field",
          place: { list: "orientations", index: 0 },
          field: "id",
          value: '{"x":1}',
        },
      ]);
    });
  });
});
