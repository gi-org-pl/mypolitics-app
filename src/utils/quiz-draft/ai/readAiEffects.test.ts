import { describe, expect, it } from "vitest";

import { createTestContext } from "./aiReply.fixtures";
import { readAiEffects } from "./readAiEffects";

const PLACE = { list: "questions" as const, index: 2, answer: 1 };
const IDS = { orientations: { piesi: "o-1", kierowcy: "o-2" } };

describe("readAiEffects()", () => {
  describe("given effects with and without a weight", () => {
    it("answers them, the ones without with the answer's weight", () => {
      expect(
        readAiEffects(
          [
            { orientationId: "piesi", weight: 3 },
            { orientationId: "kierowcy" },
          ],
          2,
          PLACE,
          createTestContext(IDS),
        ),
      ).toEqual([
        { orientationId: "o-1", weight: 3 },
        { orientationId: "o-2", weight: 2 },
      ]);
    });
  });

  describe("given bare ids", () => {
    it("reads each as an effect with the answer's weight", () => {
      expect(
        readAiEffects(["piesi"], 1, PLACE, createTestContext(IDS)),
      ).toEqual([{ orientationId: "o-1", weight: 1 }]);
    });
  });

  describe("given one orientation twice", () => {
    it("keeps the first", () => {
      expect(
        readAiEffects(
          [{ orientationId: "piesi", weight: 2 }, "piesi"],
          1,
          PLACE,
          createTestContext(IDS),
        ),
      ).toEqual([{ orientationId: "o-1", weight: 2 }]);
    });
  });

  describe("given nothing", () => {
    it("answers no effects", () => {
      expect(readAiEffects(undefined, 1, PLACE, createTestContext())).toEqual(
        [],
      );
    });
  });

  describe("given effects the reader refuses", () => {
    it.each([
      [
        "an orientation the reply does not have",
        [{ orientationId: "rowery" }],
        { code: "unknown-orientation", field: "effects", value: "rowery" },
      ],
      [
        "a weight of zero",
        [{ orientationId: "piesi", weight: 0 }],
        { code: "invalid-field", field: "effects.weight", value: "0" },
      ],
      [
        "a weight as text",
        [{ orientationId: "piesi", weight: "2" }],
        { code: "invalid-field", field: "effects.weight", value: "2" },
      ],
      [
        "an effect without an orientation",
        [{ weight: 2 }],
        {
          code: "invalid-field",
          field: "effects.orientationId",
          value: '{"weight":2}',
        },
      ],
      [
        "a list that is not a list",
        { piesi: 2 },
        { code: "invalid-field", field: "effects", value: '{"piesi":2}' },
      ],
    ])("reports %s", (_, effects, problem) => {
      const context = createTestContext(IDS);

      expect(readAiEffects(effects, 1, PLACE, context)).toEqual([]);
      expect(context.problems).toEqual([{ place: PLACE, ...problem }]);
    });
  });
});
