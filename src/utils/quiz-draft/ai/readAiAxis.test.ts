import { describe, expect, it } from "vitest";

import { createTestContext } from "./aiReply.fixtures";
import { readAiAxis } from "./readAiAxis";

const IDS = {
  orientations: { piesi: "o-1", kierowcy: "o-2", rowery: "o-3" },
  categories: { transport: "c-1" },
  axes: { os: "a-1" },
};
const PLACE = { list: "axes" as const, index: 0 };

describe("readAiAxis()", () => {
  describe("given an axis of the reply", () => {
    it("answers it with its new id, kind, category, ends and keys", () => {
      expect(
        readAiAxis(
          {
            id: "os",
            kind: "compass_y",
            categoryId: "transport",
            sides: { start: ["piesi", "rowery"], end: ["kierowcy"] },
            copies: [{ key: "name", value: "Transport" }],
          },
          0,
          createTestContext(IDS),
        ),
      ).toEqual({
        id: "a-1",
        kind: "compass_y",
        position: 0,
        categoryId: "c-1",
        sides: { start: ["o-1", "o-3"], end: ["o-2"] },
        config: [],
        copies: [{ key: "name", lang: "pl", value: "Transport" }],
      });
    });
  });

  describe("given an axis without a kind or ends", () => {
    it("is a regular axis with empty ends", () => {
      expect(readAiAxis({ id: "os" }, 0, createTestContext(IDS))).toMatchObject(
        {
          kind: "regular",
          categoryId: null,
          sides: { start: [], end: [] },
        },
      );
    });
  });

  describe("given an axis the reader refuses", () => {
    it.each([
      [
        "a kind the editor does not know",
        { kind: "diagonal" },
        [{ code: "unknown-value", field: "kind", value: "diagonal" }],
      ],
      [
        "an end with an orientation the reply does not have",
        { sides: { start: ["piesi"], end: ["tramwaje"] } },
        [
          {
            code: "unknown-orientation",
            field: "sides.end",
            value: "tramwaje",
          },
        ],
      ],
      [
        "ends that are not an object",
        { sides: ["piesi", "kierowcy"] },
        [
          {
            code: "invalid-field",
            field: "sides",
            value: '["piesi","kierowcy"]',
          },
        ],
      ],
    ])("reports %s", (_, axis, problems) => {
      const context = createTestContext(IDS);

      readAiAxis(axis, 0, context);

      expect(context.problems).toEqual(
        problems.map((problem) => ({ place: PLACE, ...problem })),
      );
    });
  });

  describe("given something that is not an object", () => {
    it("answers nothing", () => {
      expect(readAiAxis(7, 0, createTestContext())).toBeUndefined();
    });
  });
});
