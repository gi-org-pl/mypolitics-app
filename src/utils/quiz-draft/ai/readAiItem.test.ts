import { describe, expect, it } from "vitest";

import type { AiReplyProblem } from "@/types/ai-authoring";

import { readAiItem } from "./readAiItem";

const PLACE = { list: "questions" as const, index: 4 };

describe("readAiItem()", () => {
  describe("given an object", () => {
    it("answers it", () => {
      const item = { kind: "single" };

      expect(readAiItem(item, PLACE, [])).toBe(item);
    });
  });

  describe("given anything else", () => {
    it("reports it at its place and answers nothing", () => {
      const problems: AiReplyProblem[] = [];

      expect(readAiItem("Pytanie 5", PLACE, problems)).toBeUndefined();
      expect(problems).toEqual([
        { code: "invalid-field", place: PLACE, value: "Pytanie 5" },
      ]);
    });
  });
});
