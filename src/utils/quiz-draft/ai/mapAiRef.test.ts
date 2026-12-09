import { describe, expect, it } from "vitest";

import type { AiReplyProblem } from "@/types/ai-authoring";

import { mapAiRef } from "./mapAiRef";

const IDS = new Map([["transport", "new-1"]]);
const WHERE = {
  place: { list: "questions" as const, index: 1 },
  field: "categoryId",
};

describe("mapAiRef()", () => {
  describe("given a reference the reply has", () => {
    it("answers its new id", () => {
      expect(mapAiRef("transport", IDS, "unknown-category", WHERE, [])).toBe(
        "new-1",
      );
    });
  });

  describe("given nothing", () => {
    it.each([undefined, null])("answers null for %s", (value) => {
      expect(mapAiRef(value, IDS, "unknown-category", WHERE, [])).toBeNull();
    });
  });

  describe("given a reference the reply does not have", () => {
    it("reports it and answers null", () => {
      const problems: AiReplyProblem[] = [];

      expect(
        mapAiRef("budzet", IDS, "unknown-category", WHERE, problems),
      ).toBeNull();
      expect(problems).toEqual([
        { code: "unknown-category", ...WHERE, value: "budzet" },
      ]);
    });
  });
});
