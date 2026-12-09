import { describe, expect, it } from "vitest";

import type { AiReplyProblem } from "@/types/ai-authoring";

import { mapAiRefs } from "./mapAiRefs";

const IDS = new Map([
  ["piesi", "new-1"],
  ["kierowcy", "new-2"],
]);
const WHERE = {
  place: { list: "axes" as const, index: 0 },
  field: "sides.start",
};

describe("mapAiRefs()", () => {
  describe("given references the reply has", () => {
    it("answers their new ids, each once", () => {
      const problems: AiReplyProblem[] = [];

      expect(
        mapAiRefs(
          ["piesi", "kierowcy", "piesi"],
          IDS,
          "unknown-orientation",
          WHERE,
          problems,
        ),
      ).toEqual(["new-1", "new-2"]);
      expect(problems).toEqual([]);
    });
  });

  describe("given nothing", () => {
    it.each([undefined, null])("answers an empty list for %s", (value) => {
      expect(mapAiRefs(value, IDS, "unknown-axis", WHERE, [])).toEqual([]);
    });
  });

  describe("given a reference the reply does not have", () => {
    it("reports it with its code and drops it", () => {
      const problems: AiReplyProblem[] = [];

      expect(
        mapAiRefs(
          ["piesi", "rowerzysci"],
          IDS,
          "unknown-orientation",
          WHERE,
          problems,
        ),
      ).toEqual(["new-1"]);
      expect(problems).toEqual([
        { code: "unknown-orientation", ...WHERE, value: "rowerzysci" },
      ]);
    });
  });

  describe("given a value that is not a list", () => {
    it("reports the field", () => {
      const problems: AiReplyProblem[] = [];

      expect(
        mapAiRefs("piesi", IDS, "unknown-orientation", WHERE, problems),
      ).toEqual([]);
      expect(problems).toEqual([
        { code: "invalid-field", ...WHERE, value: "piesi" },
      ]);
    });
  });
});
