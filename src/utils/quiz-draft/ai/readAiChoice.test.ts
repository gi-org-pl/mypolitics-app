import { describe, expect, it } from "vitest";

import type { AiReplyProblem } from "@/types/ai-authoring";

import { readAiChoice } from "./readAiChoice";

const WHERE = { place: { list: "axes" as const, index: 2 }, field: "kind" };
const KINDS = ["regular", "compass_x", "compass_y"];

describe("readAiChoice()", () => {
  describe("given a known value", () => {
    it("answers it", () => {
      expect(readAiChoice("compass_x", KINDS, "regular", WHERE, [])).toBe(
        "compass_x",
      );
    });
  });

  describe("given nothing", () => {
    it("answers the fallback without a problem", () => {
      const problems: AiReplyProblem[] = [];

      expect(readAiChoice(undefined, KINDS, "regular", WHERE, problems)).toBe(
        "regular",
      );
      expect(problems).toEqual([]);
    });
  });

  describe("given a value the editor does not know", () => {
    it("reports it and answers the fallback", () => {
      const problems: AiReplyProblem[] = [];

      expect(readAiChoice("diagonal", KINDS, "regular", WHERE, problems)).toBe(
        "regular",
      );
      expect(problems).toEqual([
        { code: "unknown-value", ...WHERE, value: "diagonal" },
      ]);
    });
  });
});
